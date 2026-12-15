const core = require("./access-service-core");

const CONTENT_SELECTOR_CONFIG_ID = "nicnjmokndbjnpjlikgmnfkihkklobce";
const PIXEL_AI_HUB_CONFIG_ID = "aachjpoooepljhlphhaplfijppgbjdfp";
const FORMACAO_SOCIAL_MEDIA_MAP_ID = "vincisociety-social-media-tay-dantas";
const LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID = "khjkhgcjikniamfapkalobgapfpogfcm";
const RENAUX_BROWSER_READ_RUNTIME_ID = "pecillnjjgjhippgfhankonbmnogohol";
const BROWSER_READ_RUNTIME_IDS = new Set([
  CONTENT_SELECTOR_CONFIG_ID,
  "nfnpblbakohfcnkngbimljiehklmdcmk",
  PIXEL_AI_HUB_CONFIG_ID,
  "hbokpkaoocpcecbfgfadoplblcfannke",
  "njnehniaiehecdplafcbkdhhmjjcojfe",
  "miipjameglmiodjjgghegcidmkiefmlg",
  LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID,
  RENAUX_BROWSER_READ_RUNTIME_ID,
  "ndicahlhcldlopbcpgddleghnanhfcnc"
]);
const CONTENT_SELECTOR_RECIPIENT_MAP_IDS = Object.freeze([
  "jncbkkimmoapjemleedmklnlgiioiffj",
  "ngjacbpbiegcnfkinikfpdkcplhejael",
  "kjadaimbcapjhdfeafmopnbfdbgofdko",
  "ebfndfgcpnomfmbnpfhnghbemgogoehl",
  FORMACAO_SOCIAL_MEDIA_MAP_ID
]);
const STATIC_BROWSER_READ_RECIPIENTS = Object.freeze({
  Deivis: Object.freeze(["deivisriemer4" + "@gmail.com"]),
  Hugo: Object.freeze(["cibaldestudio" + "@gmail.com"]),
  "João": Object.freeze(["jricardopro" + "@gmail.com"]),
  Igor: Object.freeze(["mtcarvalhoyt" + "@gmail.com"]),
  Janderson: Object.freeze(["jandergfx" + "@gmail.com", "lucasalvarezempresa" + "@gmail.com"]),
  "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
  "~ Solicitar Ativação com Adm": Object.freeze(["lucasalvarezempresa" + "@gmail.com"]),
  Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
  "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"]),
  "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
  "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
  Jonatas: Object.freeze(["jonatasgomes244" + "@gmail.com"]),
  Solano: Object.freeze(["cursosetreinamentosbs" + "@gmail.com"]),
  John: Object.freeze(["yesgemeo" + "@gmail.com"]),
  Victor: Object.freeze(["victorsaantiago" + "@gmail.com"])
});

const STATIC_EXTENSION_RECIPIENTS = Object.freeze({
  [FORMACAO_SOCIAL_MEDIA_MAP_ID]: Object.freeze({
    "bobs.fisio@gmail.com": Object.freeze(["bobs.fisio@gmail.com"]),
    "ramondepicos@gmail.com": Object.freeze(["ramondepicos@gmail.com"]),
    "isasmlima@gmail.com": Object.freeze(["isasmlima@gmail.com"]),
    "jirlanof@gmail.com": Object.freeze(["jirlanof@gmail.com"]),
    "lucasalvarezempresa@gmail.com": Object.freeze(["lucasalvarezempresa@gmail.com"])
  }),
  nfnpblbakohfcnkngbimljiehklmdcmk: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
  }),
  miipjameglmiodjjgghegcidmkiefmlg: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
  }),
  kjadaimbcapjhdfeafmopnbfdbgofdko: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "~ Solicitar Ativação com Adm": Object.freeze(["lucasalvarezempresa" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
  }),
  [PIXEL_AI_HUB_CONFIG_ID]: Object.freeze({
    Nathan: Object.freeze(["kalelassistente" + "@gmail.com"]),
    Victor: Object.freeze(["victorsaantiago" + "@gmail.com"])
  }),
  [RENAUX_BROWSER_READ_RUNTIME_ID]: Object.freeze({
    "Jonatas": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    "~ Solicitar Ativação com Adm": Object.freeze(["lucasalvarezempresa" + "@gmail.com"])
  }),
  [LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID]: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    "~ Solicitar Ativação com Adm": Object.freeze(["lucasalvarezempresa" + "@gmail.com"])
  }),
  kdiclmpfoijaodmpobpfnakglkpclijl: Object.freeze({
    "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"])
  }),
  jncbkkimmoapjemleedmklnlgiioiffj: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Pedro: Object.freeze(["bragapeedro" + "@gmail.com", "lucasalvarezempresa" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
    Cynthia: Object.freeze(["cynthiaamsiqueira" + "@gmail.com"]),
    Victor: Object.freeze(["victorsaantiago" + "@gmail.com"])
  }),
  kjlkomgkandjgpmecnfnindkkgdjadpe: Object.freeze({
    Will: Object.freeze(["wisdom.sats89" + "@gmail.com", "lucasalvarezempresa" + "@gmail.com"])
  }),
  ibkaciaphpkbfikgjnjjfbjcdenlciia: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Will: Object.freeze(["wisdom.sats89" + "@gmail.com", "lucasalvarezempresa" + "@gmail.com"]),
    Janderson: Object.freeze(["jandergfx" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    Solano: Object.freeze(["cursosetreinamentosbs" + "@gmail.com"]),
    John: Object.freeze(["yesgemeo" + "@gmail.com"]),
    Victor: Object.freeze(["victorsaantiago" + "@gmail.com"])
  }),
  gklblkkcpmbmnnmjclppoldcdbimoafc: Object.freeze({
    Will: Object.freeze(["wisdom.sats89" + "@gmail.com", "lucasalvarezempresa" + "@gmail.com"]),
    "777": Object.freeze(["gabrieg7.1997" + "@gmail.com"]),
    SubSaiki: Object.freeze(["DiogoLocke" + "@gmail.com"])
  }),
  ocnhopnkhbkgknjhpfcmbihmialpjboj: Object.freeze({
    "777": Object.freeze(["gabrieg7.1997" + "@gmail.com"]),
    SubSaiki: Object.freeze(["DiogoLocke" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    mourananda: Object.freeze(["mourananda" + "@icloud.com"]),
    "Ana Schneider": Object.freeze(["anaschneider181952" + "@gmail.com"])
  }),
  ngjacbpbiegcnfkinikfpdkcplhejael: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Janderson: Object.freeze(["jandergfx" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    John: Object.freeze(["yesgemeo" + "@gmail.com"]),
    Will: Object.freeze(["wisdom.sats89" + "@gmail.com"])
  }),
  dmenpfckkeafegadpafdndbnhgfmiffb: Object.freeze({
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    Janderson: Object.freeze(["jandergfx" + "@gmail.com"]),
    Gustavo: Object.freeze(["Gustavohchinad" + "@gmail.com"]),
    Victor: Object.freeze(["victorsaantiago" + "@gmail.com"])
  }),
  hbokpkaoocpcecbfgfadoplblcfannke: Object.freeze({
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Janderson: Object.freeze(["jandergfx" + "@gmail.com"]),
    Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
    "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"]),
    "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    John: Object.freeze(["yesgemeo" + "@gmail.com"])
  }),
  nicnjmokndbjnpjlikgmnfkihkklobce: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Jonatas: Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    "~ Solicitar Ativação com Adm": Object.freeze(["lucasalvarezempresa" + "@gmail.com"]),
    Davidson: Object.freeze(["davidsonmfreitas" + "@gmail.com"]),
    Janderson: Object.freeze(["jandergfx" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"]),
    "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    Victor: Object.freeze(["victorsaantiago" + "@gmail.com"])
  }),
  ebfndfgcpnomfmbnpfhnghbemgogoehl: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Janderson: Object.freeze(["jandergfx" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
    "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"]),
    "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    Solano: Object.freeze(["cursosetreinamentosbs" + "@gmail.com"])
  }),
  icbfelnhpolnnlcamcmkadkdkmngdepa: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Janderson: Object.freeze(["jandergfx" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
    "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"]),
    "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    Solano: Object.freeze(["cursosetreinamentosbs" + "@gmail.com"])
  }),
  aachjpoooepljhlphhaplfijppgbjdfp: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Arcanjo Vasconcelos": Object.freeze(["arcanjovasconcelos10" + "@gmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
    "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"]),
    "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
    Solano: Object.freeze(["cursosetreinamentosbs" + "@gmail.com"]),
    John: Object.freeze(["yesgemeo" + "@gmail.com"]),
    Victor: Object.freeze(["victorsaantiago" + "@gmail.com"])
  }),
  bioajcjmagbibhnleajecienfednodib: Object.freeze({
    "~ Solicitar Ativação com Adm": Object.freeze(["lucasalvarezempresa" + "@gmail.com"]),
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Gino Palma Jr.": Object.freeze(["ginopalmajr" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    "Daniel Lins": Object.freeze(["daniel_lsilva" + "@hotmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    John: Object.freeze(["yesgemeo" + "@gmail.com"])
  }),
  papoapfhfciiaaadmmondbdkfhgilbki: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Solano: Object.freeze(["cursosetreinamentosbs" + "@gmail.com"]),
    John: Object.freeze(["yesgemeo" + "@gmail.com"]),
    "Ana Schneider": Object.freeze(["anaschneider181952" + "@gmail.com"])
  }),
  njnehniaiehecdplafcbkdhhmjjcojfe: Object.freeze({
    "Barlatay": Object.freeze(["barlatay" + "@gmail.com"]),
    "Higor A7X": Object.freeze(["higora7x" + "@hotmail.com"]),
    "Nayara Andrade": Object.freeze(["nayaraandrade272" + "@gmail.com"]),
    "Anna Cursos Gade": Object.freeze(["annacursosgade" + "@gmail.com"]),
    Sam: Object.freeze(["samuelbuenopessoal" + "@gmail.com"]),
    "Gabriel Solano": Object.freeze(["gabrielsolano2002" + "@gmail.com"]),
    Lira: Object.freeze(["guilira1408" + "@gmail.com"]),
    "Moisés": Object.freeze(["Wally.bb" + "@gmail.com"]),
    "Jonatas Gomes": Object.freeze(["jonatasgomes244" + "@gmail.com"]),
    Solano: Object.freeze(["cursosetreinamentosbs" + "@gmail.com"]),
    John: Object.freeze(["yesgemeo" + "@gmail.com"]),
    "Ana Schneider": Object.freeze(["anaschneider181952" + "@gmail.com"])
  })
});

function resolveBrowserReadConfigId(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();

  if (normalizedExtensionId === LINGUAGEM_SECRETA_BROWSER_READ_RUNTIME_ID ||
      normalizedExtensionId === RENAUX_BROWSER_READ_RUNTIME_ID) {
    return normalizedExtensionId;
  }

  return BROWSER_READ_RUNTIME_IDS.has(normalizedExtensionId)
    ? CONTENT_SELECTOR_CONFIG_ID
    : normalizedExtensionId;
}

function resolveRecipientListConfigId(extensionId) {
  const normalizedExtensionId = String(extensionId || "").trim();
  if (normalizedExtensionId === PIXEL_AI_HUB_CONFIG_ID) {
    return PIXEL_AI_HUB_CONFIG_ID;
  }
  return resolveBrowserReadConfigId(normalizedExtensionId);
}

function ensureBrowserReadRuntimeIdsAreAuthorized() {
  const raw = String(process.env.ALLOWED_EXTENSION_IDS || "").trim();

  if (!raw) {
    return;
  }

  const ids = raw.split(",").map((item) => item.trim()).filter(Boolean);

  if (!ids.includes(CONTENT_SELECTOR_CONFIG_ID)) {
    return;
  }

  for (const extensionId of [...BROWSER_READ_RUNTIME_IDS, ...CONTENT_SELECTOR_RECIPIENT_MAP_IDS]) {
    if (!ids.includes(extensionId)) {
      ids.push(extensionId);
    }
  }

  process.env.ALLOWED_EXTENSION_IDS = ids.join(",");
}

ensureBrowserReadRuntimeIdsAreAuthorized();

function mapDisplayArgs(args) {
  if (!args || typeof args !== "object") {
    return args;
  }

  return {
    ...args,
    extensionId: resolveBrowserReadConfigId(args.extensionId)
  };
}

function getStaticBrowserReadRecipientTargets(extensionId, recipientKey) {
  const normalizedExtensionId = String(extensionId || "").trim();
  const normalizedRecipientKey = String(recipientKey || "").trim().toLowerCase();

  if (!BROWSER_READ_RUNTIME_IDS.has(normalizedExtensionId) || !normalizedRecipientKey) {
    return null;
  }

  for (const [key, targets] of Object.entries(STATIC_BROWSER_READ_RECIPIENTS)) {
    if (key.toLowerCase() === normalizedRecipientKey) {
      return [...targets];
    }
  }

  return null;
}

function getStaticExtensionRecipientTargets(extensionId, recipientKey) {
  const normalizedExtensionId = String(extensionId || "").trim();
  const normalizedRecipientKey = String(recipientKey || "").trim().toLowerCase();
  const entry = STATIC_EXTENSION_RECIPIENTS[normalizedExtensionId];

  if (!entry || !normalizedRecipientKey) {
    return null;
  }

  for (const [key, targets] of Object.entries(entry)) {
    if (key.toLowerCase() === normalizedRecipientKey) {
      return [...targets];
    }
  }

  return null;
}

function mergeStaticBrowserReadRecipients(extensionId, recipients) {
  const normalizedExtensionId = String(extensionId || "").trim();
  const baseRecipients = Array.isArray(recipients) ? [...recipients] : [];

  if (!BROWSER_READ_RUNTIME_IDS.has(normalizedExtensionId)) {
    return baseRecipients;
  }

  const knownKeys = new Set(baseRecipients.map((item) => String(item?.key || "").trim().toLowerCase()));

  for (const key of Object.keys(STATIC_BROWSER_READ_RECIPIENTS)) {
    if (!knownKeys.has(key.toLowerCase())) {
      baseRecipients.push({ key, label: key });
    }
  }

  return baseRecipients;
}

function mergeStaticExtensionRecipients(extensionId, recipients) {
  const normalizedExtensionId = String(extensionId || "").trim();
  const baseRecipients = Array.isArray(recipients) ? [...recipients] : [];
  const entry = STATIC_EXTENSION_RECIPIENTS[normalizedExtensionId];

  if (!entry) {
    return baseRecipients;
  }

  const knownKeys = new Set(baseRecipients.map((item) => String(item?.key || "").trim().toLowerCase()));

  for (const key of Object.keys(entry)) {
    if (!knownKeys.has(key.toLowerCase())) {
      baseRecipients.push({ key, label: key });
    }
  }

  return baseRecipients;
}

function resolveRecipientTargetsWithRuntimeFallback(args) {
  const staticBrowserTargets = getStaticBrowserReadRecipientTargets(args?.extensionId, args?.recipientKey);
  if (staticBrowserTargets?.length) {
    return staticBrowserTargets;
  }

  const staticExtensionTargets = getStaticExtensionRecipientTargets(args?.extensionId, args?.recipientKey);
  if (staticExtensionTargets?.length) {
    return staticExtensionTargets;
  }

  const normalizedExtensionId = String(args?.extensionId || "").trim();
  const mappedExtensionId = resolveBrowserReadConfigId(normalizedExtensionId);

  if (!BROWSER_READ_RUNTIME_IDS.has(normalizedExtensionId) || mappedExtensionId === normalizedExtensionId) {
    return core.resolveRecipientTargets(mapDisplayArgs(args));
  }

  try {
    return core.resolveRecipientTargets(args);
  } catch (runtimeError) {
    try {
      return core.resolveRecipientTargets(mapDisplayArgs(args));
    } catch (_mappedError) {
      throw runtimeError;
    }
  }
}

module.exports = {
  buildAdminAlertEmailMessage(args) {
    return core.buildAdminAlertEmailMessage(mapDisplayArgs(args));
  },
  buildEmailMessage(args) {
    return core.buildEmailMessage(mapDisplayArgs(args));
  },
  buildWhatsAppAlertMessage(args) {
    return core.buildWhatsAppAlertMessage(mapDisplayArgs(args));
  },
  createAccessChallenge(args) {
    return core.createAccessChallenge(args);
  },
  listRecipientsForExtension(extensionId) {
    let recipients = [];

    try {
      recipients = core.listRecipientsForExtension(resolveRecipientListConfigId(extensionId));
    } catch (error) {
      const staticRecipients = mergeStaticExtensionRecipients(extensionId, []);
      if (staticRecipients.length === 0) {
        throw error;
      }
      recipients = staticRecipients;
    }

    return mergeStaticExtensionRecipients(
      extensionId,
      mergeStaticBrowserReadRecipients(extensionId, recipients)
    );
  },
  resolveRecipientEmail(args) {
    return resolveRecipientTargetsWithRuntimeFallback(args)[0];
  },
  resolveRecipientTargets(args) {
    return resolveRecipientTargetsWithRuntimeFallback(args);
  },
  verifyAccessChallenge(args) {
    return core.verifyAccessChallenge(args);
  }
};
