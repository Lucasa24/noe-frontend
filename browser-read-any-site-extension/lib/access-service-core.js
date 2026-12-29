const crypto = require("crypto");

const DEFAULT_TTL_MINUTES = 10;
const CLAUDE_CODE_ARCHITECT_EXTENSION_ID = "hbokpkaoocpcecbfgfadoplblcfannke";
const CLAUDE_CODE_ARCHITECT_DISPLAY_NAME = "CLAUDE CODE ARCHITECT";
const EXTENSION_CONFIG_ID_ALIASES = Object.freeze({
  // ID original observado no AdsPower/SunBrowser para o pacote CURSOS - DVD.
  // O alias afeta apenas a busca de configuração/destinatários no servidor;
  // o chrome.runtime.id real continua sendo usado e assinado no desafio.
  nfnpblbakohfcnkngbimljiehklmdcmk: "nicnjmokndbjnpjlikgmnfkihkklobce",
  miipjameglmiodjjgghegcidmkiefmlg: "nicnjmokndbjnpjlikgmnfkihkklobce",
  icbfelnhpolnnlcamcmkadkdkmngdepa: "ebfndfgcpnomfmbnpfhnghbemgogoehl"
});
const EXTENSION_AUTHORIZATION_ID_ALIASES = Object.freeze({
  nfnpblbakohfcnkngbimljiehklmdcmk: "nicnjmokndbjnpjlikgmnfkihkklobce",
  miipjameglmiodjjgghegcidmkiefmlg: "nicnjmokndbjnpjlikgmnfkihkklobce",
  icbfelnhpolnnlcamcmkadkdkmngdepa: "ebfndfgcpnomfmbnpfhnghbemgogoehl"
});
const RETIRED_EXTENSION_IDS = new Set(["ikijmkigbfcanidmonpfaihfclefllin"]);
const EXTENSION_DISPLAY_NAMES = {
  kdiclmpfoijaodmpobpfnakglkpclijl: "comunidade invictus",
  kjclfjfidoohlndnjldcbcjomjlcgicd: "Formacao pre vendas diamond",
  papoapfhfciiaaadmmondbdkfhgilbki: "Academy Pass Clean",
  njnehniaiehecdplafcbkdhhmjjcojfe: "academy pass",
  dmenpfckkeafegadpafdndbnhgfmiffb: "COMUNIDADE LENDÁRIA 2026",
  jncbkkimmoapjemleedmklnlgiioiffj: "DOUG - SKOOL",
  ocnhopnkhbkgknjhpfcmbihmialpjboj: "PLANO DVD 3.1",
  gklblkkcpmbmnnmjclppoldcdbimoafc: "Verificação de Atualização em Plataformas",
  kjlkomgkandjgpmecnfnindkkgdjadpe: "Autodark",
  [CLAUDE_CODE_ARCHITECT_EXTENSION_ID]: CLAUDE_CODE_ARCHITECT_DISPLAY_NAME,
  ibkaciaphpkbfikgjnjjfbjcdenlciia: "BLUEPRINTPRO - BRANDSDECODED",
  ebfndfgcpnomfmbnpfhnghbemgogoehl: "Rhawk.pro",
  icbfelnhpolnnlcamcmkadkdkmngdepa: "Rhawk.pro",
  bioajcjmagbibhnleajecienfednodib: "Combo Flowgrammers Pro",
  kjadaimbcapjhdfeafmopnbfdbgofdko: "comunidade subido",
  nicnjmokndbjnpjlikgmnfkihkklobce: "CURSOS - DVD",
  nfnpblbakohfcnkngbimljiehklmdcmk: "CURSOS - DVD",
  miipjameglmiodjjgghegcidmkiefmlg: "Browser Read v1.3.33 — Combo Vitalicio",
  ngjacbpbiegcnfkinikfpdkcplhejael: "Asimov",
  aachjpoooepljhlphhaplfijppgbjdfp: "PIXEL AI HUB",
  khjkhgcjikniamfapkalobgapfpogfcm: "Linguagem Secreta",
  pecillnjjgjhippgfhankonbmnogohol: "Renaux - ESTRATEGISTAS - MKT360"
};

function createAccessChallenge({ extensionId, recipientEmail, reason }) {
  assertSigningSecret();
  assertAllowedExtension(extensionId);

  const code = generateAccessCode();
  const issuedAt = Date.now();
  const expiresAt = issuedAt + getCodeTtlMinutes() * 60 * 1000;

  const payload = {
    codeHash: sha256(code),
    expiresAt,
    extensionId,
    issuedAt,
    nonce: crypto.randomUUID(),
    reason: String(reason || "startup"),
    recipientEmail: String(recipientEmail || "").trim().toLowerCase()
  };

  return {
    code,
    expiresAt,
    challengeToken: signPayload(payload),
    maskedEmail: maskEmail(payload.recipientEmail)
  };
}

function resolveRecipientEmail({ extensionId, fallbackEmail, recipientKey }) {
  const recipients = resolveRecipientTargets({ extensionId, fallbackEmail, recipientKey });
  return recipients[0];
}

// Explicit recipient removals, each restricted to its own extension.
// Do not rewrite partially readable environment maps or revoke other plans.
const REMOVED_RECIPIENTS_BY_EXTENSION = Object.freeze({
  ocnhopnkhbkgknjhpfcmbihmialpjboj: Object.freeze(["franklim"]),
  dmenpfckkeafegadpafdndbnhgfmiffb: Object.freeze(["mgrangeiro mgb"])
});
function isRemovedRecipient(extensionId, recipientKey) {
  const id = String(extensionId || "").trim();
  const key = String(recipientKey || "").trim().toLowerCase();
  return (REMOVED_RECIPIENTS_BY_EXTENSION[id] || []).includes(key);
}

function withoutRemovedRecipients(extensionId, entry) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return entry;
  return Object.fromEntries(Object.entries(entry).filter(([key]) => !isRemovedRecipient(extensionId, key)));
}

function resolveRecipientTargets({ extensionId, fallbackEmail, recipientKey }) {
  const normalizedExtensionId = String(extensionId || "").trim();
  // Bloqueia também consultas diretas ao mapa, não apenas a emissão do desafio.
  assertAllowedExtension(normalizedExtensionId);
  const mapping = getExtensionEmailMap();
  const configExtensionId = resolveExtensionConfigId(normalizedExtensionId);
  const entry = mapping[configExtensionId];
  const extra = getAdditionalRecipientEntries(configExtensionId);
  const selected = String(recipientKey || "").trim();
  if (isRemovedRecipient(configExtensionId, selected)) throw createError("recipient_not_found", 400);
  // Explicit named additions must never overwrite an existing named recipient.
  if (selected && Object.prototype.hasOwnProperty.call(extra, selected) &&
      !(entry && typeof entry === "object" && Object.prototype.hasOwnProperty.call(entry, selected))) {
    const targets = normalizeRecipientList(extra[selected]);
    if (targets.length) return targets;
  }

  if (entry) {
    if (typeof entry === "string") {
      const recipients = normalizeRecipientList(entry);

      if (recipients.length > 0) {
        return recipients;
      }

      throw createError("extension_email_not_configured", 400);
    }

    if (typeof entry === "object" && !Array.isArray(entry)) {
      const normalizedRecipientKey = String(recipientKey || "").trim();
      const keys = Object.keys(entry).filter((key) => normalizeRecipientList(entry[key]).length > 0);

      if (normalizedRecipientKey) {
        const recipients = normalizeRecipientList(entry[normalizedRecipientKey]);

        if (recipients.length > 0) {
          return recipients;
        }

        throw createError("recipient_not_found", 400);
      }

      if (keys.length === 1) {
        return normalizeRecipientList(entry[keys[0]]);
      }

      throw createError("recipient_not_selected", 400);
    }

    throw createError("invalid_extension_email_map", 500);
  }

  const fallbackRecipients = normalizeRecipientList(fallbackEmail);

  if (fallbackRecipients.length > 0) {
    return fallbackRecipients;
  }

  throw createError("extension_email_not_configured", 400);
}

const RECIPIENT_DISPLAY_NAMES = Object.freeze({
  "mgrangeiro mgb": "Matheus",
  "andre": "André",
  "liamgton@gmail.com": "Clayton",
  "ramondepicos@gmail.com": "Ramon",
  "inovaprodutoss@gmail.com": "Adriel"
});

function getRecipientDisplayName(recipientKey, targets) {
  const key = String(recipientKey || "").trim();
  // Preserve the original MAP key and routing, including per-content allowlists.
  if (normalizeRecipientList(targets).includes("inovaprodutoss@gmail.com")) {
    return "Adriel";
  }
  return RECIPIENT_DISPLAY_NAMES[key.toLowerCase()] || key;
}

function listRecipientsForExtension(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();
  assertAllowedExtension(normalizedExtensionId);

  const mapping = getExtensionEmailMap();
  const configExtensionId = resolveExtensionConfigId(normalizedExtensionId);
  const entry = mapping[configExtensionId];

  const extra = getAdditionalRecipientEntries(configExtensionId);
  const extraKeys = Object.keys(extra).filter((key) => normalizeRecipientList(extra[key]).length > 0);
  if (!entry) {
    if (extraKeys.length) return extraKeys.map((key) => ({ key, label: getRecipientDisplayName(key, extra[key]) }));
    throw createError("extension_email_not_configured", 400);
  }

  if (typeof entry === "string") {
    return extraKeys.map((key) => ({ key, label: getRecipientDisplayName(key, extra[key]) }));
  }

  if (typeof entry === "object" && !Array.isArray(entry)) {
    return [...new Set([...Object.keys(entry).filter((key) => normalizeRecipientList(entry[key]).length > 0), ...extraKeys])]
      .map((key) => ({ key, label: getRecipientDisplayName(key, Object.prototype.hasOwnProperty.call(entry, key) ? entry[key] : extra[key]) }));
  }

  throw createError("invalid_extension_email_map", 500);
}

function normalizeRecipientList(value) {
  if (Array.isArray(value)) {
    return Array.from(new Set(
      value
        .flatMap((item) => normalizeRecipientList(item))
        .filter(Boolean)
    ));
  }

  return Array.from(new Set(
    String(value || "")
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean)
  ));
}

function verifyAccessChallenge({ challengeToken, code, extensionId }) {
  assertSigningSecret();

  const payload = verifySignedPayload(challengeToken);
  const normalizedCode = String(code || "").trim();
  const normalizedExtensionId = String(extensionId || "").trim();

  if (!payload?.codeHash) {
    throw createError("invalid_challenge", 400);
  }

  if (payload.expiresAt < Date.now()) {
    throw createError("code_expired", 400);
  }

  if (normalizedExtensionId !== payload.extensionId) {
    throw createError("extension_mismatch", 400);
  }

  if (sha256(normalizedCode) !== payload.codeHash) {
    throw createError("invalid_code", 400);
  }

  return {
    ok: true,
    expiresAt: payload.expiresAt
  };
}

function buildEmailMessage({ code, extensionId, reason, expiresAt }) {
  const expiresAtIso = new Date(expiresAt).toISOString();
  const extensionLabel = formatExtensionLabel(extensionId);

  return {
    subject: `${code} - Codigo de acesso da extensao ${extensionLabel}`,
    text: [
      `${code} - Seu codigo temporario de acesso foi gerado.`,
      "",
      `Codigo: ${code}`,
      `Extensao: ${extensionLabel}`,
      `Motivo: ${reason}`,
      `Expira em: ${expiresAtIso}`,
      "",
      "Cole este codigo na tela de bloqueio do navegador para liberar a sessao."
    ].join("\n"),
    html: `
      <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">
        ${escapeHtml(code)} - Codigo temporario de acesso da extensao ${escapeHtml(extensionLabel)}
      </div>
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
        <h2 style="margin-bottom: 16px;">Codigo temporario de acesso</h2>
        <p>Use o codigo abaixo para liberar o navegador nesta sessao.</p>
        <div style="display: inline-block; padding: 14px 18px; font-size: 28px; font-weight: 700; letter-spacing: 4px; background: #111827; color: #ffffff; border-radius: 12px;">
          ${escapeHtml(code)}
        </div>
        <p style="margin-top: 20px;"><strong>Extensao:</strong> ${escapeHtml(extensionLabel)}</p>
        <p><strong>Motivo:</strong> ${escapeHtml(reason)}</p>
        <p><strong>Expira em:</strong> ${escapeHtml(expiresAtIso)}</p>
        <p style="margin-top: 20px;">Cole este codigo na tela de bloqueio do navegador para liberar a sessao.</p>
      </div>
    `
  };
}

function buildWhatsAppAlertMessage({
  code,
  extensionId,
  reason,
  expiresAt,
  recipientEmail
}) {
  const issuedAt = new Date().toISOString();
  const expiresAtIso = new Date(expiresAt).toISOString();
  const extensionLabel = formatExtensionLabel(extensionId);

  return [
    "Novo desbloqueio solicitado",
    "",
    `Extensao: ${extensionLabel}`,
    `Email destino: ${recipientEmail}`,
    `Codigo: ${code}`,
    `Motivo: ${reason}`,
    `Gerado em: ${issuedAt}`,
    `Expira em: ${expiresAtIso}`
  ].join("\n");
}

function buildAdminAlertEmailMessage({
  code,
  extensionId,
  reason,
  expiresAt,
  recipientEmail
}) {
  const issuedAtIso = new Date().toISOString();
  const expiresAtIso = new Date(expiresAt).toISOString();
  const extensionLabel = formatExtensionLabel(extensionId);

  return {
    subject: `Alerta de desbloqueio - ${extensionLabel}`,
    text: [
      "Novo desbloqueio solicitado.",
      "",
      `Extensao: ${extensionLabel}`,
      `Email destino: ${recipientEmail}`,
      `Codigo: ${code}`,
      `Motivo: ${reason}`,
      `Gerado em: ${issuedAtIso}`,
      `Expira em: ${expiresAtIso}`
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
        <h2 style="margin-bottom: 16px;">Novo desbloqueio solicitado</h2>
        <p><strong>Extensao:</strong> ${escapeHtml(extensionLabel)}</p>
        <p><strong>Email destino:</strong> ${escapeHtml(recipientEmail)}</p>
        <p><strong>Codigo:</strong> ${escapeHtml(code)}</p>
        <p><strong>Motivo:</strong> ${escapeHtml(reason)}</p>
        <p><strong>Gerado em:</strong> ${escapeHtml(issuedAtIso)}</p>
        <p><strong>Expira em:</strong> ${escapeHtml(expiresAtIso)}</p>
      </div>
    `
  };
}

function signPayload(payload) {
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = createSignature(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

function verifySignedPayload(token) {
  const normalizedToken = String(token || "").trim();
  const parts = normalizedToken.split(".");

  if (parts.length !== 2) {
    throw createError("invalid_challenge", 400);
  }

  const [encodedPayload, providedSignature] = parts;
  const expectedSignature = createSignature(encodedPayload);

  const providedBuffer = Buffer.from(providedSignature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (
    providedBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(providedBuffer, expectedBuffer)
  ) {
    throw createError("invalid_signature", 400);
  }

  const decoded = Buffer.from(encodedPayload, "base64url").toString("utf8");
  return JSON.parse(decoded);
}

function createSignature(encodedPayload) {
  return crypto
    .createHmac("sha256", process.env.SIGNING_SECRET)
    .update(encodedPayload)
    .digest("base64url");
}

function sha256(value) {
  return crypto
    .createHash("sha256")
    .update(String(value || ""))
    .digest("hex");
}

function generateAccessCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function getCodeTtlMinutes() {
  const parsed = Number(process.env.CODE_TTL_MINUTES || DEFAULT_TTL_MINUTES);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TTL_MINUTES;
}

function assertSigningSecret() {
  if (!process.env.SIGNING_SECRET) {
    throw createError("missing_signing_secret", 500);
  }
}

function assertAllowedExtension(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();

  // Extensão dedicada ao Método Andrômeda: aposentada em todos os fluxos de autorização.
  if (RETIRED_EXTENSION_IDS.has(normalizedExtensionId)) {
    throw createError("extension_not_allowed", 403);
  }

  const allowList = String(process.env.ALLOWED_EXTENSION_IDS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (allowList.length === 0) {
    return;
  }

  const configExtensionId = resolveExtensionConfigId(normalizedExtensionId);
  const authorizationExtensionId = resolveAuthorizationExtensionId(normalizedExtensionId);

  if (
    !allowList.includes(normalizedExtensionId)
    && !allowList.includes(configExtensionId)
    && !allowList.includes(authorizationExtensionId)
  ) {
    throw createError("extension_not_allowed", 403);
  }
}

function resolveAuthorizationExtensionId(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();
  return EXTENSION_AUTHORIZATION_ID_ALIASES[normalizedExtensionId] || normalizedExtensionId;
}

function resolveExtensionConfigId(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();
  return EXTENSION_CONFIG_ID_ALIASES[normalizedExtensionId] || normalizedExtensionId;
}

// Keep incremental recipients separate so legacy scalar mappings are never replaced.
function getAdditionalRecipientEntries(extensionId) {
  const maps = [
    // André: restauração aditiva dos cinco vínculos históricos confirmados.
    // Este mapa tem menor precedência que os incrementais anteriores e nunca substitui um cadastro existente.
    parseExtensionEmailMap(process.env.EXTENSION_EMAIL_MAP_ADDITIONS_4, "invalid_extension_email_map_additions_4"),
    parseExtensionEmailMap(process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3, "invalid_extension_email_map_additions_3"),
    parseExtensionEmailMap(process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2, "invalid_extension_email_map_additions_2")
  ];
  // Existing entries win over subsequent incremental maps.
  return withoutRemovedRecipients(extensionId, Object.assign({}, ...maps.map(map => {
    const entry = map[extensionId];
    return entry && typeof entry === "object" && !Array.isArray(entry) ? entry : {};
  })));
}

function getExtensionEmailMap() {
  const baseMap = parseExtensionEmailMap(process.env.EXTENSION_EMAIL_MAP, "invalid_extension_email_map");
  const overrides = parseExtensionEmailMap(
    process.env.EXTENSION_EMAIL_MAP_OVERRIDES,
    "invalid_extension_email_map_overrides"
  );
  // Adições gerais e incrementais, separadas dos mapas específicos da Black 2026.
  const additions = parseExtensionEmailMap(
    process.env.EXTENSION_EMAIL_MAP_ADDITIONS,
    "invalid_extension_email_map_additions"
  );

  // Mapa complementar da Black 2026, sem substituir nem apagar os mapas existentes.
  const black2026 = parseExtensionEmailMap(
    process.env.EXTENSION_EMAIL_MAP_BLACK2026,
    "invalid_extension_email_map_black2026"
  );
  // Segunda parte do mapa complementar: permite adições sem substituir os registros anteriores.
  const black2026Part2 = parseExtensionEmailMap(
    process.env.EXTENSION_EMAIL_MAP_BLACK2026_2,
    "invalid_extension_email_map_black2026_2"
  );
  // Terceira parte do mapa complementar Black 2026.
  const black2026Part3 = parseExtensionEmailMap(
    process.env.EXTENSION_EMAIL_MAP_BLACK2026_3,
    "invalid_extension_email_map_black2026_3"
  );
  // Quarta parte do mapa complementar, sem substituir os registros anteriores.
  const black2026Part4 = parseExtensionEmailMap(
    process.env.EXTENSION_EMAIL_MAP_BLACK2026_4,
    "invalid_extension_email_map_black2026_4"
  );
  const merged = { ...baseMap };

  for (const addition of [overrides, additions, black2026, black2026Part2, black2026Part3, black2026Part4]) {
    for (const [extensionId, overrideEntry] of Object.entries(addition)) {
      const baseEntry = merged[extensionId];

      if (
        baseEntry &&
        typeof baseEntry === "object" &&
        !Array.isArray(baseEntry) &&
        overrideEntry &&
        typeof overrideEntry === "object" &&
        !Array.isArray(overrideEntry)
      ) {
        merged[extensionId] = { ...baseEntry, ...overrideEntry };
      } else {
        merged[extensionId] = overrideEntry;
      }
    }
  }

  for (const id of Object.keys(REMOVED_RECIPIENTS_BY_EXTENSION)) {
    if (Object.prototype.hasOwnProperty.call(merged, id)) merged[id] = withoutRemovedRecipients(id, merged[id]);
  }
  return merged;
}

function parseExtensionEmailMap(value, errorCode) {
  const rawValue = String(value || "").trim();

  if (!rawValue) {
    return {};
  }

  try {
    const parsed = JSON.parse(rawValue);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("invalid_map_format");
    }

    return parsed;
  } catch (_error) {
    throw createError(errorCode, 500);
  }
}

function maskEmail(email) {
  const normalizedEmail = String(email || "").trim();

  if (!normalizedEmail.includes("@")) {
    return "";
  }

  const [localPart, domain] = normalizedEmail.split("@");
  const safeLocalPart = localPart.length <= 2
    ? `${localPart[0] || "*"}*`
    : `${localPart.slice(0, 2)}***`;

  return `${safeLocalPart}@${domain}`;
}
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function getExtensionDisplayName(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();
  return EXTENSION_DISPLAY_NAMES[normalizedExtensionId] || "";
}

function formatExtensionLabel(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();
  const displayName = getExtensionDisplayName(normalizedExtensionId);

  if (!displayName) {
    return normalizedExtensionId;
  }

  return `${displayName} (${normalizedExtensionId})`;
}

function base64UrlEncode(value) {
  return Buffer.from(value, "utf8").toString("base64url");
}

module.exports = {
  buildAdminAlertEmailMessage,
  buildEmailMessage,
  buildWhatsAppAlertMessage,
  createAccessChallenge,
  listRecipientsForExtension,
  resolveRecipientEmail,
  resolveRecipientTargets,
  verifyAccessChallenge
};