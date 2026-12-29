const { listRecipientsForExtension } = require("./access-service");

const CONTENT_SELECTOR_CONFIG_ID = "nicnjmokndbjnpjlikgmnfkihkklobce";
const ROTA100K_CONTENT_KEY = "rota-100k-rota-viral";
const PIXEL_AI_HUB_CONFIG_ID = "aachjpoooepljhlphhaplfijppgbjdfp";
const COMBO_BROWSER_READ_RUNTIME_ID = "miipjameglmiodjjgghegcidmkiefmlg";
const FLOWGRAMMERS_BROWSER_READ_RUNTIME_ID = "bioajcjmagbibhnleajecienfednodib";
const FLOWGRAMMERS_CONTENT_KEY = "combo-flowgrammers-pro";
const SKOOL_BROWSER_READ_RUNTIME_ID = "jncbkkimmoapjemleedmklnlgiioiffj";
const DOUG_SKOOL_CONTENT_KEY = "doug-skool";
const LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID = "khjkhgcjikniamfapkalobgapfpogfcm";
const LINGUAGEM_SECRETA_CONTENT_KEY = "linguagem-secreta-rian-dutra-psicologia-design";
const RENAUX_BROWSER_READ_RUNTIME_ID = "pecillnjjgjhippgfhankonbmnogohol";
const BROWSER_READ_ANY_SITE_RUNTIME_ID = "ndicahlhcldlopbcpgddleghnanhfcnc";
const FORMACAO_SOCIAL_MEDIA_MAP_ID = "vincisociety-social-media-tay-dantas";
const FORMACAO_SOCIAL_MEDIA_CONTENT_KEY = "formacao-social-media-tay-dantas";
const FORMACAO_SOCIAL_MEDIA_RECIPIENT_LABELS = Object.freeze({
  "bobs.fisio@gmail.com": "Bobs Fisio",
  "ramondepicos@gmail.com": "Ramon de Picos",
  "isasmlima@gmail.com": "Isa Lima",
  "jirlanof@gmail.com": "Jirlan OF",
  "lucasalvarezempresa@gmail.com": "ADM"
});
const RENAUX_CONTENT_KEY = "renaux-estrategistas-mkt360";
const COMBO_BROWSER_READ_CONTENT_MAP_IDS = Object.freeze({
  "asimov": "ngjacbpbiegcnfkinikfpdkcplhejael",
  "subido-de-trafego": "kjadaimbcapjhdfeafmopnbfdbgofdko",
  "rhawk-pro": "ebfndfgcpnomfmbnpfhnghbemgogoehl"
});
const CONTENT_SELECTOR_EXTENSION_IDS = new Set([
  CONTENT_SELECTOR_CONFIG_ID,
  "nfnpblbakohfcnkngbimljiehklmdcmk",
  PIXEL_AI_HUB_CONFIG_ID,
  "hbokpkaoocpcecbfgfadoplblcfannke",
  "njnehniaiehecdplafcbkdhhmjjcojfe",
  COMBO_BROWSER_READ_RUNTIME_ID,
  FLOWGRAMMERS_BROWSER_READ_RUNTIME_ID,
  SKOOL_BROWSER_READ_RUNTIME_ID,
  LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID,
  RENAUX_BROWSER_READ_RUNTIME_ID,
  BROWSER_READ_ANY_SITE_RUNTIME_ID,
]);

const ACCESS_CONTENTS = [
  {
    key: FORMACAO_SOCIAL_MEDIA_CONTENT_KEY,
    label: "Formação Social Media - Tay Dantas",
    url: "https://vincisociety.curseduca.pro/",
    allowedRecipientNames: ["bobs.fisio@gmail.com", "ramondepicos@gmail.com", "isasmlima@gmail.com", "jirlanof@gmail.com", "lucasalvarezempresa@gmail.com", "Sam", "Mgrangeiro MGB"]
  },
  { key: "claude-code-architect", label: "Claude Code Architect", url: "https://hotmart.com/pt-br/club/aisac-foundation/", allowedRecipientNames: ["Deivis", "LGA", "Janderson", "~ Solicitar Ativação com Adm", "Lira", "Moisés", "Daniel Lins", "Jonatas Gomes", "John", "Victor", "Eduardo", "Ana Schneider", "XPaiva2016", "FlavioJrEcom", "Ponteiroos", "Euzebio Rodrigues", "Will — DVD Completo", "Lohran", "Michel", "Lucas Boechat", "Anna Cursos Gade", "Arcanjo Vasconcelos", "Nayara Andrade", "Gino Palma Jr.", "Rafael Cruz", "Inova Produtos", "liamgton@gmail.com", "Ketrim", "Sam", "PF Conta 669", "Mgrangeiro MGB"] },
  { key: "academy-pass", label: "Academy Pass", url: "https://app.academypass.ai/", allowedRecipientNames: ["Hugo", "Janderson", "~ Solicitar Ativação com Adm", "Sam", "Gabriel Solano", "Lira", "Moisés", "Jonatas Gomes", "Solano", "John", "Jony", "Ana Schneider", "XPaiva2016", "FlavioJrEcom", "Euzebio Rodrigues", "Will — DVD Completo", "Lohran", "Michel", "Ruan Malta", "Anna Cursos Gade", "Nayara Andrade", "Higor A7X", "Barlatay", "Damasceno", "liamgton@gmail.com", "ramondepicos@gmail.com", "PF Conta 669", "Mgrangeiro MGB"] },
  {
    key: "pixel-ai-hub",
    label: "PIXEL AI HUB",
    url: "https://hotmart.com/pt-br/club/pixel-educacao",
    urls: [
      "https://hotmart.com/pt-br/club/pixel-educacao",
      "https://checklist.pixeleducacao.com.br/",
      "https://cases.pixeleducacao.com.br/",
      "https://app.pixeleducacao.com.br/sign-in",
      "https://app.pixeleducacao.com.br/"
    ],
    allowedRecipientNames: ["Davidson", "Janderson", "Nathan", "LGA", "André", "Deivis", "Vitor", "Leila", "adspc7", "~ Solicitar Ativação com Adm", "Sam", "Gabriel Solano", "Lira", "Moisés", "Daniel Lins", "Solano", "John", "Victor", "Eduardo", "Ana Schneider", "XPaiva2016", "FlavioJrEcom", "Ponteiroos", "Euzebio Rodrigues", "Will — DVD Completo", "Lohran", "Anna Cursos Gade", "Arcanjo Vasconcelos", "Nayara Andrade", "Higor A7X", "Gino Palma Jr.", "Barlatay", "ramondepicos@gmail.com", "Inova Produtos", "Ketrim", "PF Conta 669", "Mgrangeiro MGB", "Maderson"]
  },
  { key: "comunidade-growth-hackers", label: "Comunidade Growth Hackers", url: "https://comunidadegrowthhackers.cademi.com.br/", allowedRecipientNames: ["andre", "Janderson", "~ Solicitar Ativação com Adm", "Sam", "Moisés", "Daniel Lins", "John"] },
  { key: "combo-vitalicio-leandro-ladeira", label: "COMBO VITALICIO", url: "https://hotmart.com/pt-br/club/", allowedRecipientNames: ["Palacio", "Gabriel Solano", "Moisés", "~ Solicitar Ativação com Adm", "Victor", "Eduardo", "Euzebio Rodrigues", "Ponteiroos", "Michel Borguinhon", "Adbox Ideias", "Ruan Malta", "Anna Cursos Gade", "Gino Palma Jr.", "Higor A7X", "Arcanjo Vasconcelos", "Nayara Andrade", "Barlatay", "Rafael Cruz", "Inova Produtos", "liamgton@gmail.com", "ramondepicos@gmail.com", "Ketrim", "André", "Mgrangeiro MGB"] },
  { key: "ai-coding", label: "AI CODING", url: "https://app.hub.la/m/vNGHcQ35ONNqWKbIFcEw", allowedRecipientNames: ["~ Solicitar Ativação com Adm", "John", "FlavioJrEcom", "Ponteiroos", "Euzebio Rodrigues", "Higor A7X", "Gino Palma Jr.", "liamgton@gmail.com", "Inova Produtos", "Ketrim", "André", "Sam", "Will — DVD Completo", "PF Conta 669"] },
  { key: "edu-led-growth", label: "EDU-LED GROWTH", url: "https://hotmart.com/pt-br/club/full-stack-marketing/", allowedRecipientNames: ["Gabriel Solano", "Moisés", "~ Solicitar Ativação com Adm", "Victor", "Euzebio Rodrigues", "Ruan Malta", "Anna Cursos Gade", "Higor A7X", "liamgton@gmail.com", "ramondepicos@gmail.com", "Inova Produtos", "Ketrim", "André", "Sam"] },
  // O Combo Browser Read usa os MAPs próprios destes três conteúdos.
  // null indica que a lista de destinatários vem integralmente do MAP indicado abaixo.
  { key: "asimov", label: "ASIMOV", url: "https://hub.asimov.academy/login/", allowedRecipientNames: null },
  { key: "subido-de-trafego", label: "Subido de Tráfego", url: "https://hotmart.com/pt-br/club/", allowedRecipientNames: null },
  { key: "rhawk-pro", label: "RHAWK.pro", url: "https://rhawk.pro/dominio", allowedRecipientNames: null },
  { key: "comunidade-autonext-vibestack", label: "COMUNIDADE AUTONEXT & VIBESTACK", allowedRecipientNames: ["Gabriel Solano", "Daniel Lins", "~ Solicitar Ativação com Adm", "Solano", "John", "Victor", "Ketrim", "André"] },
  { key: "linguagem-secreta-rian-dutra-psicologia-design", label: "Linguagem Secreta", url: "https://area.angulor.com/en/club/angulor/products/6716542", allowedRecipientNames: ["Daniel Lins", "Jonatas Gomes", "~ Solicitar Ativação com Adm", "Euzebio Rodrigues", "Michel", "Ruan Malta", "Gino Palma Jr.", "Barlatay", "liamgton@gmail.com", "ramondepicos@gmail.com", "Inova Produtos"] },
  { key: "renaux-estrategistas-mkt360", label: "Renaux - ESTRATEGISTAS - MKT360", url: "https://hotmart.com/pt-br/club/camila-renaux/", allowedRecipientNames: ["Jonatas", "~ Solicitar Ativação com Adm", "ramondepicos@gmail.com", "Sam", "Will — DVD Completo", "Mgrangeiro MGB"] },
  { key: ROTA100K_CONTENT_KEY, label: "Rota 100k - rota viral", url: "https://members.kiwify.com/?club=ab57227e-651a-494f-ab24-d6805544ea28", allowedRecipientNames: ["~ Solicitar Ativação com Adm", "Davidson"] },
  { key: "mkt360-programa-marketing-360-camila-renaux", label: "MKT360 - Programa Marketing 360° - Camila Renaux", url: "https://mentorxlab.com/mkt360-programa-marketing-360-camila-renaux/", allowedRecipientNames: ["Jonatas Gomes", "Ana Schneider", "XPaiva2016", "FlavioJrEcom", "Ponteiroos", "Euzebio Rodrigues", "Michel", "Arcanjo Vasconcelos", "Nayara Andrade", "ramondepicos@gmail.com"] },
  { key: "formacao-estrategistas-de-marketing-camila-renaux", label: "Formação Estrategistas de Marketing - Camila Renaux", url: "https://mentorxlab.com/formacao-estrategistas-de-marketing-camila-renaux/", allowedRecipientNames: ["Jonatas Gomes", "Victor"] },
  { key: "dtc-viral-lab", label: "DTC VIRAL LAB", allowedRecipientNames: ["João", "Igor", "Wesley", "Janderson", "adspc7", "~ Solicitar Ativação com Adm", "Victor", "Ana Schneider", "Ponteiroos"] },
  { key: "dtc-experience", label: "DTC EXPERIENCE", allowedRecipientNames: ["João", "Igor", "Wesley", "Janderson", "adspc7", "~ Solicitar Ativação com Adm", "Sam", "Daniel Lins", "Ana Schneider", "FlavioJrEcom", "Lohran", "Michel", "Lucas Boechat", "Ruan Malta", "Anna Cursos Gade", "Arcanjo Vasconcelos", "Higor A7X", "Barlatay", "Ketrim"] }
];

const COMBO_BROWSER_READ_CONTENT_KEYS = new Set([
  "combo-vitalicio-leandro-ladeira",
  "ai-coding",
  "edu-led-growth",
  "comunidade-autonext-vibestack",
  "asimov",
  "subido-de-trafego",
  "rhawk-pro"
]);
const COMBO_BROWSER_READ_ONLY_CONTENT_KEYS = new Set(Object.keys(COMBO_BROWSER_READ_CONTENT_MAP_IDS));
const BROWSER_READ_ANY_SITE_CONTENT_KEYS = new Set([FORMACAO_SOCIAL_MEDIA_CONTENT_KEY]);

function getAccessContentsForExtension(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();

  if (normalizedExtensionId === BROWSER_READ_ANY_SITE_RUNTIME_ID) {
    return ACCESS_CONTENTS.filter((item) => BROWSER_READ_ANY_SITE_CONTENT_KEYS.has(item.key));
  }

  // DOUG - SKOOL is a dedicated selector and keeps its own existing recipient MAP.
  if (normalizedExtensionId === SKOOL_BROWSER_READ_RUNTIME_ID) {
    return [{
      key: DOUG_SKOOL_CONTENT_KEY,
      label: "DOUG - SKOOL",
      // O seletor precisa de um domínio HTTPS para autorizar a sessão no Skool.
      url: "https://www.skool.com/",
      allowedRecipientNames: null
    }];
  }

  // Dedicated course: its existing MAP is the source of recipient authorization.
  // Do not expose this item or its recipient list in the shared DVD selector.
  if (normalizedExtensionId === FLOWGRAMMERS_BROWSER_READ_RUNTIME_ID) {
    return [{
      key: FLOWGRAMMERS_CONTENT_KEY,
      label: "Combo Flowgrammers PRO",
      url: "https://app.flowgrammers.tech/",
      allowedRecipientNames: listRecipientsForExtension(FLOWGRAMMERS_BROWSER_READ_RUNTIME_ID)
        .map((recipient) => recipient.key)
    }];
  }

  if (normalizedExtensionId === COMBO_BROWSER_READ_RUNTIME_ID) {
    return ACCESS_CONTENTS.filter((item) => COMBO_BROWSER_READ_CONTENT_KEYS.has(item.key));
  }

  if (normalizedExtensionId === LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID) {
    return ACCESS_CONTENTS.filter((item) => item.key === LINGUAGEM_SECRETA_CONTENT_KEY);
  }

  if (normalizedExtensionId === RENAUX_BROWSER_READ_RUNTIME_ID) {
    return ACCESS_CONTENTS.filter((item) => item.key === RENAUX_CONTENT_KEY);
  }

  // O seletor Cursos DVD usa somente o MKT360 integrado ao clube Renaux.
  // Preserva a configuração dos demais seletores e não migra outros destinatários.
  if (normalizedExtensionId === CONTENT_SELECTOR_CONFIG_ID ||
      normalizedExtensionId === "nfnpblbakohfcnkngbimljiehklmdcmk") {
    return ACCESS_CONTENTS
      .filter((item) => item.key !== FORMACAO_SOCIAL_MEDIA_CONTENT_KEY &&
        !COMBO_BROWSER_READ_ONLY_CONTENT_KEYS.has(item.key) &&
        item.key !== "mkt360-programa-marketing-360-camila-renaux" &&
        (item.key !== ROTA100K_CONTENT_KEY || normalizedExtensionId === CONTENT_SELECTOR_CONFIG_ID))
      .map((item) => item.key === RENAUX_CONTENT_KEY
        ? { ...item, allowedRecipientNames: [...new Set([...item.allowedRecipientNames, "Ana Schneider"])] }
        : item);
  }

  // A Rota100K integrada é exclusiva do seletor Cursos DVD principal.
  return ACCESS_CONTENTS.filter((item) =>
    item.key !== FORMACAO_SOCIAL_MEDIA_CONTENT_KEY &&
    !COMBO_BROWSER_READ_ONLY_CONTENT_KEYS.has(item.key) &&
    (item.key !== ROTA100K_CONTENT_KEY || normalizedExtensionId === CONTENT_SELECTOR_CONFIG_ID)
  );
}

function isContentSelectorEnabled(extensionId) {
  return CONTENT_SELECTOR_EXTENSION_IDS.has(String(extensionId || "").trim());
}

function getContentSelectorConfigId(extensionId, contentKey = "") {
  const normalizedExtensionId = String(extensionId || "").trim();
  const normalizedContentKey = String(contentKey || "").trim();

  if (!isContentSelectorEnabled(normalizedExtensionId)) {
    return normalizedExtensionId;
  }

  if (normalizedExtensionId === SKOOL_BROWSER_READ_RUNTIME_ID) {
    return SKOOL_BROWSER_READ_RUNTIME_ID;
  }

  if (normalizedExtensionId === FLOWGRAMMERS_BROWSER_READ_RUNTIME_ID) {
    return FLOWGRAMMERS_BROWSER_READ_RUNTIME_ID;
  }

  if (normalizedExtensionId === BROWSER_READ_ANY_SITE_RUNTIME_ID &&
      normalizedContentKey === FORMACAO_SOCIAL_MEDIA_CONTENT_KEY) {
    return FORMACAO_SOCIAL_MEDIA_MAP_ID;
  }

  if (normalizedContentKey === "pixel-ai-hub") {
    return PIXEL_AI_HUB_CONFIG_ID;
  }

  if (normalizedExtensionId === COMBO_BROWSER_READ_RUNTIME_ID &&
      Object.prototype.hasOwnProperty.call(COMBO_BROWSER_READ_CONTENT_MAP_IDS, normalizedContentKey)) {
    return COMBO_BROWSER_READ_CONTENT_MAP_IDS[normalizedContentKey];
  }

  if (normalizedExtensionId === LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID ||
      normalizedExtensionId === RENAUX_BROWSER_READ_RUNTIME_ID) {
    return normalizedExtensionId;
  }

  return CONTENT_SELECTOR_CONFIG_ID;
}

function getPublicAccessContents(extensionId) {
  if (!isContentSelectorEnabled(extensionId)) return [];
  return getAccessContentsForExtension(extensionId).map(({ key, label, url, urls, allowedRecipientNames }) => {
    const recipients = getAllowedRecipients(extensionId, key, allowedRecipientNames);
    return {
      key,
      label,
      url: url || "",
      urls: Array.isArray(urls) ? urls.map((item) => String(item || "").trim()).filter(Boolean) : [],
      available: recipients.length > 0,
      recipients: recipients.map(({ key: recipientKey, label: recipientLabel }) => {
        const isFormacaoSocialMedia = getContentSelectorConfigId(extensionId, key) === FORMACAO_SOCIAL_MEDIA_MAP_ID;
        const displayLabel = isFormacaoSocialMedia
          ? FORMACAO_SOCIAL_MEDIA_RECIPIENT_LABELS[String(recipientKey).trim().toLowerCase()] || recipientLabel
          : recipientLabel;
        return { key: recipientKey, label: displayLabel };
      })
    };
  });
}

function resolveContentRecipientKey({ extensionId, contentKey, recipientKey }) {
  if (!isContentSelectorEnabled(extensionId)) return "";
  const content = getAccessContentsForExtension(extensionId).find((item) => item.key === String(contentKey || "").trim());
  if (!content) throw createError("content_not_found", 400);
  if (Array.isArray(content.allowedRecipientNames) && content.allowedRecipientNames.length === 0) {
    throw createError("content_unavailable", 403);
  }
  const recipients = getAllowedRecipients(extensionId, content.key, content.allowedRecipientNames);
  const requestedRecipientKey = normalizeName(recipientKey);
  const recipient = requestedRecipientKey ? recipients.find((item) => normalizeName(item.key) === requestedRecipientKey) : recipients[0];
  if (!recipient?.key) {
    if (requestedRecipientKey) throw createError("recipient_not_allowed_for_content", 403);
    throw createError("authorized_recipient_not_configured", 500);
  }
  return recipient.key;
}

function getAllowedRecipients(extensionId, contentKey, allowedRecipientNames) {
  const hasExplicitAllowlist = Array.isArray(allowedRecipientNames);
  const allowed = (hasExplicitAllowlist ? allowedRecipientNames : [])
    .map((name, index) => ({ normalized: normalizeName(name), index }))
    .filter((item) => item.normalized);
  if (hasExplicitAllowlist && allowed.length === 0) return [];

  const configExtensionId = getContentSelectorConfigId(extensionId, contentKey);
  const mappedRecipients = listRecipientsForExtension(configExtensionId);
  if (!hasExplicitAllowlist) return mappedRecipients;

  const allowedNames = new Map(allowed.map((item) => [item.normalized, item.index]));
  return mappedRecipients
    .filter((item) => allowedNames.has(normalizeName(item.key)))
    .sort((a, b) => {
      const aIndex = allowedNames.get(normalizeName(a.key)) ?? Number.MAX_SAFE_INTEGER;
      const bIndex = allowedNames.get(normalizeName(b.key)) ?? Number.MAX_SAFE_INTEGER;
      return aIndex - bIndex;
    });
}

function normalizeName(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

module.exports = { getContentSelectorConfigId, getPublicAccessContents, isContentSelectorEnabled, resolveContentRecipientKey };
