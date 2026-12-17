const rhawkSafety = require("../lib/rhawk-safety");
const core = require("./_extension-config-core");
const { getLatestPayment, getLatestPaymentByBillingKey } = require("../lib/billing-state");
const { listRecipientsForExtension, resolveRecipientEmail } = require("../lib/access-service");

const BROWSER_READ_RUNTIME_IDS = new Set([
  "nicnjmokndbjnpjlikgmnfkihkklobce",
  "nfnpblbakohfcnkngbimljiehklmdcmk",
  "aachjpoooepljhlphhaplfijppgbjdfp",
  "hbokpkaoocpcecbfgfadoplblcfannke",
  "njnehniaiehecdplafcbkdhhmjjcojfe",
  "miipjameglmiodjjgghegcidmkiefmlg"
]);

const RAONY_EMAIL = "raony-oliveira@hotmail.com";
const RAONY_PREMIUM_BILLING_KEY = RAONY_EMAIL + ":47";
const RAONY_STANDARD_BILLING_KEY = RAONY_EMAIL + ":9";
const RAONY_PREMIUM_EXTENSION_IDS = Object.freeze([
  "ocnhopnkhbkgknjhpfcmbihmialpjboj",
  "gklblkkcpmbmnnmjclppoldcdbimoafc"
]);

const BROWSER_READ_BILLING_PROFILES = Object.freeze({
  Deivis: Object.freeze({
    email: "deivisriemer4" + "@gmail.com",
    billingKey: "deivisriemer4" + "@gmail.com",
    recurring: true,
    startDate: "2026-09-11",
    monthlyPrice: "R$ 9,00",
    chargeAmountCents: 900,
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  })
});

// Regras globais por e-mail: aplicadas automaticamente em TODAS as extensões
// onde o destinatário existir no EXTENSION_EMAIL_MAP.
const JANDERSON_EMAIL = "jandergfx@gmail.com";
// IDs do mesmo MAP CURSOS - DVD: runtime atual e alias legado.
// Os demais MAPs onde Janderson tem acesso não recebem perfil de cobrança.
const JANDERSON_CURSOS_DVD_EXTENSION_IDS = Object.freeze([
  "nicnjmokndbjnpjlikgmnfkihkklobce",
  "nfnpblbakohfcnkngbimljiehklmdcmk"
]);

const GLOBAL_EMAIL_BILLING_PROFILES = Object.freeze({
  "lfranklimvieira27@gmail.com": Object.freeze({
    email: "lfranklimvieira27@gmail.com",
    billingKey: "lfranklimvieira27@gmail.com",
    recurring: true,
    startDate: "2026-12-05",
    monthlyPrice: "R$ 47,00",
    chargeAmountCents: 4700,
    sharedPaymentExtensionIds: Object.freeze(["kdiclmpfoijaodmpobpfnakglkpclijl","kjclfjfidoohlndnjldcbcjomjlcgicd","papoapfhfciiaaadmmondbdkfhgilbki","njnehniaiehecdplafcbkdhhmjjcojfe","dmenpfckkeafegadpafdndbnhgfmiffb","jncbkkimmoapjemleedmklnlgiioiffj","ocnhopnkhbkgknjhpfcmbihmialpjboj","gklblkkcpmbmnnmjclppoldcdbimoafc","kjlkomgkandjgpmecnfnindkkgdjadpe","ibkaciaphpkbfikgjnjjfbjcdenlciia","ebfndfgcpnomfmbnpfhnghbemgogoehl","bioajcjmagbibhnleajecienfednodib","kjadaimbcapjhdfeafmopnbfdbgofdko","nicnjmokndbjnpjlikgmnfkihkklobce","ngjacbpbiegcnfkinikfpdkcplhejael","aachjpoooepljhlphhaplfijppgbjdfp","khjkhgcjikniamfapkalobgapfpogfcm","pecillnjjgjhippgfhankonbmnogohol","hbokpkaoocpcecbfgfadoplblcfannke","nfnpblbakohfcnkngbimljiehklmdcmk","miipjameglmiodjjgghegcidmkiefmlg","icbfelnhpolnnlcamcmkadkdkmngdepa"]),
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  }),
  "drivecursos@proton.me": Object.freeze({
    email: "drivecursos@proton.me",
    billingKey: "drivecursos@proton.me",
    recurring: true,
    startDate: "2026-09-18",
    monthlyPrice: "R$ 9,00",
    chargeAmountCents: 900,
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  }),
  "hpx.jbvs@gmail.com": Object.freeze({
    email: "hpx.jbvs@gmail.com",
    billingKey: "hpx.jbvs@gmail.com",
    recurring: true,
    startDate: "2026-09-15",
    monthlyPrice: "R$ 9,00",
    chargeAmountCents: 900,
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  }),
  "jony.mkt@gmail.com": Object.freeze({
    email: "jony.mkt@gmail.com",
    billingKey: "jony.mkt@gmail.com",
    recurring: true,
    startDate: "2026-09-15",
    monthlyPrice: "R$ 9,00",
    chargeAmountCents: 900,
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  }),
  "enkazamodas@gmail.com": Object.freeze({
    email: "enkazamodas@gmail.com",
    billingKey: "enkazamodas@gmail.com",
    recurring: true,
    startDate: "2026-09-15",
    monthlyPrice: "R$ 9,00",
    chargeAmountCents: 900,
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  }),
  "rafa.araujo.27@gmail.com": Object.freeze({
    email: "rafa.araujo.27@gmail.com",
    billingKey: "rafa.araujo.27@gmail.com",
    recurring: true,
    startDate: "2026-09-15",
    monthlyPrice: "R$ 47,00",
    chargeAmountCents: 4700,
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  }),
  // Janderson: cobrança única de R$ 9,00 somente no MAP CURSOS - DVD.
  // Primeiro vencimento em 10/01/2027; o runtime legado compartilha o mesmo pagamento.
  "jandergfx@gmail.com": Object.freeze({
    email: JANDERSON_EMAIL,
    billingKey: JANDERSON_EMAIL,
    recurring: true,
    startDate: "2027-01-10",
    monthlyPrice: "R$ 9,00",
    chargeAmountCents: 900,
    sharedPaymentExtensionIds: JANDERSON_CURSOS_DVD_EXTENSION_IDS,
    supportEmail: "caixa" + "@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  })
});

// E-mails explicitamente sem cobrança no mapa de cobrança da Vercel.
const DISABLED_BILLING_EMAILS = new Set([
  "wisdom.sats89@gmail.com",
  "bragapeedro@gmail.com",
  "cibaldestudio@gmail.com",
  "guilira1408@gmail.com"
]);

// Carência global: preserva o acesso e o valor/plano original; a cobrança só
// poderá ser exigida a partir da data indicada, em qualquer extensão.
const DEFERRED_BILLING_UNTIL = Object.freeze({
  "victorsaantiago@gmail.com": "2026-12-12",
  "lfranklimvieira27@gmail.com": "2027-01-05",
  [JANDERSON_EMAIL]: "2027-01-10"
});

async function extensionConfigHandler(req, res) {
  setCorsHeaders(res);

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  try {
    assertAuthorized(req);
    const body = normalizeBody(req.body);
    const extensionId = String(body.extensionId || "").trim();

    if (!extensionId) {
      res.status(400).json({ ok: false, error: "missing_required_fields" });
      return;
    }

    if (body.rhawkCheck === true) {
      if (!rhawkSafety.canCheck(extensionId) || !process.env.WEBHOOK_TOKEN) {
        return res.status(403).json({ ok: false, error: "unavailable" });
      }
      res.setHeader("Cache-Control", "no-store");
      const status = await rhawkSafety.notice(extensionId, body.activeBrowserRead === true);
      return res.status(200).json({ ok: true, status });
    }

    res.status(200).json({
      ok: true,
      extensionId,
      config: await rhawkSafety.protectConfig(extensionId, await buildPublicExtensionConfig(extensionId))
    });
  } catch (error) {
    res.status(Number(error?.statusCode || 500)).json({
      ok: false,
      error: error instanceof Error ? error.message : "extension_config_failed"
    });
  }
}

async function buildExtensionConfig(extensionId, today = new Date()) {
  const config = await core.buildExtensionConfig(extensionId, today);
  const globalBillingProfiles = await buildGlobalEmailBillingProfiles(extensionId, today, false);
  const pendingProfiles = filterDisabledBillingProfiles({
    ...(config.pendingProfiles || {}),
    ...globalBillingProfiles
  }, today, false);

  if (!isBrowserReadRuntime(extensionId)) {
    return { ...config, pendingProfiles };
  }

  const billingProfiles = await buildBrowserReadBillingProfiles(extensionId, today, false);
  return {
    ...config,
    pendingProfiles: filterDisabledBillingProfiles({
      ...pendingProfiles,
      ...billingProfiles
    }, today, false)
  };
}

async function buildPublicExtensionConfig(extensionId, today = new Date()) {
  const config = await core.buildPublicExtensionConfig(extensionId, today);
  const globalBillingProfiles = await buildGlobalEmailBillingProfiles(extensionId, today, true);
  const pendingProfiles = filterDisabledBillingProfiles({
    ...(config.pendingProfiles || {}),
    ...globalBillingProfiles
  }, today, true);

  if (!isBrowserReadRuntime(extensionId)) {
    return { ...config, pendingProfiles };
  }

  const billingProfiles = await buildBrowserReadBillingProfiles(extensionId, today, true);
  return {
    ...config,
    pendingProfiles: filterDisabledBillingProfiles({
      ...pendingProfiles,
      ...billingProfiles
    }, today, true)
  };
}

async function resolvePendingProfile(extensionId, recipientKey) {
  if (isBrowserReadRuntime(extensionId)) {
    const matchedProfile = await findBrowserReadBillingProfile(extensionId, recipientKey);
    if (matchedProfile && !isBillingDisabledProfile(matchedProfile)) {
      return withBillingDeferral(await buildBillingProfile(extensionId, matchedProfile));
    }
  }

  const globalProfile = findGlobalEmailBillingProfile(extensionId, recipientKey);
  if (globalProfile && !isBillingDisabledProfile(globalProfile)) {
    return withBillingDeferral(await buildBillingProfile(extensionId, globalProfile));
  }

  const coreProfile = await core.resolvePendingProfile(extensionId, recipientKey);
  if (isBillingDisabledProfile(coreProfile)) {
    return null;
  }

  return withBillingDeferral(coreProfile);
}

async function buildBrowserReadBillingProfiles(extensionId, today, dueOnly) {
  const entries = await Promise.all(Object.entries(BROWSER_READ_BILLING_PROFILES).map(async ([key, profile]) => {
    const resolved = await buildBillingProfile(extensionId, profile, today);
    if (dueOnly && !core.isChargeDue(resolved, today)) {
      return null;
    }
    return [key, resolved];
  }));

  return Object.fromEntries(entries.filter(Boolean));
}

async function buildGlobalEmailBillingProfiles(extensionId, today, dueOnly) {
  const entries = [];

  try {
    for (const recipient of listRecipientsForExtension(extensionId)) {
      const email = normalizeEmail(resolveRecipientEmail({ extensionId, recipientKey: recipient.key }));
      const profile = getEmailBillingProfile(extensionId, email);

      if (!profile || isBillingDisabledProfile(profile)) {
        continue;
      }

      const resolved = await buildBillingProfile(extensionId, profile, today);
      if (dueOnly && !core.isChargeDue(resolved, today)) {
        continue;
      }

      entries.push([recipient.key, resolved]);
    }
  } catch (_error) {
    return {};
  }

  return Object.fromEntries(entries);
}

async function buildBillingProfile(extensionId, profile, today = new Date()) {
  const paymentCandidates = [];

  const latestPayment = await getLatestPayment({
    extensionId,
    billingKey: profile.billingKey
  });
  paymentCandidates.push(latestPayment?.paidAt);

  if (Array.isArray(profile.sharedPaymentExtensionIds) && profile.sharedPaymentExtensionIds.length > 0) {
    const sharedPayment = await getLatestPaymentByBillingKey({
      billingKey: profile.billingKey,
      extensionIds: profile.sharedPaymentExtensionIds
    });
    paymentCandidates.push(sharedPayment?.paidAt);
  }

  if (profile.coveredByBillingKey) {
    const coveringPayment = await getLatestPaymentByBillingKey({
      billingKey: profile.coveredByBillingKey,
      extensionIds: profile.coveredByExtensionIds || []
    });
    paymentCandidates.push(coveringPayment?.paidAt);
  }

  paymentCandidates.push(profile.manualPaidAt);

  const effectivePaidAt = getLatestPaidAt(paymentCandidates);
  const dates = core.resolveRecurrenceDates(profile, effectivePaidAt, today);
  const {
    manualPaidAt,
    sharedPaymentExtensionIds,
    coveredByBillingKey,
    coveredByExtensionIds,
    ...publicProfile
  } = profile;

  return { ...publicProfile, ...dates };
}

function getLatestPaidAt(values) {
  let latest = "";

  for (const value of values || []) {
    const date = new Date(value || "");
    if (!Number.isFinite(date.getTime())) continue;

    if (!latest || date.getTime() > new Date(latest).getTime()) {
      latest = date.toISOString();
    }
  }

  return latest;
}

async function findBrowserReadBillingProfile(extensionId, recipientKey) {
  const normalizedKey = String(recipientKey || "").trim().toLowerCase();

  for (const [key, profile] of Object.entries(BROWSER_READ_BILLING_PROFILES)) {
    if (key.toLowerCase() === normalizedKey) {
      return profile;
    }
  }

  try {
    const email = normalizeEmail(resolveRecipientEmail({ extensionId, recipientKey }));
    return Object.values(BROWSER_READ_BILLING_PROFILES)
      .find((profile) => normalizeEmail(profile.email) === email) || null;
  } catch (_error) {
    return null;
  }
}

function findGlobalEmailBillingProfile(extensionId, recipientKey) {
  try {
    const email = normalizeEmail(resolveRecipientEmail({ extensionId, recipientKey }));
    return getEmailBillingProfile(extensionId, email);
  } catch (_error) {
    return null;
  }
}

function getEmailBillingProfile(extensionId, email) {
  const normalizedEmail = normalizeEmail(email);

  if (normalizedEmail === RAONY_EMAIL) {
    const isPremiumExtension = RAONY_PREMIUM_EXTENSION_IDS.includes(String(extensionId || "").trim());

    if (isPremiumExtension) {
      return {
        email: RAONY_EMAIL,
        billingKey: RAONY_PREMIUM_BILLING_KEY,
        recurring: true,
        startDate: "2026-09-20",
        monthlyPrice: "R$ 47,00",
        chargeAmountCents: 4700,
        sharedPaymentExtensionIds: RAONY_PREMIUM_EXTENSION_IDS,
        supportEmail: "caixa" + "@mentorxlab.com",
        supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
      };
    }

    return {
      email: RAONY_EMAIL,
      billingKey: RAONY_STANDARD_BILLING_KEY,
      recurring: true,
      startDate: "2026-09-20",
      monthlyPrice: "R$ 9,00",
      chargeAmountCents: 900,
      coveredByBillingKey: RAONY_PREMIUM_BILLING_KEY,
      coveredByExtensionIds: RAONY_PREMIUM_EXTENSION_IDS,
      supportEmail: "caixa" + "@mentorxlab.com",
      supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
    };
  }

  // Janderson paga uma única mensalidade pelo CURSOS - DVD.
  // Não propagar o perfil aos outros MAPs em que o e-mail também tem acesso.
  if (
    normalizedEmail === JANDERSON_EMAIL &&
    !JANDERSON_CURSOS_DVD_EXTENSION_IDS.includes(String(extensionId || "").trim())
  ) {
    return null;
  }

  return GLOBAL_EMAIL_BILLING_PROFILES[normalizedEmail] || null;
}

function filterDisabledBillingProfiles(pendingProfiles, today = new Date(), dueOnly = false) {
  return Object.fromEntries(
    Object.entries(pendingProfiles || {})
      .filter(([, profile]) => !isBillingDisabledProfile(profile))
      .map(([key, profile]) => [key, withBillingDeferral(profile)])
      .filter(([, profile]) => !dueOnly || core.isChargeDue(profile, today))
  );
}

function withBillingDeferral(profile) {
  if (!profile || typeof profile !== "object") return profile;
  const date = DEFERRED_BILLING_UNTIL[normalizeEmail(profile.email)];
  if (!date) return profile;
  const current = String(profile.renewalDate || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(current) && current >= date) return profile;
  if (["lfranklimvieira27@gmail.com", JANDERSON_EMAIL].includes(normalizeEmail(profile.email)) &&
      String(profile.nextRenewalDate || "") <= date) {
    const next = core.resolveRecurrenceDates({ startDate: date }, "", new Date(date + "T12:00:00Z"));
    return { ...profile, renewalDate: date, nextRenewalDate: next.nextRenewalDate };
  }
  return { ...profile, renewalDate: date };
}

function isBillingDisabledProfile(profile) {
  return DISABLED_BILLING_EMAILS.has(normalizeEmail(profile?.email));
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isBrowserReadRuntime(extensionId) {
  return BROWSER_READ_RUNTIME_IDS.has(String(extensionId || "").trim());
}

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

function assertAuthorized(req) {
  const expectedToken = process.env.WEBHOOK_TOKEN || "";
  const providedToken = getBearerToken(req);

  if (expectedToken && providedToken !== expectedToken) {
    const error = new Error("unauthorized");
    error.statusCode = 401;
    throw error;
  }
}

function getBearerToken(req) {
  const header = String(req.headers.authorization || "");
  if (!header.startsWith("Bearer ")) return "";
  return header.slice("Bearer ".length).trim();
}

function normalizeBody(body) {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch (_error) {
      return {};
    }
  }
  return body;
}

module.exports = extensionConfigHandler;
module.exports.buildExtensionConfig = buildExtensionConfig;
module.exports.buildPublicExtensionConfig = buildPublicExtensionConfig;
module.exports.resolvePendingProfile = resolvePendingProfile;
module.exports.resolveRecurrenceDates = core.resolveRecurrenceDates;
module.exports.isChargeDue = core.isChargeDue;
