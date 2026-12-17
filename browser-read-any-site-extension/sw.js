importScripts("combo-auth-session.js");
const comboAuthSessions = createComboAuthSessions(9350);
const AUTH_CONFIG_KEY = "authConfig";
const LOCK_STATE_KEY = "lockState";
const LAST_ACTIVE_TAB_KEY = "lastActiveTabSnapshot";
const SESSION_KEY = "browserSessionId";
const EXTENSION_CONFIG_CACHE_KEY = "extensionConfigCache";
const REMOTE_SITE_STYLES_CACHE_KEY = "remoteSiteStylesCache";
const STARTUP_REMOTE_REFRESH_KEY = "startupRemoteDataRefresh";
const REMOTE_SITE_STYLES_CACHE_SCHEMA_VERSION = 1;
const REMOTE_SITE_STYLES_CACHE_TTL_MS = 5 * 60 * 1000;
const REMOTE_SITE_STYLE_ALLOWED_HOSTS = new Set(["vincisociety.curseduca.pro"]);
const DEFAULT_WEBHOOK_URL = "https://noe-frontend.vercel.app/api/send-code";
const DEFAULT_WEBHOOK_TOKEN = "b4b7f9f9e7c64f3d9c1a8d2f6e3b7a91";
const BLOCKED_PAGE_PATH = "blocked.html";
const TEMP_DISABLE_BROWSER_LOCK = false;
const EXTENSION_CONFIG_CACHE_SCHEMA_VERSION = 4;
const CONTENT_SELECTOR_EXTENSION_ID = "nicnjmokndbjnpjlikgmnfkihkklobce";
const BROWSER_READ_ANY_SITE_RUNTIME_ID = "ndicahlhcldlopbcpgddleghnanhfcnc";
const CONTENT_SELECTOR_EXTENSION_IDS = new Set([
  CONTENT_SELECTOR_EXTENSION_ID,
  BROWSER_READ_ANY_SITE_RUNTIME_ID,
  "bioajcjmagbibhnleajecienfednodib",
  "nfnpblbakohfcnkngbimljiehklmdcmk",
  "miipjameglmiodjjgghegcidmkiefmlg",
  "aachjpoooepljhlphhaplfijppgbjdfp"
]);
const PIXEL_EXTENSION_ID = "opebpmbhihaffdfogpeimddbpjhhejpk";
const PIXEL_GATE_QUERY_MESSAGE = "browser-read:get-state";
const PIXEL_GATE_UNLOCKED_MESSAGE = "browser-read:unlocked";
const PIXEL_GATE_LOCKED_MESSAGE = "browser-read:locked";
const COURSES_DVD_EXTENSION_ID = "jamchgcokehlhclhjgooeihlhnoblmji";
const COURSES_DVD_ACCESS_URL = `chrome-extension://${COURSES_DVD_EXTENSION_ID}/src/access/access.html`;
const COURSES_DVD_BLOCKED_URL = `chrome-extension://${COURSES_DVD_EXTENSION_ID}/blocked.html`;
const COURSES_DVD_ACCESS_MESSAGE = "browser-read:set-content-access";
const COURSES_DVD_STATUS_MESSAGE = "browser-read:get-companion-status";
const COURSES_DVD_RELOAD_MESSAGE = "browser-read:reload-extension";
const COURSES_DVD_OPEN_PERMISSION_MESSAGE = "browser-read:open-permission-page";
const AUTONEXT_EXTENSION_ID = "ajbahhfleppkggefflekfencifmodjed";
const AUTONEXT_BLOCKED_URL = `chrome-extension://${AUTONEXT_EXTENSION_ID}/blocked.html`;
const AUTONEXT_ACCESS_MESSAGE = "browser-read:set-content-access";
const AUTONEXT_STATUS_MESSAGE = "browser-read:get-companion-status";
const AUTONEXT_RELOAD_MESSAGE = "browser-read:reload-extension";
const AUTONEXT_OPEN_PERMISSION_MESSAGE = "browser-read:open-permission-page";
const AUTONEXT_CONTENT_KEY = "comunidade-autonext-vibestack";
const PIXEL_AI_HUB_CONTENT_KEY = "pixel-ai-hub";
const ROTA100K_CONTENT_KEY = "rota-100k-rota-viral";
const ROTA100K_HUB_URL = "https://members.kiwify.com/?club=ab57227e-651a-494f-ab24-d6805544ea28";
const ROTA100K_ALLOWED_ORIGINS = Object.freeze([
  "https://members.kiwify.com",
  "https://dashboard.kiwify.com"
]);
const PIXEL_AI_HUB_PRIMARY_URL = "https://hotmart.com/pt-br/club/pixel-educacao";
const PIXEL_AI_HUB_URLS = Object.freeze([
  PIXEL_AI_HUB_PRIMARY_URL,
  "https://checklist.pixeleducacao.com.br/"
]);
const PIXEL_AI_HUB_APP_ORIGIN = "https://app.pixeleducacao.com.br";
const PIXEL_AI_HUB_CHECKLIST_ORIGIN = "https://checklist.pixeleducacao.com.br";
const PIXEL_AI_HUB_CASES_ORIGIN = "https://cases.pixeleducacao.com.br";
const PIXEL_AI_HUB_HOTMART_ORIGIN = "https://hotmart.com";
const PIXEL_AI_HUB_HOTMART_REGEX = "^https://([^/]+\\.)?hotmart\\.com/";
const EXTERNAL_EXTENSION_MESSAGE_TIMEOUT_MS = 1500;
const AUTONEXT_SUSPENDED_EXTENSIONS_KEY = "autonextSuspendedExtensions";
const AUTONEXT_ISOLATION_ACTIVE_KEY = "autonextIsolationActive";
const COMBO_SUSPENDED_EXTENSIONS_KEY = "comboVitalicioSuspendedExtensions";
const COMBO_ISOLATION_ACTIVE_KEY = "comboVitalicioIsolationActive";
const COMBO_ISOLATION_EXTENSION_ID_KEY = "comboVitalicioIsolationExtensionId";
const EDU_LED_SUSPENDED_EXTENSIONS_KEY = "eduLedSuspendedExtensions";
const EDU_LED_ISOLATION_ACTIVE_KEY = "eduLedIsolationActive";
const EDU_LED_ISOLATION_EXTENSION_ID_KEY = "eduLedIsolationExtensionId";
const SCOPED_BLOCK_RULE_ID = 9101;
const SCOPED_ALLOW_RULE_ID_START = 9102;
const SCOPED_ZOOM_ENTRY_RULE_ID = SCOPED_ALLOW_RULE_ID_START + 2;
const SCOPED_ZOOM_WEB_CLIENT_RULE_ID = SCOPED_ALLOW_RULE_ID_START + 3;
const COMBO_SCOPED_ALLOW_RULE_ID_START = 9301;
const COMBO_SCOPED_ALLOW_RULE_COUNT = 14;
const COMBO_SCOPED_ALLOW_RULE_IDS = Array.from(
  { length: COMBO_SCOPED_ALLOW_RULE_COUNT },
  (_, index) => COMBO_SCOPED_ALLOW_RULE_ID_START + index
);
const COMBO_AUTH_ENTRY_RULE_ID_START = COMBO_SCOPED_ALLOW_RULE_ID_START + COMBO_SCOPED_ALLOW_RULE_COUNT;
const COMBO_AUTH_ENTRY_RULE_COUNT = 12;
const COMBO_AUTH_ENTRY_RULE_IDS = Array.from(
  { length: COMBO_AUTH_ENTRY_RULE_COUNT },
  (_, index) => COMBO_AUTH_ENTRY_RULE_ID_START + index
);
const COMBO_OIDC_AUTHORIZE_RULE_ID = COMBO_AUTH_ENTRY_RULE_ID_START + COMBO_AUTH_ENTRY_RULE_COUNT;
const ZOOM_SESSION_ALLOW_RULE_ID = 9201;
const PIXEL_AI_HUB_CASES_RULE_ID = 9251;
const SCOPED_RULE_IDS = [
  SCOPED_BLOCK_RULE_ID,
  SCOPED_ALLOW_RULE_ID_START,
  SCOPED_ALLOW_RULE_ID_START + 1,
  SCOPED_ZOOM_ENTRY_RULE_ID,
  SCOPED_ZOOM_WEB_CLIENT_RULE_ID,
  PIXEL_AI_HUB_CASES_RULE_ID,
  ...COMBO_SCOPED_ALLOW_RULE_IDS,
  ...COMBO_AUTH_ENTRY_RULE_IDS,
  COMBO_OIDC_AUTHORIZE_RULE_ID
];
const CLAUDE_BROWSER_READ_EXTENSION_ID = "hbokpkaoocpcecbfgfadoplblcfannke";
const CLAUDE_CLEAN_EXTENSION_ID = "gphcdebdfhjiomklliooamglagpphnii";
const CLAUDE_CLEAN_ACCESS_MESSAGE = "browser-read:set-content-access";
const CLAUDE_CODE_CONTENT_KEY = "claude-code-architect";
const CLAUDE_CODE_HOTMART_AUTH_ORIGINS = Object.freeze([
  "https://sso.hotmart.com",
  "https://sso-surrogate.hotmart.com"
]);

const COMBO_VITALICIO_CONTENT_KEY = "combo-vitalicio-leandro-ladeira";
const COMBO_VITALICIO_LABEL = "Combo vitalicio";
const COMBO_VITALICIO_BASE_URL = "https://hotmart.com/pt-br/club/";
const COMBO_VITALICIO_ALLOWED_PRODUCT_PATHS = new Set([
  "/pt-br/club/light-copy/products/2438760",
  "/pt-br/club/light-copy/products/2617625",
  "/pt-br/club/seu-produto-pronto/products/5982822",
  "/pt-br/club/vendatodosantodianew/products/1006882",
  "/pt-br/club/superads/products/4468950",
  "/pt-br/club/reuniao-da-mandala/products/4502972",
  "/pt-br/club/whatsapp10x/products/4530858",
  "/pt-br/club/stories-10x/products/1817832",
  "/pt-br/club/conversao-10x/products/4530978",
  "/pt-br/club/filosofia-ladeira/products/3799079",
  "/pt-br/club/melhores-palestras-da-mentoria-fluxo/products/4506254",
  "/pt-br/club/crescimento-10x/products/4530992",
  "/pt-br/club/fluxomatic/products/4159619",
  "/pt-br/club/vendatodosantodianew/products/4956523"
]);
const COMBO_VITALICIO_ALLOWED_CLUB_SLUGS = new Set([
  "light-copy",
  "seu-produto-pronto",
  "vendatodosantodianew",
  "superads",
  "reuniao-da-mandala",
  "whatsapp10x",
  "stories-10x",
  "conversao-10x",
  "filosofia-ladeira",
  "melhores-palestras-da-mentoria-fluxo",
  "crescimento-10x",
  "fluxomatic"
]);
const COMBO_VITALICIO_ACCESS_MESSAGE = "browser-read:set-content-access";
const COMBO_VITALICIO_EXTENSION_NAMES = ["combo vitalicio", "combo vitalício"];
const COMBO_READ_PERMISSION_KEY = "comboVitalicioReadPermission";
const COMBO_AUTH_FLOW_MESSAGE = "combo-vitalicio:auth-flow";
const COMBO_AUTH_HOSTS = new Set([
  "sso.hotmart.com",
  "sso-surrogate.hotmart.com",
  "consumer.hotmart.com"
]);

const EDU_LED_CONTENT_KEY = "edu-led-growth";
const EDU_LED_EXTENSION_ID = "kboehlnbpllkohfhcacjpjpgkbiaebmh";
const EDU_LED_MIN_VERSION = "1.4.1";
const EDU_LED_LABEL = "EDU-LED GROWTH";
const EDU_LED_MAIN_URL = "https://hotmart.com/pt-br/club/full-stack-marketing/";
const EDU_LED_ACCESS_MESSAGE = "browser-read:set-content-access";
const EDU_LED_EXTENSION_NAMES = [
  "(BAN) EDU-LED Growth",
  "(BAN) Hotmart Full Stack Marketing",
  "EDU-LED Growth"
];
const EDU_LED_ALLOWED_AUTH_HOSTS = new Set([
  "sso.hotmart.com",
  "sso-surrogate.hotmart.com",
  "consumer.hotmart.com"
]);
const COMBO_PERMISSION_PAGE_PATH = "combo-permission.html";
const COMBO_LINKS_PAGE_PATH = "combo-links.html";
const COMBO_LAUNCH_PAGE_PATH = "combo-launch.html";
const COMBO_NAVIGATION_PREFIX = "comboNavigation:";
const COMBO_NAVIGATION_SOURCE_PREFIX = "comboNavigationSource:";
const COMBO_NAVIGATION_EVENT_LIMIT = 80;

const DTC_EXPERIENCE_CONTENT_KEY = "dtc-experience";
const DTC_CONTENT_KEYS = new Set(["dtc-viral-lab", DTC_EXPERIENCE_CONTENT_KEY]);
const DTC_ALLOWED_ORIGINS = ["https://dtcvirallab.com", "https://v2.aionmembers.com"];
const DTC_ZOOM_SESSION_ORIGINS = new Set([
  "https://us05web.zoom.us",
  "https://app.zoom.us"
]);
const DTC_ZOOM_ENTRY_REGEX = "^https://us05web\\.zoom\\.us/j/[0-9]{9,13}/?\\?pwd=[^&#\\s]+(?:&[^#]*)?(?:#.*)?$";
const DTC_ZOOM_WEB_CLIENT_REGEX = "^https://app\\.zoom\\.us/wc/(?:join/[0-9]{9,13}|[0-9]{9,13}/join)/?\\?(?:[^#&]*&)*pwd=[^&#\\s]+(?:&[^#]*)?(?:#.*)?$";
const CONTENT_URL_FALLBACKS = {
  "doug-skool": "https://www.skool.com/",
  "pixel-ai-hub": "https://hotmart.com/pt-br/club/pixel-educacao",
  "comunidade-growth-hackers": "https://comunidadegrowthhackers.cademi.com.br/",
  "comunidade-autonext-vibestack": "https://comunidade.ericorenato.com.br/m/courses",
  "combo-vitalicio-leandro-ladeira": COMBO_VITALICIO_BASE_URL,
  "edu-led-growth": EDU_LED_MAIN_URL,
  "dtc-viral-lab": "https://dtcvirallab.com/",
  "dtc-experience": "https://v2.aionmembers.com/",
  [ROTA100K_CONTENT_KEY]: ROTA100K_HUB_URL
};
const ALLOWED_WHILE_LOCKED_ORIGINS = new Set([]);

// RHAWK.pro: advisory presence is never a grant or a reason to send a code.
const RHAWK_DIRECT_IDS = new Set(["icbfelnhpolnnlcamcmkadkdkmngdepa", "ebfndfgcpnomfmbnpfhnghbemgogoehl"]);
const RHAWK_COMBO_ID = "miipjameglmiodjjgghegcidmkiefmlg";
const RHAWK_CHECK_ALARM = "rhawk-safety-check";
const RHAWK_PAUSE = "RHAWK.pro está pausado por segurança. Nenhum código será enviado.";

function isRhawkRequest(key) {
  return RHAWK_DIRECT_IDS.has(chrome.runtime.id) || String(key || "").trim() === "rhawk-pro";
}

function handlesRhawk() {
  return RHAWK_DIRECT_IDS.has(chrome.runtime.id) || chrome.runtime.id === RHAWK_COMBO_ID;
}

async function rhawkSafetyStatus(reportOnly = false) {
  const paused = { ok: false, blocked: true, error: RHAWK_PAUSE };
  if (!handlesRhawk()) return paused;
  let local = false;
  try {
    const [state, storage] = await Promise.all([getLockState(), chrome.storage.session.get(SESSION_KEY)]);
    if (state?.unlocked === true && state.extensionId === chrome.runtime.id &&
        state.sessionId && state.sessionId === storage[SESSION_KEY] && isRhawkRequest(state.contentKey)) {
      const tabs = await chrome.tabs.query({ url: ["https://rhawk.pro/*", "https://www.rhawk.pro/*"] });
      local = tabs.some(tab => !tab.discarded);
    }
    if (!local && reportOnly) return paused;
    const auth = await getAuthConfig();
    // Never forward presence reports to custom webhooks.
    if (auth.webhookUrl === DEFAULT_WEBHOOK_URL && auth.webhookToken) {
      const response = await postJson(buildSiblingApiUrl(auth.webhookUrl, "extension-config"), {
        extensionId: chrome.runtime.id, rhawkCheck: true, activeBrowserRead: local
      }, auth.webhookToken);
      if (!local && response?.ok && response.status?.recent === true) {
        return { ...paused, recent: true, error: "O Browser Read registrou atividade recente no RHAWK.pro. Novo acesso bloqueado." };
      }
    }
  } catch { /* A failed check must not turn into permission. */ }
  return local ? { ...paused, recent: true, error: "O RHAWK.pro já está aberto neste perfil do Browser Read. Novo acesso bloqueado." } : paused;
}

if (handlesRhawk() && chrome.alarms?.onAlarm) {
  // A worker can wake up with a previously unlocked session and no new storage event.
  void rhawkSafetyStatus(true);
  chrome.alarms.onAlarm.addListener(alarm => {
    if (alarm.name === RHAWK_CHECK_ALARM) void rhawkSafetyStatus(true);
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[LOCK_STATE_KEY]) return;
    const state = changes[LOCK_STATE_KEY].newValue;
    if (state?.unlocked && isRhawkRequest(state.contentKey)) {
      void chrome.alarms.create(RHAWK_CHECK_ALARM, { periodInMinutes: 1 });
      void rhawkSafetyStatus(true);
    } else {
      void chrome.alarms.clear(RHAWK_CHECK_ALARM);
    }
  });
}

chrome.runtime.onInstalled.addListener(() => {
  void (async () => {
    await reconcileCompanionIsolationState();
    await bootstrapLock("installed");
    if (chrome.runtime.id === BROWSER_READ_ANY_SITE_RUNTIME_ID) await refreshRemoteStartupData("installed");
  })();
});

chrome.runtime.onStartup.addListener(() => {
  void (async () => {
    await reconcileCompanionIsolationState();
    await bootstrapLock("startup");
    if (chrome.runtime.id === BROWSER_READ_ANY_SITE_RUNTIME_ID) await refreshRemoteStartupData("startup");
  })();
});

function isTransientCreatedTabUrl(url) {
  const value = String(url || "").trim();
  return /^(?:chrome|edge):\/\/(?:newtab|new-tab-page)\/?(?:[?#].*)?$/i.test(value)
    || /^(?:about:blank|about:newtab)$/i.test(value);
}

async function enforceCreatedTabAfterUrlSettles(tabId, attempt = 0) {
  if (!Number.isInteger(tabId)) return;
  const current = await chrome.tabs.get(tabId).catch(() => null);
  if (!current) return;
  const currentUrl = current.pendingUrl || current.url || "";

  // AdsPower/Chromium can emit tabs.onCreated while tabs.create({url}) still
  // reports chrome://newtab/ or about:blank. Enforcing scope at that instant
  // redirected the launch tab to combo-links.html before its navigation state
  // existed. Re-read the same tab until the real URL is visible; no URL/domain
  // is granted by this delay.
  if ((!currentUrl || isTransientCreatedTabUrl(currentUrl)) && attempt < 40) {
    await new Promise(resolve => setTimeout(resolve, 75));
    return enforceCreatedTabAfterUrlSettles(tabId, attempt + 1);
  }

  if (!currentUrl) return;
  await enforceLockedTab(tabId, currentUrl);
  await maybeInjectZoomWebClientAutomation(tabId, currentUrl);
}

chrome.tabs.onCreated.addListener((tab) => {
  void reconcileCompanionIsolationState();
  void rememberTabSnapshot(tab);
  void enforceCreatedTabAfterUrlSettles(tab?.id).catch(() => undefined);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!changeInfo.url && !changeInfo.status) return;
  const tabUrl = changeInfo.url || tab.pendingUrl || tab.url || "";

  if (tab.active) {
    void rememberTabSnapshot(tab);
  }

  if (!tabUrl) {
    return;
  }

  void updateComboNavigationFromTab(tabId, tabUrl, changeInfo.status).catch(() => undefined);
  void enforceLockedTab(tabId, tabUrl).catch(() => undefined);
  void maybeInjectZoomWebClientAutomation(tabId, tabUrl).catch(() => undefined);
});

chrome.tabs.onRemoved.addListener((tabId) => {
  void revokeZoomMeetingTab(tabId).catch(() => undefined);
  void setComboAuthTabAuthorized(tabId, false).catch(() => undefined);
  void (async () => {
    const navigation = await readComboNavigation(tabId);
    if (navigation) {
      await recordComboNavigationEvent(tabId, "tab_removed", { status: navigation.status || "unknown" });
      await clearComboNavigationSourceIndex(navigation.sourceTabId, tabId);
      await writeComboNavigation(tabId, {
        ...navigation,
        status: "cancelled",
        error: navigation.error || "A aba de preparação/produto foi fechada.",
        updatedAt: Date.now()
      });
    }
  })().catch(() => undefined);
});

chrome.tabs.onActivated.addListener((activeInfo) => {
  void rememberTabById(activeInfo.tabId);
});

void injectZoomAutomationIntoOpenTabs().catch(() => undefined);

chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    return;
  }

  void rememberActiveTabFromWindow(windowId);
});

chrome.permissions?.onAdded?.addListener(() => {
  void handleSiteAccessPolicyChange();
});

chrome.permissions?.onRemoved?.addListener(() => {
  void handleSiteAccessPolicyChange();
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  void (async () => {
    try {
      if (message?.type === "combo:open-product") {
        sendResponse(await openComboProduct(message.url, sender, message.tabId));
        return;
      }
      if (message?.type === "combo:get-navigation") {
        const tabId = await getComboLaunchSenderTab(sender, message.tabId);
        sendResponse({ ok: true, navigation: await readComboNavigation(tabId) });
        return;
      }
      if (message?.type === "combo:retry-product") {
        const tabId = await getComboLaunchSenderTab(sender, message.tabId);
        const navigation = await readComboNavigation(tabId);
        if (!isComboVitalicioUrl(navigation?.targetUrl)) throw new Error("Selecione novamente um produto no menu.");
        sendResponse(await prepareComboProductNavigation(tabId, navigation.targetUrl));
        return;
      }
      if (message?.type === "combo:get-versions") {
        const companion = await findComboVitalicioExtension();
        sendResponse({ ok: true, browserRead: chrome.runtime.getManifest().version,
          combo: companion?.version || "não encontrado", comboId: companion?.id || "" });
        return;
      }
      if (message?.type === "lock:rhawkSafety") {
        sendResponse(await rhawkSafetyStatus());
        return;
      }

      if (message?.type === "lock:getState") {
        sendResponse(await getPublicLockState());
        return;
      }

      if (message?.type === "lock:requestSiteAccess") {
        sendResponse(await requestSiteAccessPrompt());
        return;
      }

      if (message?.type === "lock:listRecipients") {
        sendResponse(await listRecipients());
        return;
      }

      if (message?.type === "lock:getExtensionConfig") {
        sendResponse(await getExtensionConfig());
        return;
      }

      if (message?.type === "lock:getRemoteSiteStyles") {
        sendResponse(await getRemoteSiteStyles({ forceRefresh: chrome.runtime.id === BROWSER_READ_ANY_SITE_RUNTIME_ID && message.forceRefresh === true }));
        return;
      }

      if (message?.type === "lock:refreshExtensionConfig") {
        await chrome.storage.local.remove(EXTENSION_CONFIG_CACHE_KEY);
        sendResponse(await getExtensionConfig());
        return;
      }

      if (message?.type === "lock:sendCode") {
        sendResponse(await sendAccessCode(message.contentKey, message.recipientKey));
        return;
      }

      if (message?.type === "lock:submitCode") {
        sendResponse(await verifyAccessCode(message.code, sender?.tab?.id));
        return;
      }

      if (message?.type === "lock:createPixCharge") {
        sendResponse(await createPixCharge(message.extensionId, message.recipientKey));
        return;
      }

      if (message?.type === "lock:checkPixStatus") {
        sendResponse(await checkPixStatus(message.transactionId));
        return;
      }

      if (message?.type === "lock:resendCode") {
        const result = await sendAccessCode("");
        sendResponse(result);
        return;
      }

      if (message?.type === "lock:openOptions") {
        await chrome.runtime.openOptionsPage();
        sendResponse({ ok: true });
        return;
      }

      if (message?.type === "lock:getRuntimeInfo") {
        sendResponse({ extensionId: chrome.runtime.id });
        return;
      }

      if (message?.type === "lock:getCoursesDvdStatus") {
        sendResponse(await getCoursesDvdStatus());
        return;
      }

      if (message?.type === "lock:openCoursesDvdPermission") {
        sendResponse(await openCoursesDvdPermissionPage(sender, message));
        return;
      }

      if (message?.type === "lock:reloadCoursesDvd") {
        sendResponse(await reloadCoursesDvdCompanion());
        return;
      }

      if (message?.type === "lock:getAutonextStatus") {
        sendResponse(await getAutonextStatus());
        return;
      }

      if (message?.type === "lock:openAutonextPermission") {
        sendResponse(await openAutonextPermissionPage(sender, message));
        return;
      }

      if (message?.type === "lock:reloadAutonext") {
        sendResponse(await reloadAutonextCompanion());
        return;
      }

      if (message?.type === "lock:reloadComboVitalicio") {
        sendResponse(await reloadComboVitalicioCompanion());
        return;
      }

      if (message?.type === "lock:reloadEduLed") {
        sendResponse(await reloadEduLedCompanion());
        return;
      }

      if (message?.type === "combo:getReadPermission") {
        sendResponse({
          ok: true,
          granted: await hasComboReadPermission(),
          siteAccessGranted: await hasRequiredSiteAccess()
        });
        return;
      }

      if (message?.type === "combo:grantReadPermission") {
        sendResponse(await grantComboReadPermission(sender));
        return;
      }

      sendResponse({ ok: false, error: "unsupported_message" });
    } catch (error) {
      sendResponse({
        ok: false,
        error: error instanceof Error ? error.message : "Erro inesperado no service worker."
      });
    }
  })();

  return true;
});

chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
  if (message?.type === COMBO_AUTH_FLOW_MESSAGE) {
    void (async () => {
      if (!(await isAuthorizedComboCompanionSender(sender))) {
        return { ok: false, error: "unauthorized_combo_companion" };
      }

      const state = await ensureCurrentLockState("combo_auth_flow");
      if (!isComboVitalicioState(state) || state?.unlocked !== true) {
        return { ok: false, error: "combo_not_active" };
      }

      const tabId = Number(message?.tabId);
      if (!Number.isInteger(tabId)) {
        return { ok: false, error: "tab_id_unavailable" };
      }

      const tab = await chrome.tabs.get(tabId).catch(() => null);
      if (!tab) {
        return { ok: false, error: "tab_not_found" };
      }

      const currentUrl = tab.pendingUrl || tab.url || "";
      if (message.active === true && !isComboVitalicioUrl(currentUrl) &&
          !isComboAuthEntryUrl(currentUrl) && !(isComboAuthUrl(currentUrl) && await isComboAuthTabAuthorized(tabId))) {
        return { ok: false, error: "combo_auth_origin_rejected" };
      }
      await setComboAuthTabAuthorized(tabId, message.active === true);
      return { ok: true, active: message.active === true, tabId };
    })().then(sendResponse).catch((error) => {
      sendResponse({
        ok: false,
        error: error instanceof Error ? error.message : "combo_auth_flow_failed"
      });
    });
    return true;
  }

  if (sender?.id !== PIXEL_EXTENSION_ID || message?.type !== PIXEL_GATE_QUERY_MESSAGE) {
    return false;
  }

  void getPublicLockState()
    .then((state) => sendResponse({
      ok: true,
      unlocked: state?.unlocked === true,
      sessionId: state?.unlocked === true ? String(state?.sessionId || "") : ""
    }))
    .catch((error) => sendResponse({
      ok: false,
      unlocked: false,
      error: error instanceof Error ? error.message : "browser_read_state_unavailable"
    }));

  return true;
});


async function bootstrapLock(reason) {
  const config = await getAuthConfig();
  const sessionId = await getBrowserSessionId();
  const nextState = {
    unlocked: false,
    createdAt: Date.now(),
    unlockedAt: null,
    restoredTabsAt: null,
    pendingHostAccessOrigin: "",
    pendingHostAccessTabId: null,
    pendingHostAccessUrl: "",
    pendingHostAccessRequestedAt: null,
    reason,
    sessionId,
    extensionId: chrome.runtime.id,
    recipientKey: "",
    contentKey: "",
    allowedContentUrl: "",
    allowedContentOrigin: "",
    allowedContentLabel: "",
    recipientEmail: "",
    maskedRecipientEmail: "",
    challengeToken: "",
    expiresAt: null,
    sendStatus: config.webhookUrl ? "idle" : "not_configured",
    lastError: "",
    lastSentAt: null,
    restorableTabs: []
  };

  await saveLockState(nextState);
  await notifyPixelGate(false, nextState);

  await updateBadge(nextState);
  await enforceLockedBrowser(nextState);
  return nextState;
}

async function getAuthConfig() {
  const data = await chrome.storage.local.get(AUTH_CONFIG_KEY);
  const config = data[AUTH_CONFIG_KEY] || {};
  return {
    webhookUrl: String(config.webhookUrl || DEFAULT_WEBHOOK_URL).trim(),
    webhookToken: String(config.webhookToken || DEFAULT_WEBHOOK_TOKEN).trim()
  };
}

async function getLockState() {
  const data = await chrome.storage.local.get(LOCK_STATE_KEY);
  return data[LOCK_STATE_KEY] || null;
}

async function saveLockState(lockState) {
  await chrome.storage.local.set({ [LOCK_STATE_KEY]: lockState });
}

async function getLastActiveTabSnapshot() {
  const data = await chrome.storage.local.get(LAST_ACTIVE_TAB_KEY);
  return data[LAST_ACTIVE_TAB_KEY] || null;
}

async function saveLastActiveTabSnapshot(snapshot) {
  await chrome.storage.local.set({ [LAST_ACTIVE_TAB_KEY]: snapshot });
}

async function handleSiteAccessPolicyChange() {
  const state = await ensureCurrentLockState("site_access_change");
  const siteAccessGranted = await hasRequiredSiteAccess();
  const config = await getAuthConfig();

  if (!state) {
    return;
  }

  if (!siteAccessGranted) {
    const relockedState = buildSiteAccessLockedState(state, config);
    await saveLockState(relockedState);
    await notifyPixelGate(false, relockedState);
    await updateBadge(relockedState);
    await enforceLockedBrowser(relockedState);
    return;
  }

  const nextState = clearPendingHostAccessState(state);

  if (nextState !== state) {
    await saveLockState(nextState);
  }

  if (nextState.unlocked) {
    const restoredState = await enforceScopedBrowser(nextState);

    if (restoredState !== nextState) {
      await saveLockState(restoredState);
    }
  } else {
    await enforceLockedBrowser(nextState);
  }

  await updateBadge(nextState);
}

async function hasRequiredSiteAccess() {
  if (!chrome.permissions?.contains) {
    return true;
  }

  try {
    return await chrome.permissions.contains({ origins: ["<all_urls>"] });
  } catch (_error) {
    return true;
  }
}

async function getPublicLockState() {
  const state = await ensureCurrentLockState("startup");
  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!state) {
    return {
      unlocked: TEMP_DISABLE_BROWSER_LOCK,
      configured: false,
      extensionId: chrome.runtime.id,
      siteAccessGranted,
      tempLockDisabled: TEMP_DISABLE_BROWSER_LOCK
    };
  }

  return toPublicLockState(state, { siteAccessGranted });
}

function toPublicLockState(state, options = {}) {
  const siteAccessGranted = options.siteAccessGranted !== false;
  return {
    unlocked: TEMP_DISABLE_BROWSER_LOCK || (Boolean(state.unlocked) && siteAccessGranted),
    configured: Boolean(state.sendStatus !== "not_configured"),
    recipientEmail: state.maskedRecipientEmail || maskEmail(state.recipientEmail),
    extensionId: state.extensionId,
    sessionId: String(state.sessionId || ""),
    contentKey: String(state.contentKey || ""),
    expiresAt: state.expiresAt || null,
    sendStatus: state.sendStatus,
    lastError: state.lastError || "",
    siteAccessGranted,
    pendingHostAccessUrl: state.pendingHostAccessUrl || "",
    tempLockDisabled: TEMP_DISABLE_BROWSER_LOCK
  };
}

function buildSiteAccessLockedState(state, config) {
  const clearedState = clearPendingHostAccessState(state || {});

  return {
    ...clearedState,
    unlocked: false,
    unlockedAt: null,
    challengeToken: "",
    expiresAt: null,
    recipientKey: "",
    contentKey: "",
    allowedContentUrl: "",
    allowedContentOrigin: "",
    allowedContentLabel: "",
    recipientEmail: "",
    maskedRecipientEmail: "",
    sendStatus: config?.webhookUrl ? "idle" : "not_configured",
    lastError: "",
    lastSentAt: null
  };
}

async function requestSiteAccessPrompt() {
  const state = await ensureCurrentLockState("site_access_request");
  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!state) {
    return {
      ok: false,
      error: "Nao foi possivel carregar o estado da extensao."
    };
  }

  if (siteAccessGranted) {
    return {
      ok: true,
      state: toPublicLockState(state, { siteAccessGranted: true }),
      message: "A permissao do site ja esta liberada."
    };
  }

  if (typeof chrome.permissions?.addHostAccessRequest !== "function") {
    return {
      ok: false,
      error: "Este navegador nao suporta o pedido nativo de permissao. Libere manualmente em chrome://extensions.",
      state: toPublicLockState(state, { siteAccessGranted: false })
    };
  }

  const targetUrl = await getSiteAccessTargetUrl(state);

  if (!targetUrl) {
    return {
      ok: false,
      error: "Nao encontrei um site para solicitar permissao agora.",
      state: toPublicLockState(state, { siteAccessGranted: false })
    };
  }

  const pendingState = {
    ...state,
    pendingHostAccessOrigin: getUrlOrigin(targetUrl),
    pendingHostAccessTabId: null,
    pendingHostAccessUrl: targetUrl,
    pendingHostAccessRequestedAt: Date.now()
  };

  await saveLockState(pendingState);

  try {
    const requestTab = await chrome.tabs.create({ url: targetUrl, active: true });
    const nextState = {
      ...pendingState,
      pendingHostAccessTabId: typeof requestTab?.id === "number" ? requestTab.id : null
    };

    await saveLockState(nextState);

    if (typeof requestTab?.id === "number") {
      const confirmedTab = await chrome.tabs.get(requestTab.id).catch(() => null);

      if (!confirmedTab?.id) {
        throw new Error("A aba do pedido foi fechada antes da solicitacao de permissao.");
      }

      await chrome.permissions.addHostAccessRequest({ tabId: requestTab.id });
    }

    return {
      ok: true,
      state: toPublicLockState(nextState, { siteAccessGranted: false }),
      message: 'O navegador exibiu o pedido de acesso. Clique em "Permitir" no menu de extensoes.'
    };
  } catch (error) {
    const clearedState = clearPendingHostAccessState(pendingState);
    await saveLockState(clearedState);

    return {
      ok: false,
      error: error instanceof Error ? error.message : "Nao foi possivel abrir o pedido de permissao.",
      state: toPublicLockState(clearedState, { siteAccessGranted: false })
    };
  }
}

async function hasComboReadPermission() {
  const data = await chrome.storage.local.get(COMBO_READ_PERMISSION_KEY);
  const permission = data[COMBO_READ_PERMISSION_KEY];

  return permission?.granted === true;
}

async function grantComboReadPermission(sender) {
  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!siteAccessGranted) {
    return {
      ok: false,
      error: getMissingSiteAccessMessage()
    };
  }

  await chrome.storage.local.set({
    [COMBO_READ_PERMISSION_KEY]: {
      granted: true,
      grantedAt: Date.now(),
      extensionId: chrome.runtime.id
    }
  });

  const tabId = sender?.tab?.id;

  if (typeof tabId === "number") {
    globalThis.setTimeout(() => {
      void chrome.tabs.remove(tabId).catch(() => undefined);
    }, 250);
  }

  return {
    ok: true,
    granted: true,
    closeScheduled: typeof tabId === "number"
  };
}

function getComboPermissionPageUrl() {
  return chrome.runtime.getURL(COMBO_PERMISSION_PAGE_PATH);
}

function getComboLinksPageUrl() {
  return chrome.runtime.getURL(COMBO_LINKS_PAGE_PATH);
}

function isComboPermissionPageUrl(url) {
  return normalizeUrl(url) === normalizeUrl(getComboPermissionPageUrl());
}

function isComboLinksPageUrl(url) {
  return normalizeUrl(url) === normalizeUrl(getComboLinksPageUrl());
}

function getComboLaunchPageUrl() {
  return chrome.runtime.getURL(COMBO_LAUNCH_PAGE_PATH);
}

function isComboLaunchPageUrl(url) {
  return normalizeUrl(url) === normalizeUrl(getComboLaunchPageUrl());
}

async function verifyAccessCode(code, senderTabId) {
  const state = await ensureCurrentLockState("startup");
  const config = await getAuthConfig();
  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!siteAccessGranted) {
    if (state) {
      await enforceLockedBrowser(state);
    }

    return {
      ok: false,
      error: getMissingSiteAccessMessage(),
      state: toPublicLockState(state || {}, { siteAccessGranted: false })
    };
  }

  if (isRhawkRequest(state?.contentKey)) return rhawkSafetyStatus();

  if (!state?.challengeToken) {
    return {
      ok: false,
      error: "Nenhum codigo foi gerado ainda."
    };
  }

  if (!config.webhookUrl) {
    return {
      ok: false,
      error: "Configure o webhook antes de validar o codigo."
    };
  }

  if (state.expiresAt && Date.now() > state.expiresAt) {
    return {
      ok: false,
      error: "O codigo expirou. Solicite um novo codigo."
    };
  }

  if (!isValidSelectedAccessState(state)) {
    return {
      ok: false,
      error: "Escolha novamente o conteudo e o destinatario antes de validar o codigo."
    };
  }

  if (isContentSelectorExtension() &&
      state.contentKey === DTC_EXPERIENCE_CONTENT_KEY) {
    const companionStatus = await getCoursesDvdStatus();

    if (!companionStatus.installed) {
      return {
        ok: false,
        error: "A extensao Cursos DVD nao foi encontrada neste navegador."
      };
    }

    if (!companionStatus.enabled) {
      return {
        ok: false,
        error: "A extensao Cursos DVD esta instalada, mas desativada."
      };
    }

    if (companionStatus.hasPermission !== true) {
      return {
        ok: false,
        action: "courses_dvd_permission",
        pageUrl: companionStatus.permissionPageUrl,
        error: "Ative a leitura da extensao Cursos DVD antes de validar o codigo."
      };
    }
  }

  if (isContentSelectorExtension() &&
      state.contentKey === AUTONEXT_CONTENT_KEY) {
    const companionStatus = await getAutonextStatus();

    if (!companionStatus.installed) {
      return {
        ok: false,
        error: "A extensao AutoNext Clean nao foi encontrada neste navegador."
      };
    }

    if (!companionStatus.enabled) {
      return {
        ok: false,
        error: "A extensao AutoNext Clean esta instalada, mas desativada."
      };
    }
  }

  try {
    const verifyUrl = buildSiblingApiUrl(config.webhookUrl, "verify-code");
    const response = await postJson(verifyUrl, {
      contentKey: state.contentKey || "",
      challengeToken: state.challengeToken,
      code: String(code || "").trim(),
      extensionId: state.extensionId
    }, config.webhookToken);

    if (!response.ok) {
      return {
        ok: false,
        error: mapServerError(response.error)
      };
    }

    if (isContentSelectorExtension() &&
        state.contentKey === AUTONEXT_CONTENT_KEY) {
      const companionStatus = await getAutonextStatus();

      if (companionStatus.hasPermission !== true) {
        const permissionState = {
          ...state,
          unlocked: false,
          unlockedAt: null,
          restoredTabsAt: null,
          sendStatus: "used",
          lastError: "",
          reason: "autonext_read_permission"
        };

        await clearScopedNetworkRules();
        await saveLockState(permissionState);
        await notifyPixelGate(false, permissionState);
        await updateBadge(permissionState);
        await suspendConflictingExtensionsForAutonextSession();

        return {
          ok: true,
          action: "autonext_permission",
          pageUrl: companionStatus.permissionPageUrl || `${AUTONEXT_BLOCKED_URL}?permissionGate=1`,
          state: toPublicLockState(permissionState)
        };
      }
    }

    if (isComboVitalicioState(state) && !(await hasComboReadPermission())) {
      const permissionState = {
        ...buildSiteAccessLockedState(state, config),
        reason: "combo_read_permission"
      };

      await clearScopedNetworkRules();
      await saveLockState(permissionState);
      await syncComboVitalicioContentAccess(null, "", false, false).catch(() => {});
      await notifyPixelGate(false, permissionState);
      await updateBadge(permissionState);

      return {
        ok: true,
        action: "combo_read_permission",
        pageUrl: getComboPermissionPageUrl(),
        state: toPublicLockState(permissionState)
      };
    }

    const updatedState = {
      ...state,
      unlocked: true,
      unlockedAt: Date.now(),
      restoredTabsAt: null,
      sendStatus: "used",
      lastError: ""
    };

    await saveLockState(updatedState);
    await updateBadge(updatedState);

    if (isComboVitalicioState(updatedState)) {
      let comboState;

      try {
        await configureScopedNetworkRules(updatedState);
        comboState = {
          ...updatedState,
          restorableTabs: [],
          restoredTabsAt: Date.now()
        };
      } catch (_error) {
        const relockedState = buildSiteAccessLockedState(updatedState, config);
        await saveLockState(relockedState);
        await syncComboVitalicioContentAccess(null, "", false, false).catch(() => {});
        await notifyPixelGate(false, relockedState);
        await updateBadge(relockedState);
        await enforceLockedBrowser(relockedState);
        return {
          ok: false,
          error: "Nao foi possivel aplicar as regras de acesso do Combo vitalicio."
        };
      }

      try {
        await syncComboVitalicioContentAccess({
          key: comboState.contentKey,
          label: comboState.allowedContentLabel || COMBO_VITALICIO_LABEL,
          url: comboState.allowedContentUrl || COMBO_VITALICIO_BASE_URL
        }, comboState.recipientKey, true, true);
      } catch (error) {
        const relockedState = buildSiteAccessLockedState(comboState, config);
        await saveLockState(relockedState);
        await syncComboVitalicioContentAccess(null, "", false, false).catch(() => {});
        await notifyPixelGate(false, relockedState);
        await updateBadge(relockedState);
        await enforceLockedBrowser(relockedState);
        return {
          ok: false,
          error: error instanceof Error ? error.message : "Nao foi possivel ativar o Combo vitalicio."
        };
      }

      await saveLockState(comboState);
      await notifyPixelGate(true, comboState);

      return {
        ok: true,
        action: "combo_links",
        pageUrl: getComboLinksPageUrl(),
        state: toPublicLockState(comboState)
      };
    }

    if (String(updatedState?.contentKey || "").trim() === EDU_LED_CONTENT_KEY) {
      try {
        await syncEduLedContentAccess({
          key: updatedState.contentKey,
          label: updatedState.allowedContentLabel || EDU_LED_LABEL,
          url: updatedState.allowedContentUrl || EDU_LED_MAIN_URL
        }, updatedState.recipientKey, true, true);
      } catch (error) {
        const relockedState = buildSiteAccessLockedState(updatedState, config);
        await saveLockState(relockedState);
        await syncEduLedContentAccess(null, "", false, false).catch(() => {});
        await notifyPixelGate(false, relockedState);
        await updateBadge(relockedState);
        await enforceLockedBrowser(relockedState);
        return {
          ok: false,
          error: error instanceof Error ? error.message : "Nao foi possivel ativar o EDU-LED Growth."
        };
      }
    }

    const restoredState = await enforceScopedBrowser(updatedState);
    await saveLockState(restoredState);
    await notifyPixelGate(restoredState?.unlocked === true, restoredState);

    // direct_dtc_experience_after_unlock:
    // quando o Browser Read nic... libera DTC Experience e o companion já tem
    // permissão de leitura, a própria aba bloqueada segue direto para o Aion.
    if (isContentSelectorExtension() &&
        restoredState?.unlocked === true &&
        restoredState?.contentKey === DTC_EXPERIENCE_CONTENT_KEY &&
        typeof senderTabId === "number") {
      await chrome.tabs.update(senderTabId, {
        url: CONTENT_URL_FALLBACKS[DTC_EXPERIENCE_CONTENT_KEY]
      }).catch(() => undefined);
    }

    // direct_autonext_after_unlock:
    // depois que a leitura do AutoNext já está ativa e o código foi validado,
    // a aba bloqueada segue direto para a comunidade.
    if (isContentSelectorExtension() &&
        restoredState?.unlocked === true &&
        restoredState?.contentKey === AUTONEXT_CONTENT_KEY &&
        typeof senderTabId === "number") {
      await chrome.tabs.update(senderTabId, {
        url: CONTENT_URL_FALLBACKS[AUTONEXT_CONTENT_KEY]
      }).catch(() => undefined);
    }

    // direct_edu_led_after_unlock:
    // O Hotmart compartilha a sessao/cookies dentro do mesmo perfil.
    // Se o Combo ja autenticou o perfil, o EDU-LED entra sem novo login.
    // Se a sessao expirou, o companion permite SSO e usa o helper de login existente.
    if (isContentSelectorExtension() &&
        restoredState?.unlocked === true &&
        restoredState?.contentKey === EDU_LED_CONTENT_KEY &&
        typeof senderTabId === "number") {
      await chrome.tabs.update(senderTabId, {
        url: EDU_LED_MAIN_URL
      }).catch(() => undefined);
    }

    // Rota100K integrada: acesso ao club Kiwify após a validação, sem
    // depender de uma segunda extensão Clean.
    if (isContentSelectorExtension() &&
        restoredState?.unlocked === true &&
        restoredState?.contentKey === ROTA100K_CONTENT_KEY &&
        typeof senderTabId === "number") {
      await chrome.tabs.update(senderTabId, {
        url: ROTA100K_HUB_URL
      }).catch(() => undefined);
    }

    // Pixel AI Hub: após validar o código, abre somente Hotmart + Checklist.
    // app.pixeleducacao.com.br continua permitido, mas nunca é aberto automaticamente.
    if (isContentSelectorExtension() &&
        restoredState?.unlocked === true &&
        restoredState?.contentKey === PIXEL_AI_HUB_CONTENT_KEY) {
      await openPixelAiHubPages(senderTabId);
    }

    return {
      ok: true,
      state: toPublicLockState(restoredState)
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Nao foi possivel validar o codigo."
    };
  }
}

async function sendAccessCode(contentKey, recipientKey = "") {
  if (isRhawkRequest(contentKey)) return rhawkSafetyStatus();
  const config = await getAuthConfig();
  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!siteAccessGranted) {
    const state = await ensureCurrentLockState("manual_request");

    if (state) {
      await enforceLockedBrowser(state);
    }

    return {
      ok: false,
      error: getMissingSiteAccessMessage(),
      state: toPublicLockState(state || {}, { siteAccessGranted: false })
    };
  }

  if (!config.webhookUrl) {
    return {
      ok: false,
      error: "Configure o webhook antes de solicitar o codigo."
    };
  }

  let selectedAccess;

  try {
    selectedAccess = await resolveSelectedContentAccess(contentKey, recipientKey);

    if (selectedAccess?.key === PIXEL_AI_HUB_CONTENT_KEY) {
      // O Pixel não depende de nenhum companion para gerar/enviar o código.
      // Limpeza de isolamento e estado do AutoNext são best-effort e jamais
      // podem impedir a chamada ao backend de e-mail.
      void syncCompanionIsolationForSelection(selectedAccess).catch(() => {});
      void syncAutonextCompanionEnabledForSelection(selectedAccess).catch(() => {});
    } else {
      await syncCompanionIsolationForSelection(selectedAccess);
      await syncAutonextCompanionEnabledForSelection(selectedAccess);
      await syncSelectedCompanionContentAccess(selectedAccess, recipientKey);
    }
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Nao foi possivel preparar o acesso exclusivo ao conteudo."
    };
  }

  const baseState = await ensureCurrentLockState("manual_request");
  const nextState = {
    ...baseState,
    unlocked: false,
    unlockedAt: null,
    reason: "manual_request",
    recipientKey: String(recipientKey || ""),
    contentKey: String(contentKey || ""),
    allowedContentUrl: selectedAccess.url,
    allowedContentOrigin: selectedAccess.origin,
    allowedContentLabel: selectedAccess.label,
    sendStatus: "pending",
    lastError: ""
  };

  await saveLockState(nextState);
  await notifyPixelGate(false, nextState);
  await updateBadge(nextState);

  const updatedState = await requestAccessCode(nextState, config);

  return {
    ok: updatedState.sendStatus === "sent",
    state: toPublicLockState(updatedState),
    error: updatedState.sendStatus === "failed" ? (updatedState.lastError || "send_failed") : ""
  };
}

async function createPixCharge(extensionId, recipientKey) {
  const config = await getAuthConfig();

  if (!config.webhookUrl) {
    return {
      ok: false,
      error: "Configure o webhook antes de gerar a cobranca PIX."
    };
  }

  try {
    const pixChargeUrl = buildSiblingApiUrl(config.webhookUrl, "pix-charge");
    const response = await postJson(pixChargeUrl, {
      extensionId: String(extensionId || chrome.runtime.id || ""),
      recipientKey: String(recipientKey || "")
    }, config.webhookToken);

    if (!response.ok) {
      return {
        ok: false,
        error: mapServerError(response.error)
      };
    }

    if (!response.transactionId || !response.qrCode || !response.qrCodeBase64) {
      return {
        ok: false,
        error: "Resposta invalida ao gerar cobranca PIX."
      };
    }

    return {
      ok: true,
      transactionId: String(response.transactionId),
      qrCode: String(response.qrCode),
      qrCodeBase64: normalizePixImageSource(response.qrCodeBase64)
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Nao foi possivel gerar a cobranca PIX."
    };
  }
}

async function resolveSelectedContentAccess(contentKey, recipientKey) {
  const normalizedContentKey = String(contentKey || "").trim();
  const normalizedRecipientKey = String(recipientKey || "").trim();
  const configResult = await getExtensionConfig();

  if (!configResult?.ok) {
    throw new Error(configResult?.error || "Nao foi possivel carregar os conteudos autorizados.");
  }

  const contents = Array.isArray(configResult.config?.accessContents)
    ? configResult.config.accessContents
    : [];
  const content = contents.find((item) => item.key === normalizedContentKey);
  const recipientAllowed = Array.isArray(content?.recipients)
    && content.recipients.some((item) => item.key === normalizedRecipientKey);

  if (!content?.available || !recipientAllowed) {
    throw new Error("Este destinatario nao esta autorizado para o conteudo escolhido.");
  }

  let parsedUrl;

  try {
    const configuredUrl = String(content.url || "").trim() || CONTENT_URL_FALLBACKS[normalizedContentKey] || "";
    parsedUrl = new URL(configuredUrl);
  } catch (_error) {
    throw new Error("O dominio deste conteudo nao foi configurado corretamente.");
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error("O dominio deste conteudo nao e valido para navegacao.");
  }

  return {
    key: normalizedContentKey,
    label: String(content.label || normalizedContentKey),
    url: parsedUrl.href,
    origin: parsedUrl.origin
  };
}

function sendExternalExtensionMessage(extensionId, message, timeoutMs = EXTERNAL_EXTENSION_MESSAGE_TIMEOUT_MS) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(value || null);
    };
    const timer = setTimeout(() => finish(null), Math.max(250, Number(timeoutMs) || EXTERNAL_EXTENSION_MESSAGE_TIMEOUT_MS));

    try {
      chrome.runtime.sendMessage(extensionId, message, (response) => {
        void chrome.runtime.lastError;
        finish(response || null);
      });
    } catch (_error) {
      finish(null);
    }
  });
}

async function syncSelectedCompanionContentAccess(selectedAccess, recipientKey) {
  if (selectedAccess?.key === COMBO_VITALICIO_CONTENT_KEY) {
    await syncEduLedContentAccess(null, "", false, false).catch(() => {});
    return syncComboVitalicioContentAccess(selectedAccess, recipientKey, false, true);
  }

  if (selectedAccess?.key === EDU_LED_CONTENT_KEY) {
    await syncComboVitalicioContentAccess(null, "", false, false).catch(() => {});

    const comboInfo = await findInstalledComboVitalicioExtension();
    if (comboInfo?.enabled === true && chrome.management?.setEnabled) {
      await chrome.management.setEnabled(comboInfo.id, false).catch(() => {});
      await new Promise((resolve) => setTimeout(resolve, 250));
    }

    return syncEduLedContentAccess(selectedAccess, recipientKey, false, true);
  }

  await syncComboVitalicioContentAccess(null, "", false, false).catch(() => {});
  await syncEduLedContentAccess(null, "", false, false).catch(() => {});

  const shouldUseClaudeClean =
    chrome.runtime.id === CLAUDE_BROWSER_READ_EXTENSION_ID
    && selectedAccess?.key === CLAUDE_CODE_CONTENT_KEY;

  if (shouldUseClaudeClean) {
    return syncClaudeCleanContentAccess(selectedAccess, recipientKey);
  }

  if (selectedAccess?.key === DTC_EXPERIENCE_CONTENT_KEY) {
    return syncCoursesDvdContentAccess(selectedAccess, recipientKey);
  }

  if (selectedAccess?.key === AUTONEXT_CONTENT_KEY) {
    return syncAutonextContentAccess(selectedAccess, recipientKey);
  }

  return;
}

function normalizeExtensionDisplayName(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

async function findInstalledComboVitalicioExtension() {
  if (!chrome.management?.getAll) return null;
  const extensions = await chrome.management.getAll();
  const allowedNames = COMBO_VITALICIO_EXTENSION_NAMES.map(normalizeExtensionDisplayName);
  const candidates = extensions.filter((item) => {
    if (item?.type !== "extension") return false;
    return allowedNames.includes(normalizeExtensionDisplayName(item.name));
  });
  const storedId = await getStoredComboIsolationExtensionId();
  return candidates.find((item) => item.id === storedId) || candidates.find((item) => item.enabled) || candidates[0] || null;
}

async function findComboVitalicioExtension() {
  const extension = await findInstalledComboVitalicioExtension();
  return extension?.enabled === true ? extension : null;
}

async function syncComboVitalicioContentAccess(selectedAccess, recipientKey, approved, required) {
  const extensionInfo = await findComboVitalicioExtension();

  if (!extensionInfo?.id) {
    if (required) {
      throw new Error("A extensao Combo vitalicio nao foi encontrada ou esta desativada.");
    }
    return false;
  }

  const payload = {
    approved: approved === true,
    contentKey: selectedAccess?.key || COMBO_VITALICIO_CONTENT_KEY,
    contentLabel: selectedAccess?.label || COMBO_VITALICIO_LABEL,
    contentUrl: selectedAccess?.url || COMBO_VITALICIO_BASE_URL,
    recipientKey: String(recipientKey || "").trim(),
    browserReadExtensionId: chrome.runtime.id
  };

  try {
    const response = await sendExternalExtensionMessage(extensionInfo.id, {
      type: COMBO_VITALICIO_ACCESS_MESSAGE,
      payload
    });

    if (response?.ok === true) return true;
    if (required) throw new Error(response?.error || "combo_vitalicio_sync_failed");
  } catch (_error) {
    if (required) {
      throw new Error("Atualize e mantenha ativa a extensao Combo vitalicio para liberar este conteudo.");
    }
  }

  return false;
}

function isEduLedExtensionItem(item) {
  if (!item || item.type !== "extension") return false;

  const name = normalizeExtensionDisplayName(item.name);
  const allowedNames = EDU_LED_EXTENSION_NAMES.map(normalizeExtensionDisplayName);

  if (allowedNames.includes(name)) return true;

  return name.startsWith("(ban) hotmart full stack marketing")
    || name.startsWith("(ban) edu-led growth")
    || name.startsWith("edu-led growth");
}

async function getExactEduLedIdOccupant() {
  if (!chrome.management?.get) return null;
  try {
    const exact = await chrome.management.get(EDU_LED_EXTENSION_ID);
    return exact?.type === "extension" ? exact : null;
  } catch (_error) {
    return null;
  }
}

function formatEduLedIdentityMismatch(extensionInfo) {
  const name = String(extensionInfo?.name || "extensão desconhecida").trim();
  const version = String(extensionInfo?.version || "sem versão").trim();
  return "O ID do EDU-LED (" + EDU_LED_EXTENSION_ID + ") está carregando \"" +
    name + "\" versão " + version +
    ", e não o pacote EDU-LED Growth. Atualize essa mesma entrada com o ZIP correto do EDU-LED 1.4.1.";
}

async function findInstalledEduLedExtension() {
  if (!chrome.management?.getAll) return null;

  const exact = await getExactEduLedIdOccupant();
  const extensions = await chrome.management.getAll();
  const matches = extensions.filter(isEduLedExtensionItem);

  const compatibleMatches = matches
    .filter((item) => compareVersionParts(item?.version, EDU_LED_MIN_VERSION) >= 0)
    .sort((left, right) => compareVersionParts(right?.version, left?.version));

  if (
    exact &&
    isEduLedExtensionItem(exact) &&
    compareVersionParts(exact.version, EDU_LED_MIN_VERSION) >= 0
  ) {
    return exact;
  }

  const enabledCompatible = compatibleMatches.find((item) => item.enabled === true);
  if (enabledCompatible) {
    return enabledCompatible;
  }

  if (compatibleMatches.length > 0) {
    return compatibleMatches[0];
  }

  if (exact && isEduLedExtensionItem(exact)) {
    return exact;
  }

  return matches.find((item) => item.enabled === true) || matches[0] || null;
}

function compareVersionParts(left, right) {
  const a = String(left || "").split(".").map((part) => Number.parseInt(part, 10) || 0);
  const b = String(right || "").split(".").map((part) => Number.parseInt(part, 10) || 0);
  const length = Math.max(a.length, b.length);

  for (let index = 0; index < length; index += 1) {
    const av = a[index] || 0;
    const bv = b[index] || 0;
    if (av > bv) return 1;
    if (av < bv) return -1;
  }

  return 0;
}

async function ensureEduLedCompanionCompatible(extensionInfo) {
  if (!extensionInfo?.id) {
    throw new Error("A extensao EDU-LED Growth nao foi encontrada neste navegador.");
  }

  const version = String(extensionInfo.version || "").trim();
  if (compareVersionParts(version, EDU_LED_MIN_VERSION) >= 0) {
    return extensionInfo;
  }

  if (extensionInfo.enabled === true && chrome.management?.setEnabled) {
    await chrome.management.setEnabled(extensionInfo.id, false).catch(() => {});
  }

  throw new Error(
    "O navegador ainda esta carregando EDU-LED Growth "
      + (version || "antiga")
      + ". O projeto atualizado exige "
      + EDU_LED_MIN_VERSION
      + " ou superior. Recarregue a mesma extensao a partir da pasta edu-led-clean-extension; nao instale uma copia antiga em outro caminho."
  );
}

async function syncEduLedContentAccess(selectedAccess, recipientKey, approved, required) {
  let extensionInfo = await findInstalledEduLedExtension();

  if (!extensionInfo?.id) {
    if (required) {
      const exactOccupant = await getExactEduLedIdOccupant();
      if (exactOccupant && !isEduLedExtensionItem(exactOccupant)) {
        throw new Error(formatEduLedIdentityMismatch(exactOccupant));
      }
      throw new Error("A extensao EDU-LED Growth nao foi encontrada neste navegador.");
    }
    return false;
  }

  if (required) {
    extensionInfo = await ensureEduLedCompanionCompatible(extensionInfo);
  }

  if (extensionInfo.enabled !== true && required && chrome.management?.setEnabled) {
    await chrome.management.setEnabled(extensionInfo.id, true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    extensionInfo = await findInstalledEduLedExtension();
  }

  if (extensionInfo?.enabled !== true) {
    if (required) {
      throw new Error("A extensao EDU-LED Growth esta instalada, mas desativada.");
    }
    return false;
  }

  const payload = {
    approved: approved === true,
    contentKey: selectedAccess?.key || EDU_LED_CONTENT_KEY,
    contentLabel: selectedAccess?.label || EDU_LED_LABEL,
    contentUrl: selectedAccess?.url || EDU_LED_MAIN_URL,
    recipientKey: String(recipientKey || "").trim(),
    browserReadExtensionId: chrome.runtime.id
  };

  const response = await sendExternalExtensionMessage(extensionInfo.id, {
    type: EDU_LED_ACCESS_MESSAGE,
    payload
  });

  if (response?.ok === true) {
    await chrome.storage.local.set({
      eduLedCompanionStatus: {
        extensionId: extensionInfo.id,
        version: String(extensionInfo.version || ""),
        protocol: "browser-read",
        approved: approved === true,
        checkedAt: Date.now()
      }
    });
    return true;
  }

  if (required) {
    throw new Error(response?.error || "Nao foi possivel sincronizar a extensao EDU-LED Growth.");
  }

  return false;
}

async function syncClaudeCleanContentAccess(selectedAccess, recipientKey) {
  let extensionInfo = null;

  try {
    if (!chrome.management?.get) {
      throw new Error("management_api_unavailable");
    }

    extensionInfo = await chrome.management.get(CLAUDE_CLEAN_EXTENSION_ID);
  } catch (_error) {
    throw new Error(
      "A extensao Privacy Shield Admin nao foi encontrada neste navegador."
    );
  }

  if (!extensionInfo?.enabled) {
    throw new Error(
      "A extensao Privacy Shield Admin esta instalada, mas desativada."
    );
  }

  const payload = {
    contentKey: selectedAccess.key,
    contentLabel: selectedAccess.label,
    contentUrl: selectedAccess.url,
    recipientKey: String(recipientKey || "").trim(),
    browserReadExtensionId: chrome.runtime.id
  };

  // A presença + estado habilitado da extensão é a fonte de verdade.
  // O canal externo é uma sincronização complementar: um service worker
  // adormecido ou reiniciando não deve bloquear o envio do código.
  try {
    const response = await chrome.runtime.sendMessage(CLAUDE_CLEAN_EXTENSION_ID, {
      type: CLAUDE_CLEAN_ACCESS_MESSAGE,
      payload
    });

    if (response?.ok === true) {
      return;
    }
  } catch (_error) {
    // Não bloquear: a extensão foi confirmada como instalada e habilitada.
  }

  await chrome.storage.local.set({
    claudeCleanCompanionStatus: {
      extensionId: CLAUDE_CLEAN_EXTENSION_ID,
      installed: true,
      enabled: true,
      syncPending: true,
      payload,
      checkedAt: Date.now()
    }
  });
}

function isAutonextConflictingGuardExtension(item) {
  if (!item || item.type !== "extension" || item.enabled !== true) {
    return false;
  }

  if (item.id === chrome.runtime.id || item.id === AUTONEXT_EXTENSION_ID) {
    return false;
  }

  const name = String(item.name || "").trim();

  return /^\(BAN\)/i.test(name)
    || /privacy\s+shield\s+admin/i.test(name)
    || /^combo\s+vitali[íi]cio\b/i.test(name);
}

async function getAutonextIsolationActive() {
  const stored = await chrome.storage.local.get(AUTONEXT_ISOLATION_ACTIVE_KEY);
  return stored[AUTONEXT_ISOLATION_ACTIVE_KEY] === true;
}

async function suspendConflictingExtensionsForAutonextSession() {
  if (!chrome.management?.getAll || !chrome.management?.setEnabled) {
    return [];
  }

  const stored = await chrome.storage.local.get(AUTONEXT_SUSPENDED_EXTENSIONS_KEY);
  const previouslyDisabled = Array.isArray(stored[AUTONEXT_SUSPENDED_EXTENSIONS_KEY])
    ? stored[AUTONEXT_SUSPENDED_EXTENSIONS_KEY].filter((id) => typeof id === "string" && id)
    : [];

  const allItems = await chrome.management.getAll().catch(() => []);
  const candidates = Array.isArray(allItems)
    ? allItems.filter(isAutonextConflictingGuardExtension)
    : [];

  const disabledIds = new Set(previouslyDisabled);

  for (const item of candidates) {
    try {
      await chrome.management.setEnabled(item.id, false);
      disabledIds.add(item.id);
    } catch (_error) {
      // Uma extensão não desativável não deve impedir o restante do fluxo.
    }
  }

  const ids = [...disabledIds];
  await chrome.storage.local.set({
    [AUTONEXT_ISOLATION_ACTIVE_KEY]: true,
    [AUTONEXT_SUSPENDED_EXTENSIONS_KEY]: ids
  });

  return ids;
}

async function restoreAutonextSuspendedExtensions() {
  if (!chrome.management?.setEnabled) {
    return [];
  }

  const stored = await chrome.storage.local.get(AUTONEXT_SUSPENDED_EXTENSIONS_KEY);
  const ids = Array.isArray(stored[AUTONEXT_SUSPENDED_EXTENSIONS_KEY])
    ? stored[AUTONEXT_SUSPENDED_EXTENSIONS_KEY]
    : [];

  const restored = [];

  for (const id of ids) {
    if (id === chrome.runtime.id || id === AUTONEXT_EXTENSION_ID) continue;
    try {
      await chrome.management.setEnabled(id, true);
      restored.push(id);
    } catch (_error) {
      // Tenta os demais.
    }
  }

  await chrome.storage.local.remove([
    AUTONEXT_SUSPENDED_EXTENSIONS_KEY,
    AUTONEXT_ISOLATION_ACTIVE_KEY
  ]);
  return restored;
}

async function reconcileAutonextIsolationState() {
  if (await getAutonextIsolationActive()) {
    await suspendConflictingExtensionsForAutonextSession();
    return;
  }

  const stored = await chrome.storage.local.get(AUTONEXT_SUSPENDED_EXTENSIONS_KEY);
  const ids = Array.isArray(stored[AUTONEXT_SUSPENDED_EXTENSIONS_KEY])
    ? stored[AUTONEXT_SUSPENDED_EXTENSIONS_KEY]
    : [];

  if (ids.length > 0) {
    await restoreAutonextSuspendedExtensions();
  }
}

async function syncAutonextIsolationForSelection(selectedAccess) {
  if (selectedAccess?.key === AUTONEXT_CONTENT_KEY) {
    return suspendConflictingExtensionsForAutonextSession();
  }

  if (await getAutonextIsolationActive()) {
    return restoreAutonextSuspendedExtensions();
  }

  return [];
}


function isComboConflictingGuardExtension(item, comboExtensionId) {
  if (!item || item.type !== "extension" || item.enabled !== true) {
    return false;
  }

  if (item.id === chrome.runtime.id || item.id === comboExtensionId) {
    return false;
  }

  const name = String(item.name || "").trim();

  return item.id === AUTONEXT_EXTENSION_ID
    || /^\(BAN\)/i.test(name)
    || /privacy\s+shield\s+admin/i.test(name)
    || /\bclean\b/i.test(name)
    || /^combo\s+vitali[íi]cio\b/i.test(name);
}

async function getComboIsolationActive() {
  const stored = await chrome.storage.local.get(COMBO_ISOLATION_ACTIVE_KEY);
  return stored[COMBO_ISOLATION_ACTIVE_KEY] === true;
}

async function getStoredComboIsolationExtensionId() {
  const stored = await chrome.storage.local.get(COMBO_ISOLATION_EXTENSION_ID_KEY);
  return String(stored[COMBO_ISOLATION_EXTENSION_ID_KEY] || "").trim();
}

async function suspendConflictingExtensionsForComboSession() {
  if (!chrome.management?.getAll || !chrome.management?.setEnabled) {
    return [];
  }

  let comboExtension = await findComboVitalicioExtension();
  let comboExtensionId = comboExtension?.id || await getStoredComboIsolationExtensionId();

  if (!comboExtensionId) {
    throw new Error("A extensao Combo vitalicio nao foi encontrada ou esta desativada.");
  }

  if (!comboExtension?.id && chrome.management?.get) {
    try {
      comboExtension = await chrome.management.get(comboExtensionId);
    } catch (_error) {
      comboExtension = null;
    }
  }

  if (!comboExtension?.enabled) {
    try {
      await chrome.management.setEnabled(comboExtensionId, true);
      await new Promise((resolve) => setTimeout(resolve, 250));
    } catch (_error) {
      throw new Error("A extensao Combo vitalicio esta instalada, mas nao pode ser ativada.");
    }
  }

  const stored = await chrome.storage.local.get(COMBO_SUSPENDED_EXTENSIONS_KEY);
  const previouslyDisabled = Array.isArray(stored[COMBO_SUSPENDED_EXTENSIONS_KEY])
    ? stored[COMBO_SUSPENDED_EXTENSIONS_KEY].filter((id) => typeof id === "string" && id)
    : [];

  const allItems = await chrome.management.getAll().catch(() => []);
  const candidates = Array.isArray(allItems)
    ? allItems.filter((item) => isComboConflictingGuardExtension(item, comboExtensionId))
    : [];

  const disabledIds = new Set(previouslyDisabled);

  for (const item of candidates) {
    try {
      await chrome.management.setEnabled(item.id, false);
      disabledIds.add(item.id);
    } catch (_error) {
      // Uma extensão não desativável não deve impedir o Combo vitalício.
    }
  }

  const ids = [...disabledIds];
  await chrome.storage.local.set({
    [COMBO_ISOLATION_ACTIVE_KEY]: true,
    [COMBO_ISOLATION_EXTENSION_ID_KEY]: comboExtensionId,
    [COMBO_SUSPENDED_EXTENSIONS_KEY]: ids
  });

  return ids;
}

async function restoreComboSuspendedExtensions() {
  if (!chrome.management?.setEnabled) {
    return [];
  }

  const stored = await chrome.storage.local.get([
    COMBO_SUSPENDED_EXTENSIONS_KEY,
    COMBO_ISOLATION_EXTENSION_ID_KEY
  ]);
  const ids = Array.isArray(stored[COMBO_SUSPENDED_EXTENSIONS_KEY])
    ? stored[COMBO_SUSPENDED_EXTENSIONS_KEY]
    : [];
  const comboExtensionId = String(stored[COMBO_ISOLATION_EXTENSION_ID_KEY] || "").trim();
  const restored = [];

  for (const id of ids) {
    if (id === chrome.runtime.id || id === comboExtensionId) continue;
    try {
      await chrome.management.setEnabled(id, true);
      restored.push(id);
    } catch (_error) {
      // Tenta os demais.
    }
  }

  await chrome.storage.local.remove([
    COMBO_SUSPENDED_EXTENSIONS_KEY,
    COMBO_ISOLATION_ACTIVE_KEY,
    COMBO_ISOLATION_EXTENSION_ID_KEY
  ]);

  return restored;
}

async function reconcileComboIsolationState() {
  if (await getComboIsolationActive()) {
    await suspendConflictingExtensionsForComboSession();
    return;
  }

  const stored = await chrome.storage.local.get(COMBO_SUSPENDED_EXTENSIONS_KEY);
  const ids = Array.isArray(stored[COMBO_SUSPENDED_EXTENSIONS_KEY])
    ? stored[COMBO_SUSPENDED_EXTENSIONS_KEY]
    : [];

  if (ids.length > 0) {
    await restoreComboSuspendedExtensions();
  }
}

function isEduLedConflictingGuardExtension(item, eduExtensionId) {
  if (!item || item.type !== "extension" || item.enabled !== true) {
    return false;
  }

  if (item.id === chrome.runtime.id || item.id === eduExtensionId) {
    return false;
  }

  const name = String(item.name || "").trim();

  return item.id === AUTONEXT_EXTENSION_ID
    || /^\(BAN\)/i.test(name)
    || /privacy\s+shield\s+admin/i.test(name)
    || /\bclean\b/i.test(name)
    || /^combo\s+vitali[íi]cio\b/i.test(name);
}

async function getEduLedIsolationActive() {
  const stored = await chrome.storage.local.get(EDU_LED_ISOLATION_ACTIVE_KEY);
  return stored[EDU_LED_ISOLATION_ACTIVE_KEY] === true;
}

async function suspendConflictingExtensionsForEduLedSession() {
  if (!chrome.management?.getAll || !chrome.management?.setEnabled) {
    return [];
  }

  let eduExtension = await findInstalledEduLedExtension();
  if (!eduExtension?.id) {
    throw new Error("A extensao EDU-LED Growth nao foi encontrada neste navegador.");
  }

  eduExtension = await ensureEduLedCompanionCompatible(eduExtension);

  if (eduExtension.enabled !== true) {
    await chrome.management.setEnabled(eduExtension.id, true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    eduExtension = await findInstalledEduLedExtension();
  }

  if (!eduExtension?.id || eduExtension.enabled !== true) {
    throw new Error("A extensao EDU-LED Growth nao pode ser ativada.");
  }

  const stored = await chrome.storage.local.get(EDU_LED_SUSPENDED_EXTENSIONS_KEY);
  const previous = Array.isArray(stored[EDU_LED_SUSPENDED_EXTENSIONS_KEY])
    ? stored[EDU_LED_SUSPENDED_EXTENSIONS_KEY].filter((id) => typeof id === "string" && id)
    : [];

  const allItems = await chrome.management.getAll().catch(() => []);
  const candidates = Array.isArray(allItems)
    ? allItems.filter((item) => isEduLedConflictingGuardExtension(item, eduExtension.id))
    : [];

  const disabledIds = new Set(previous);

  for (const item of candidates) {
    try {
      await chrome.management.setEnabled(item.id, false);
      disabledIds.add(item.id);
    } catch (_error) {
      // Continua com as demais extensoes.
    }
  }

  const ids = [...disabledIds];
  await chrome.storage.local.set({
    [EDU_LED_ISOLATION_ACTIVE_KEY]: true,
    [EDU_LED_ISOLATION_EXTENSION_ID_KEY]: eduExtension.id,
    [EDU_LED_SUSPENDED_EXTENSIONS_KEY]: ids
  });

  return ids;
}

async function restoreEduLedSuspendedExtensions() {
  if (!chrome.management?.setEnabled) {
    return [];
  }

  const stored = await chrome.storage.local.get([
    EDU_LED_SUSPENDED_EXTENSIONS_KEY,
    EDU_LED_ISOLATION_EXTENSION_ID_KEY
  ]);
  const ids = Array.isArray(stored[EDU_LED_SUSPENDED_EXTENSIONS_KEY])
    ? stored[EDU_LED_SUSPENDED_EXTENSIONS_KEY]
    : [];
  const eduExtensionId = String(stored[EDU_LED_ISOLATION_EXTENSION_ID_KEY] || "").trim();
  const restored = [];

  for (const id of ids) {
    if (id === chrome.runtime.id || id === eduExtensionId) continue;
    try {
      await chrome.management.setEnabled(id, true);
      restored.push(id);
    } catch (_error) {
      // Tenta os demais.
    }
  }

  await chrome.storage.local.remove([
    EDU_LED_SUSPENDED_EXTENSIONS_KEY,
    EDU_LED_ISOLATION_ACTIVE_KEY,
    EDU_LED_ISOLATION_EXTENSION_ID_KEY
  ]);

  return restored;
}

async function reconcileEduLedIsolationState() {
  if (await getEduLedIsolationActive()) {
    await suspendConflictingExtensionsForEduLedSession();
    return;
  }

  const stored = await chrome.storage.local.get(EDU_LED_SUSPENDED_EXTENSIONS_KEY);
  const ids = Array.isArray(stored[EDU_LED_SUSPENDED_EXTENSIONS_KEY])
    ? stored[EDU_LED_SUSPENDED_EXTENSIONS_KEY]
    : [];

  if (ids.length > 0) {
    await restoreEduLedSuspendedExtensions();
  }
}

async function reconcileCompanionIsolationState() {
  if (await getEduLedIsolationActive()) {
    await reconcileEduLedIsolationState();
    return;
  }

  if (await getComboIsolationActive()) {
    await reconcileComboIsolationState();
    return;
  }

  await reconcileAutonextIsolationState();
}

async function syncCompanionIsolationForSelection(selectedAccess) {
  if (selectedAccess?.key === EDU_LED_CONTENT_KEY) {
    if (await getComboIsolationActive()) {
      await restoreComboSuspendedExtensions();
    }
    if (await getAutonextIsolationActive()) {
      await restoreAutonextSuspendedExtensions();
    }
    return suspendConflictingExtensionsForEduLedSession();
  }

  if (selectedAccess?.key === COMBO_VITALICIO_CONTENT_KEY) {
    if (await getEduLedIsolationActive()) {
      await restoreEduLedSuspendedExtensions();
    }
    if (await getAutonextIsolationActive()) {
      await restoreAutonextSuspendedExtensions();
    }
    return suspendConflictingExtensionsForComboSession();
  }

  if (selectedAccess?.key === AUTONEXT_CONTENT_KEY) {
    if (await getEduLedIsolationActive()) {
      await restoreEduLedSuspendedExtensions();
    }
    if (await getComboIsolationActive()) {
      await restoreComboSuspendedExtensions();
    }
    return suspendConflictingExtensionsForAutonextSession();
  }

  if (await getEduLedIsolationActive()) {
    await restoreEduLedSuspendedExtensions();
  }
  if (await getComboIsolationActive()) {
    await restoreComboSuspendedExtensions();
  }
  if (await getAutonextIsolationActive()) {
    await restoreAutonextSuspendedExtensions();
  }

  return [];
}

async function syncAutonextCompanionEnabledForSelection(selectedAccess) {
  if (!chrome.management?.get || !chrome.management?.setEnabled) {
    return false;
  }

  const shouldEnable = selectedAccess?.key === AUTONEXT_CONTENT_KEY;
  let info;

  try {
    info = await chrome.management.get(AUTONEXT_EXTENSION_ID);
  } catch (_error) {
    return false;
  }

  if (!info?.id) {
    return false;
  }

  if (shouldEnable && info.enabled !== true) {
    await chrome.management.setEnabled(AUTONEXT_EXTENSION_ID, true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    return true;
  }

  if (!shouldEnable && info.enabled === true) {
    await chrome.management.setEnabled(AUTONEXT_EXTENSION_ID, false);
    return true;
  }

  return false;
}

async function getAutonextExtensionInfo() {
  if (!chrome.management?.get) {
    return null;
  }

  try {
    return await chrome.management.get(AUTONEXT_EXTENSION_ID);
  } catch (_error) {
    return null;
  }
}

async function getAutonextStatus() {
  const permissionPageUrl = `${AUTONEXT_BLOCKED_URL}?permissionGate=1`;
  const extensionInfo = await getAutonextExtensionInfo();

  if (!extensionInfo?.id) {
    return {
      ok: true,
      installed: false,
      enabled: false,
      reachable: false,
      hasPermission: false,
      operational: false,
      extensionId: AUTONEXT_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[AUTONEXT_CONTENT_KEY]
    };
  }

  if (!extensionInfo.enabled) {
    return {
      ok: true,
      installed: true,
      enabled: false,
      reachable: false,
      hasPermission: false,
      operational: false,
      extensionId: AUTONEXT_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[AUTONEXT_CONTENT_KEY]
    };
  }

  try {
    const response = await chrome.runtime.sendMessage(AUTONEXT_EXTENSION_ID, {
      type: AUTONEXT_STATUS_MESSAGE
    });

    return {
      ok: true,
      installed: true,
      enabled: true,
      reachable: response?.ok === true,
      hasPermission: response?.hasPermission === true,
      operational: response?.operational === true || response?.allowed === true,
      selectedContentKey: String(response?.selectedContentKey || ""),
      extensionId: AUTONEXT_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[AUTONEXT_CONTENT_KEY]
    };
  } catch (error) {
    return {
      ok: true,
      installed: true,
      enabled: true,
      reachable: false,
      hasPermission: false,
      operational: false,
      extensionId: AUTONEXT_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[AUTONEXT_CONTENT_KEY],
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

async function openAutonextPermissionPage(sender, message = {}) {
  const extensionInfo = await getAutonextExtensionInfo();

  if (!extensionInfo?.id) {
    return { ok: false, error: "A extensao AutoNext Clean nao foi encontrada neste navegador." };
  }

  if (!extensionInfo.enabled) {
    return { ok: false, error: "A extensao AutoNext Clean esta instalada, mas desativada." };
  }

  await suspendConflictingExtensionsForAutonextSession();

  const permissionUrl = `${AUTONEXT_BLOCKED_URL}?permissionGate=1`;
  const requestedTabId = Number(message?.tabId);
  const requestedWindowId = Number(message?.windowId);
  const senderTabId = Number.isInteger(requestedTabId)
    ? requestedTabId
    : (typeof sender?.tab?.id === "number" ? sender.tab.id : null);
  const senderWindowId = Number.isInteger(requestedWindowId)
    ? requestedWindowId
    : (typeof sender?.tab?.windowId === "number" ? sender.tab.windowId : null);

  try {
    await chrome.runtime.sendMessage(AUTONEXT_EXTENSION_ID, {
      type: AUTONEXT_OPEN_PERMISSION_MESSAGE,
      payload: { windowId: senderWindowId }
    });
  } catch (_error) {
    // A navegação direta abaixo é a fonte de verdade.
  }

  try {
    if (senderTabId !== null) {
      const updated = await chrome.tabs.update(senderTabId, {
        url: permissionUrl,
        active: true
      });

      return {
        ok: true,
        mode: "direct_current_tab",
        pageUrl: updated?.url || permissionUrl,
        tabId: senderTabId
      };
    }

    const created = await chrome.tabs.create({
      url: permissionUrl,
      active: true,
      ...(senderWindowId !== null ? { windowId: senderWindowId } : {})
    });

    return {
      ok: true,
      mode: "direct_new_tab",
      pageUrl: created?.url || permissionUrl,
      tabId: created?.id
    };
  } catch (error) {
    return {
      ok: false,
      error: `Nao foi possivel abrir a pagina de ativacao do AutoNext: ${error instanceof Error ? error.message : String(error)}`
    };
  }
}

async function reloadEduLedCompanion() {
  if (!chrome.management?.setEnabled) {
    return { ok: false, error: "A API de gerenciamento da extensao nao esta disponivel." };
  }

  let extensionInfo = await findInstalledEduLedExtension();

  if (!extensionInfo?.id) {
    const exactOccupant = await getExactEduLedIdOccupant();
    if (exactOccupant && !isEduLedExtensionItem(exactOccupant)) {
      return { ok: false, error: formatEduLedIdentityMismatch(exactOccupant) };
    }
    return { ok: false, error: "A extensao EDU-LED Growth nao foi encontrada neste navegador." };
  }

  try {
    extensionInfo = await ensureEduLedCompanionCompatible(extensionInfo);

    if (extensionInfo.enabled === true) {
      await chrome.management.setEnabled(extensionInfo.id, false);
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    await chrome.management.setEnabled(extensionInfo.id, true);
    await new Promise((resolve) => setTimeout(resolve, 650));

    extensionInfo = await findInstalledEduLedExtension();
    await ensureEduLedCompanionCompatible(extensionInfo);

    await chrome.storage.local.set({
      [EDU_LED_ISOLATION_ACTIVE_KEY]: true,
      [EDU_LED_ISOLATION_EXTENSION_ID_KEY]: extensionInfo.id
    });

    await suspendConflictingExtensionsForEduLedSession();

    await syncEduLedContentAccess({
      key: EDU_LED_CONTENT_KEY,
      label: EDU_LED_LABEL,
      url: EDU_LED_MAIN_URL
    }, "", false, true);

    return {
      ok: true,
      mode: "restart",
      extensionId: extensionInfo.id,
      version: String(extensionInfo.version || "")
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Falha ao reiniciar EDU-LED Growth."
    };
  }
}

async function reloadComboVitalicioCompanion() {
  if (!chrome.management?.setEnabled) {
    return { ok: false, error: "A API de gerenciamento da extensão não está disponível." };
  }

  const extensionInfo = await findInstalledComboVitalicioExtension();

  if (!extensionInfo?.id) {
    return { ok: false, error: "A extensão Combo Vitalício não foi encontrada neste navegador." };
  }

  try {
    if (extensionInfo.enabled === true) {
      await chrome.management.setEnabled(extensionInfo.id, false);
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    await chrome.management.setEnabled(extensionInfo.id, true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    await chrome.storage.local.set({
      [COMBO_ISOLATION_ACTIVE_KEY]: true,
      [COMBO_ISOLATION_EXTENSION_ID_KEY]: extensionInfo.id
    });

    await suspendConflictingExtensionsForComboSession();

    return {
      ok: true,
      mode: extensionInfo.enabled === true ? "restart" : "enable",
      extensionId: extensionInfo.id
    };
  } catch (error) {
    return {
      ok: false,
      error: `Falha ao reiniciar Combo Vitalício: ${error instanceof Error ? error.message : String(error)}`
    };
  }
}

async function reloadAutonextCompanion() {
  const extensionInfo = await getAutonextExtensionInfo();

  if (!extensionInfo?.id) {
    return { ok: false, error: "A extensao AutoNext Clean nao foi encontrada neste navegador." };
  }

  if (!extensionInfo.enabled) {
    return { ok: false, error: "A extensao AutoNext Clean esta instalada, mas desativada." };
  }

  try {
    const response = await chrome.runtime.sendMessage(AUTONEXT_EXTENSION_ID, {
      type: AUTONEXT_RELOAD_MESSAGE
    });
    if (response?.ok === true) {
      return { ok: true, mode: "message" };
    }
  } catch (_error) {
    // Fallback abaixo.
  }

  if (!chrome.management?.setEnabled) {
    return { ok: false, error: "Nao foi possivel reiniciar a extensao AutoNext Clean." };
  }

  try {
    await chrome.management.setEnabled(AUTONEXT_EXTENSION_ID, false);
    await new Promise((resolve) => setTimeout(resolve, 350));
    await chrome.management.setEnabled(AUTONEXT_EXTENSION_ID, true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { ok: true, mode: "restart" };
  } catch (error) {
    return {
      ok: false,
      error: `Falha ao reiniciar AutoNext Clean: ${error instanceof Error ? error.message : String(error)}`
    };
  }
}

async function syncAutonextContentAccess(selectedAccess, recipientKey) {
  const extensionInfo = await getAutonextExtensionInfo();

  if (!extensionInfo?.id) {
    throw new Error("A extensao AutoNext Clean nao foi encontrada neste navegador.");
  }

  if (!extensionInfo.enabled) {
    throw new Error("A extensao AutoNext Clean esta instalada, mas desativada.");
  }

  const payload = {
    contentKey: selectedAccess.key,
    contentLabel: selectedAccess.label,
    contentUrl: selectedAccess.url,
    recipientKey: String(recipientKey || "").trim(),
    browserReadExtensionId: chrome.runtime.id
  };

  try {
    const response = await chrome.runtime.sendMessage(AUTONEXT_EXTENSION_ID, {
      type: AUTONEXT_ACCESS_MESSAGE,
      payload
    });

    if (response?.ok === true) {
      return;
    }
  } catch (_error) {
    // Tenta recarregar uma vez abaixo.
  }

  const recovery = await reloadAutonextCompanion();
  if (!recovery?.ok) {
    throw new Error(recovery?.error || "Nao foi possivel reiniciar a extensao AutoNext Clean.");
  }

  try {
    const retry = await chrome.runtime.sendMessage(AUTONEXT_EXTENSION_ID, {
      type: AUTONEXT_ACCESS_MESSAGE,
      payload
    });
    if (retry?.ok === true) {
      return;
    }
  } catch (_error) {
    // Erro final abaixo.
  }

  throw new Error("A extensao AutoNext Clean esta ativa, mas nao respondeu ao Browser Read. Atualize o ZIP dela e tente novamente.");
}

async function getCoursesDvdExtensionInfo() {
  if (!chrome.management?.get) {
    return null;
  }

  try {
    return await chrome.management.get(COURSES_DVD_EXTENSION_ID);
  } catch (_error) {
    return null;
  }
}

async function getCoursesDvdStatus() {
  const permissionPageUrl = `${COURSES_DVD_BLOCKED_URL}?permissionGate=1`;
  const extensionInfo = await getCoursesDvdExtensionInfo();

  if (!extensionInfo?.id) {
    return {
      ok: true,
      installed: false,
      enabled: false,
      reachable: false,
      hasPermission: false,
      operational: false,
      extensionId: COURSES_DVD_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[DTC_EXPERIENCE_CONTENT_KEY]
    };
  }

  if (!extensionInfo.enabled) {
    return {
      ok: true,
      installed: true,
      enabled: false,
      reachable: false,
      hasPermission: false,
      operational: false,
      extensionId: COURSES_DVD_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[DTC_EXPERIENCE_CONTENT_KEY]
    };
  }

  try {
    const response = await chrome.runtime.sendMessage(COURSES_DVD_EXTENSION_ID, {
      type: COURSES_DVD_STATUS_MESSAGE
    });

    return {
      ok: true,
      installed: true,
      enabled: true,
      reachable: response?.ok === true,
      hasPermission: response?.hasPermission === true,
      operational: response?.operational === true || response?.allowed === true,
      selectedContentKey: String(response?.selectedContentKey || ""),
      extensionId: COURSES_DVD_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[DTC_EXPERIENCE_CONTENT_KEY]
    };
  } catch (error) {
    return {
      ok: true,
      installed: true,
      enabled: true,
      reachable: false,
      hasPermission: false,
      operational: false,
      extensionId: COURSES_DVD_EXTENSION_ID,
      permissionPageUrl,
      targetUrl: CONTENT_URL_FALLBACKS[DTC_EXPERIENCE_CONTENT_KEY],
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

async function openCoursesDvdPermissionPage(sender, message = {}) {
  const extensionInfo = await getCoursesDvdExtensionInfo();

  if (!extensionInfo?.id) {
    return { ok: false, error: "A extensao Cursos DVD nao foi encontrada neste navegador." };
  }

  if (!extensionInfo.enabled) {
    return { ok: false, error: "A extensao Cursos DVD esta instalada, mas desativada." };
  }

  const permissionUrl = `${COURSES_DVD_BLOCKED_URL}?permissionGate=1`;
  const requestedTabId = Number(message?.tabId);
  const requestedWindowId = Number(message?.windowId);
  const senderTabId = Number.isInteger(requestedTabId)
    ? requestedTabId
    : (typeof sender?.tab?.id === "number" ? sender.tab.id : null);
  const senderWindowId = Number.isInteger(requestedWindowId)
    ? requestedWindowId
    : (typeof sender?.tab?.windowId === "number" ? sender.tab.windowId : null);

  // Best effort: avisa o companion para que versões novas também conheçam o fluxo.
  try {
    await chrome.runtime.sendMessage(COURSES_DVD_EXTENSION_ID, {
      type: COURSES_DVD_OPEN_PERMISSION_MESSAGE,
      payload: { windowId: senderWindowId }
    });
  } catch (_error) {
    // A navegação direta abaixo é a fonte de verdade.
  }

  try {
    if (senderTabId !== null) {
      const updated = await chrome.tabs.update(senderTabId, {
        url: permissionUrl,
        active: true
      });

      return {
        ok: true,
        mode: "direct_current_tab",
        pageUrl: updated?.url || permissionUrl,
        tabId: senderTabId
      };
    }

    const created = await chrome.tabs.create({
      url: permissionUrl,
      active: true,
      ...(senderWindowId !== null ? { windowId: senderWindowId } : {})
    });

    return {
      ok: true,
      mode: "direct_new_tab",
      pageUrl: created?.url || permissionUrl,
      tabId: created?.id
    };
  } catch (error) {
    return {
      ok: false,
      error: `Nao foi possivel abrir a pagina de ativacao da leitura: ${error instanceof Error ? error.message : String(error)}`
    };
  }
}

async function reloadCoursesDvdCompanion() {
  const extensionInfo = await getCoursesDvdExtensionInfo();

  if (!extensionInfo?.id) {
    return { ok: false, error: "A extensao Cursos DVD nao foi encontrada neste navegador." };
  }

  if (!extensionInfo.enabled) {
    return { ok: false, error: "A extensao Cursos DVD esta instalada, mas desativada." };
  }

  try {
    const response = await chrome.runtime.sendMessage(COURSES_DVD_EXTENSION_ID, {
      type: COURSES_DVD_RELOAD_MESSAGE
    });
    if (response?.ok === true) {
      return { ok: true, mode: "message" };
    }
  } catch (_error) {
    // Fallback abaixo.
  }

  if (!chrome.management?.setEnabled) {
    return { ok: false, error: "Nao foi possivel reiniciar a extensao Cursos DVD." };
  }

  try {
    await chrome.management.setEnabled(COURSES_DVD_EXTENSION_ID, false);
    await new Promise((resolve) => setTimeout(resolve, 350));
    await chrome.management.setEnabled(COURSES_DVD_EXTENSION_ID, true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { ok: true, mode: "restart" };
  } catch (error) {
    return {
      ok: false,
      error: `Falha ao reiniciar Cursos DVD: ${error instanceof Error ? error.message : String(error)}`
    };
  }
}

async function sendCoursesDvdSelection(selectedAccess, recipientKey) {
  return chrome.runtime.sendMessage(COURSES_DVD_EXTENSION_ID, {
    type: COURSES_DVD_ACCESS_MESSAGE,
    payload: {
      contentKey: selectedAccess.key,
      contentLabel: selectedAccess.label,
      contentUrl: selectedAccess.url,
      recipientKey: String(recipientKey || "").trim()
    }
  });
}

async function syncCoursesDvdContentAccess(selectedAccess, recipientKey) {
  const extensionInfo = await getCoursesDvdExtensionInfo();

  if (!extensionInfo?.id) {
    throw new Error("A extensao Cursos DVD nao foi encontrada neste navegador.");
  }

  if (!extensionInfo.enabled) {
    throw new Error("A extensao Cursos DVD esta instalada, mas desativada.");
  }

  try {
    const response = await sendCoursesDvdSelection(selectedAccess, recipientKey);
    if (response?.ok === true) {
      return;
    }
  } catch (_error) {
    // Tenta acordar/reiniciar a extensão uma vez.
  }

  const recovery = await reloadCoursesDvdCompanion();
  if (!recovery?.ok) {
    throw new Error(recovery?.error || "Nao foi possivel reiniciar a extensao Cursos DVD.");
  }

  try {
    const retry = await sendCoursesDvdSelection(selectedAccess, recipientKey);
    if (retry?.ok === true) {
      return;
    }
    throw new Error(retry?.error || "courses_dvd_sync_failed");
  } catch (_error) {
    throw new Error("A extensao Cursos DVD esta ativa, mas nao respondeu ao Browser Read. Atualize o ZIP dela e tente novamente.");
  }
}

async function getExtensionConfig() {
  const configuredAuth = await getAuthConfig();
  let result = await requestRemoteExtensionConfig(configuredAuth);

  if (!result.ok && isContentSelectorExtension() && !isDefaultAuthConfig(configuredAuth)) {
    const defaultAuth = getDefaultAuthConfig();
    const fallbackResult = await requestRemoteExtensionConfig(defaultAuth);

    if (fallbackResult.ok) {
      await chrome.storage.local.set({ [AUTH_CONFIG_KEY]: defaultAuth });
      result = {
        ...fallbackResult,
        source: "default_recovery"
      };
    } else {
      result = fallbackResult;
    }
  }

  if (!result.ok) {
    return getCachedExtensionConfig(result.error);
  }

  await saveExtensionConfigCache(result.config);
  return result;
}

let remoteStyleRequestInFlight = null;
let remoteStyleRequestForced = false;

async function getRemoteSiteStyles({ forceRefresh = false } = {}) {
  if (remoteStyleRequestInFlight) {
    if (!forceRefresh || remoteStyleRequestForced) return remoteStyleRequestInFlight;
    await remoteStyleRequestInFlight.catch(() => undefined);
    return getRemoteSiteStyles({ forceRefresh: true });
  }
  // All simultaneous page-open requests share the same lookup.
  remoteStyleRequestForced = forceRefresh;
  remoteStyleRequestInFlight = readRemoteSiteStyles({ forceRefresh });
  try {
    return await remoteStyleRequestInFlight;
  } finally {
    remoteStyleRequestInFlight = null;
    remoteStyleRequestForced = false;
  }
}

async function readRemoteSiteStyles({ forceRefresh = false } = {}) {
  const data = await chrome.storage.local.get(REMOTE_SITE_STYLES_CACHE_KEY).catch(() => ({}));
  const cachedEntry = data[REMOTE_SITE_STYLES_CACHE_KEY] || null;
  const cachedStyles = cachedEntry?.schemaVersion === REMOTE_SITE_STYLES_CACHE_SCHEMA_VERSION
    ? normalizeRemoteSiteStyles(cachedEntry.styles)
    : null;
  const cacheAge = Date.now() - Number(cachedEntry?.cachedAt || 0);

  if (!forceRefresh && cachedStyles && cacheAge >= 0 && cacheAge < REMOTE_SITE_STYLES_CACHE_TTL_MS) {
    return { ok: true, source: "cache", styles: cachedStyles };
  }

  const configuredAuth = await getAuthConfig();
  let result = await requestRemoteSiteStyles(configuredAuth);

  if (!result.ok && isContentSelectorExtension() && !isDefaultAuthConfig(configuredAuth)) {
    const defaultAuth = getDefaultAuthConfig();
    const fallbackResult = await requestRemoteSiteStyles(defaultAuth);

    if (fallbackResult.ok) {
      await chrome.storage.local.set({ [AUTH_CONFIG_KEY]: defaultAuth });
      result = fallbackResult;
    } else {
      result = fallbackResult;
    }
  }

  if (!result.ok) {
    if (cachedStyles) {
      return { ok: true, source: "cache", error: result.error, styles: cachedStyles };
    }
    return result;
  }

  await chrome.storage.local.set({
    [REMOTE_SITE_STYLES_CACHE_KEY]: {
      schemaVersion: REMOTE_SITE_STYLES_CACHE_SCHEMA_VERSION,
      cachedAt: Date.now(),
      styles: result.styles
    }
  });

  return result;
}

async function refreshRemoteStartupData(reason) {
  const [configResult, stylesResult] = await Promise.all([
    getExtensionConfig().catch((error) => ({
      ok: false,
      error: error instanceof Error ? error.message : "Falha ao atualizar a configuração remota."
    })),
    getRemoteSiteStyles({ forceRefresh: true }).catch((error) => ({
      ok: false,
      error: error instanceof Error ? error.message : "Falha ao atualizar os estilos remotos."
    }))
  ]);

  const refreshState = {
    refreshedAt: Date.now(),
    reason: String(reason || "startup"),
    configOk: configResult?.ok === true,
    configSource: String(configResult?.source || "unavailable"),
    stylesOk: stylesResult?.ok === true,
    stylesSource: String(stylesResult?.source || "unavailable")
  };

  await chrome.storage.local.set({
    [STARTUP_REMOTE_REFRESH_KEY]: refreshState
  });

  return refreshState;
}

async function requestRemoteSiteStyles(config) {
  if (!config?.webhookUrl) {
    return { ok: false, error: "Configure o webhook antes de carregar os ajustes visuais remotos." };
  }

  try {
    const endpointUrl = buildSiblingApiUrl(config.webhookUrl, "extension-site-styles");
    const response = await postJson(endpointUrl, {
      extensionId: chrome.runtime.id
    }, config.webhookToken);

    if (!response.ok || !Array.isArray(response.styles)) {
      return {
        ok: false,
        error: mapServerError(response.error) || "Não foi possível carregar os ajustes visuais remotos."
      };
    }

    return {
      ok: true,
      source: "remote",
      styles: normalizeRemoteSiteStyles(response.styles)
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Não foi possível carregar os ajustes visuais remotos."
    };
  }
}

function normalizeRemoteSiteStyles(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce((result, item) => {
    const host = String(item?.host || "").trim().toLowerCase();
    const css = String(item?.css || "");

    if (!REMOTE_SITE_STYLE_ALLOWED_HOSTS.has(host) || css.length > 24000) {
      return result;
    }

    result.push({
      host,
      revision: String(item?.revision || ""),
      enabled: item?.enabled === true,
      css
    });
    return result;
  }, []);
}

async function requestRemoteExtensionConfig(config) {
  if (!config?.webhookUrl) {
    return {
      ok: false,
      error: "Configure o webhook antes de carregar a configuracao da extensao."
    };
  }

  try {
    const extensionConfigUrl = buildSiblingApiUrl(config.webhookUrl, "extension-config");
    const response = await postJson(extensionConfigUrl, {
      extensionId: chrome.runtime.id
    }, config.webhookToken);

    if (!response.ok || !response.config) {
      return {
        ok: false,
        error: mapServerError(response.error)
      };
    }

    const normalizedConfig = normalizeExtensionConfig(response.config);

    if (isContentSelectorExtension() && !hasValidContentSelectorConfig(normalizedConfig)) {
      return {
        ok: false,
        error: "A configuração de conteúdos ou destinatários está incompleta no servidor."
      };
    }

    return {
      ok: true,
      source: "remote",
      config: normalizedConfig
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Nao foi possivel carregar a configuracao da extensao."
    };
  }
}

function getDefaultAuthConfig() {
  return {
    webhookUrl: DEFAULT_WEBHOOK_URL,
    webhookToken: DEFAULT_WEBHOOK_TOKEN
  };
}

function isDefaultAuthConfig(config) {
  const defaultConfig = getDefaultAuthConfig();
  return config?.webhookUrl === defaultConfig.webhookUrl
    && config?.webhookToken === defaultConfig.webhookToken;
}

function isContentSelectorExtension() {
  return CONTENT_SELECTOR_EXTENSION_IDS.has(chrome.runtime.id);
}

async function checkPixStatus(transactionId) {
  const config = await getAuthConfig();

  if (!config.webhookUrl) {
    return {
      ok: false,
      error: "Configure o webhook antes de consultar o PIX."
    };
  }

  try {
    const pixStatusUrl = buildSiblingApiUrl(config.webhookUrl, "pix-status");
    const response = await postJson(pixStatusUrl, {
      transactionId: String(transactionId || "")
    }, config.webhookToken);

    if (!response.ok) {
      return {
        ok: false,
        error: mapServerError(response.error)
      };
    }

    return {
      ok: true,
      status: normalizePixStatus(response.status)
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Nao foi possivel consultar o status do PIX."
    };
  }
}

async function requestAccessCode(state, config) {
  try {
    const response = await postJson(config.webhookUrl, {
      extensionId: state.extensionId,
      reason: state.reason,
      recipientKey: state.recipientKey || "",
      contentKey: state.contentKey || ""
    }, config.webhookToken);

    if (!response.ok || !response.challengeToken) {
      throw new Error(mapServerError(response.error));
    }

    const updatedState = {
      ...state,
      challengeToken: response.challengeToken,
      expiresAt: response.expiresAt || null,
      sendStatus: "sent",
      lastSentAt: Date.now(),
      lastError: "",
      recipientEmail: state.recipientEmail,
      maskedRecipientEmail: response.recipientEmail || maskEmail(state.recipientEmail)
    };

    const storage = await chrome.storage.local.get("localActivityMap");
    const localActivityMap = storage.localActivityMap || {};
    localActivityMap[state.recipientKey || ""] = new Date().toISOString();
    await chrome.storage.local.set({ localActivityMap });

    await saveLockState(updatedState);
    await updateBadge(updatedState);
    return updatedState;
  } catch (error) {
    const updatedState = {
      ...state,
      sendStatus: "failed",
      lastError: error instanceof Error ? error.message : String(error)
    };

    await saveLockState(updatedState);
    await updateBadge(updatedState);
    return updatedState;
  }
}

async function listRecipients() {
  if (RHAWK_DIRECT_IDS.has(chrome.runtime.id)) return rhawkSafetyStatus();
  const config = await getAuthConfig();
  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!siteAccessGranted) {
    const state = await ensureCurrentLockState("site_access_required");

    if (state) {
      await enforceLockedBrowser(state);
    }

    return {
      ok: false,
      error: getMissingSiteAccessMessage()
    };
  }

  if (!config.webhookUrl) {
    return {
      ok: false,
      error: "Configure o webhook antes de listar os destinatarios."
    };
  }

  try {
    const recipientsUrl = buildSiblingApiUrl(config.webhookUrl, "recipients");
    const response = await postJson(recipientsUrl, {
      extensionId: chrome.runtime.id
    }, config.webhookToken);

    if (!response.ok) {
      return {
        ok: false,
        error: mapServerError(response.error)
      };
    }

    const storage = await chrome.storage.local.get("localActivityMap");
    const localActivityMap = storage.localActivityMap || {};
    const baseRecipients = Array.isArray(response.recipients) ? response.recipients : [];

    const mergedRecipients = baseRecipients.map((r) => {
      let mergedLastSentAt = r.lastSentAt;
      const localSentAt = localActivityMap[r.key];

      if (localSentAt) {
        if (!mergedLastSentAt || new Date(localSentAt) > new Date(mergedLastSentAt)) {
          mergedLastSentAt = localSentAt;
        }
      }

      return {
        ...r,
        lastSentAt: mergedLastSentAt
      };
    });

    return {
      ok: true,
      recipients: mergedRecipients
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Nao foi possivel carregar os destinatarios."
    };
  }
}

async function getCachedExtensionConfig(errorMessage) {
  const data = await chrome.storage.local.get(EXTENSION_CONFIG_CACHE_KEY).catch(() => ({}));
  const cachedEntry = data[EXTENSION_CONFIG_CACHE_KEY] || null;
  const cachedConfig = cachedEntry?.schemaVersion === EXTENSION_CONFIG_CACHE_SCHEMA_VERSION
    ? cachedEntry.config
    : null;

  if (cachedConfig) {
    const normalizedConfig = normalizeExtensionConfig(cachedConfig);

    if (isContentSelectorExtension() && !hasValidContentSelectorConfig(normalizedConfig)) {
      return {
        ok: false,
        error: errorMessage || "O cache de conteúdos e destinatários está desatualizado."
      };
    }

    return {
      ok: true,
      source: "cache",
      error: errorMessage,
      config: normalizedConfig
    };
  }

  return {
    ok: false,
    error: errorMessage || "Nao foi possivel carregar a configuracao da extensao."
  };
}

async function saveExtensionConfigCache(config) {
  await chrome.storage.local.set({
    [EXTENSION_CONFIG_CACHE_KEY]: {
      config,
      schemaVersion: EXTENSION_CONFIG_CACHE_SCHEMA_VERSION,
      cachedAt: Date.now()
    }
  });
}

function hasValidContentSelectorConfig(config) {
  const contents = Array.isArray(config?.accessContents) ? config.accessContents : [];

  if (contents.length === 0) {
    return false;
  }

  return contents.every((content) => {
    if (content?.available !== true) {
      return true;
    }

    return Array.isArray(content.recipients) && content.recipients.length > 0;
  });
}

async function ensureCurrentLockState(reason) {
  const [state, sessionId] = await Promise.all([
    getLockState(),
    getBrowserSessionId()
  ]);

  if (!state || state.sessionId !== sessionId) {
    return bootstrapLock(reason);
  }

  return state;
}

async function enforceLockedBrowser(state) {
  if (TEMP_DISABLE_BROWSER_LOCK) {
    return;
  }

  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!state) {
    return;
  }

  if (state.unlocked && siteAccessGranted) {
    await enforceScopedBrowser(state);
    return;
  }

  await clearScopedNetworkRules();

  const blockedUrl = getBlockedPageUrl();
  const tabs = await chrome.tabs.query({});
  let blockedTab = tabs.find((tab) => isBlockedPageUrl(tab.pendingUrl || tab.url || ""));
  const preferredRestoreTabId = await getPreferredRestoreTabId(tabs, blockedTab?.id);
  const restorableTabs = captureRestorableTabs(tabs, blockedTab?.id, preferredRestoreTabId, state);

  if (!blockedTab) {
    blockedTab = await chrome.tabs.create({ url: blockedUrl, active: true });
  } else if (blockedTab.id) {
    const currentBlockedUrl = blockedTab.pendingUrl || blockedTab.url || "";

    if (!blockedTab.active) {
      await chrome.tabs.update(blockedTab.id, { active: true }).catch(() => undefined);
    }

    if (!isBlockedPageUrl(currentBlockedUrl)) {
      await chrome.tabs.update(blockedTab.id, { url: blockedUrl }).catch(() => undefined);
    }
  }

  if (restorableTabs.length > 0) {
    const nextState = {
      ...state,
      restorableTabs
    };

    await saveLockState(nextState);
  }

  // Enquanto o Browser Read estiver bloqueado, a tela de bloqueio deve ser a
  // unica aba disponivel. A unica excecao e a aba temporaria usada pelo
  // proprio navegador para conceder a permissao de acesso ao site.
  const tabsToClose = tabs
    .filter((tab) => {
      if (typeof tab.id !== "number" || tab.id === blockedTab?.id) {
        return false;
      }

      return !isPendingHostAccessTab(tab, state);
    })
    .map((tab) => tab.id);

  if (tabsToClose.length > 0) {
    await chrome.tabs.remove(tabsToClose).catch(() => undefined);
  }
}

async function enforceLockedTab(tabId, tabUrl) {
  if (TEMP_DISABLE_BROWSER_LOCK) {
    return;
  }

  if (typeof tabId !== "number") {
    return;
  }

  const state = await ensureCurrentLockState("startup");
  const siteAccessGranted = await hasRequiredSiteAccess();
  const currentTab = await chrome.tabs.get(tabId).catch(() => null);
  if (!currentTab || (currentTab.pendingUrl || currentTab.url || "") !== tabUrl) return;

  if (!state) {
    return;
  }

  if (state.unlocked && siteAccessGranted) {
    if (!(await isAllowedTabAfterUnlock(tabId, tabUrl, state))) {
      await redirectScopedTabIfCurrent(tabId, tabUrl, state);
    }
    return;
  }

  if (isAllowedWhileLocked(tabUrl, state, { id: tabId })) {
    return;
  }

  const blockedTab = await findBlockedTab();

  if (blockedTab?.id && blockedTab.id !== tabId) {
    await chrome.tabs.remove(tabId).catch(() => undefined);
    await chrome.tabs.update(blockedTab.id, { active: true }).catch(() => undefined);
    return;
  }

  await chrome.tabs.update(tabId, { url: getBlockedPageUrl(), active: true }).catch(() => undefined);
}

async function findBlockedTab() {
  const tabs = await chrome.tabs.query({});
  return tabs.find((tab) => isBlockedPageUrl(tab.pendingUrl || tab.url || "")) || null;
}

async function getPreferredRestoreTabId(tabs, blockedTabId) {
  const preferredFromSnapshot = await findPreferredTabFromSnapshot(tabs, blockedTabId);

  if (typeof preferredFromSnapshot === "number") {
    return preferredFromSnapshot;
  }

  try {
    const lastFocusedWindow = await chrome.windows.getLastFocused({ populate: true });
    const focusedTab = Array.isArray(lastFocusedWindow?.tabs)
      ? lastFocusedWindow.tabs.find((tab) => {
        const url = String(tab.pendingUrl || tab.url || "").trim();
        return typeof tab.id === "number"
          && tab.id !== blockedTabId
          && Boolean(tab.active)
          && url
          && !isAllowedWhileLocked(url);
      })
      : null;

    if (typeof focusedTab?.id === "number") {
      return focusedTab.id;
    }
  } catch (_error) {
    // Fallback below uses the tabs query result.
  }

  const activeTab = tabs.find((tab) => {
    const url = String(tab.pendingUrl || tab.url || "").trim();
    return typeof tab.id === "number"
      && tab.id !== blockedTabId
      && Boolean(tab.active)
      && url
      && !isAllowedWhileLocked(url);
  });

  return typeof activeTab?.id === "number" ? activeTab.id : null;
}

async function findPreferredTabFromSnapshot(tabs, blockedTabId) {
  const snapshot = await getLastActiveTabSnapshot();

  if (!snapshot?.url) {
    return null;
  }

  const candidates = tabs.filter((tab) => {
    const url = String(tab.pendingUrl || tab.url || "").trim();
    return typeof tab.id === "number"
      && tab.id !== blockedTabId
      && normalizeUrl(url) === normalizeUrl(snapshot.url)
      && !isAllowedWhileLocked(url);
  });

  if (candidates.length === 0) {
    return null;
  }

  const rankedCandidates = [...candidates].sort((left, right) => {
    return scoreRestoreCandidate(right, snapshot) - scoreRestoreCandidate(left, snapshot);
  });

  return rankedCandidates[0]?.id ?? null;
}

function scoreRestoreCandidate(tab, snapshot) {
  let score = 0;

  if ((tab.title || "") === (snapshot.title || "")) {
    score += 100;
  }

  if (Boolean(tab.pinned) === Boolean(snapshot.pinned)) {
    score += 10;
  }

  if (typeof tab.index === "number" && typeof snapshot.index === "number") {
    score += Math.max(0, 5 - Math.min(5, Math.abs(tab.index - snapshot.index)));
  }

  if (tab.active) {
    score += 1;
  }

  return score;
}

async function rememberTabById(tabId) {
  if (typeof tabId !== "number") {
    return;
  }

  const tab = await chrome.tabs.get(tabId).catch(() => null);

  if (!tab) {
    return;
  }

  await rememberTabSnapshot(tab);
}

async function rememberActiveTabFromWindow(windowId) {
  if (typeof windowId !== "number") {
    return;
  }

  const tabs = await chrome.tabs.query({ active: true, windowId }).catch(() => []);
  const activeTab = Array.isArray(tabs) ? tabs[0] : null;

  if (!activeTab) {
    return;
  }

  await rememberTabSnapshot(activeTab);
}

async function rememberTabSnapshot(tab) {
  const snapshot = buildTabSnapshot(tab);

  if (!snapshot) {
    return;
  }

  await saveLastActiveTabSnapshot(snapshot);
}

function buildTabSnapshot(tab) {
  const url = String(tab?.pendingUrl || tab?.url || "").trim();

  if (!url || isAllowedWhileLocked(url)) {
    return null;
  }

  return {
    url,
    title: String(tab.title || ""),
    pinned: Boolean(tab.pinned),
    index: typeof tab.index === "number" ? tab.index : null,
    recordedAt: Date.now()
  };
}

function captureRestorableTabs(tabs, blockedTabId, preferredRestoreTabId, state) {
  return tabs.reduce((result, tab) => {
    if (typeof tab.id !== "number" || tab.id === blockedTabId) {
      return result;
    }

    const url = String(tab.pendingUrl || tab.url || "").trim();

    if (!url || isAllowedWhileLocked(url, state, tab)) {
      return result;
    }

    result.push({
      url,
      pinned: Boolean(tab.pinned),
      active: Boolean(tab.active),
      preferred: tab.id === preferredRestoreTabId
    });
    return result;
  }, []);
}

async function restoreTabsAfterUnlock(state) {
  const restorableTabs = Array.isArray(state?.restorableTabs)
    ? state.restorableTabs.filter((tab) => tab && typeof tab.url === "string" && tab.url.trim())
    : [];

  if (restorableTabs.length === 0) {
    return state;
  }

  const blockedTab = await findBlockedTab();
  let activeAssigned = false;
  let restoredCount = 0;
  let targetTabId = null;

  for (let index = 0; index < restorableTabs.length; index += 1) {
    const tab = restorableTabs[index];
    const shouldActivate = !activeAssigned && (tab.preferred || tab.active || index === 0);
    const createProperties = {
      url: tab.url,
      pinned: Boolean(tab.pinned),
      active: shouldActivate,
      index
    };

    if (typeof blockedTab?.windowId === "number") {
      createProperties.windowId = blockedTab.windowId;
    }

    try {
      const createdTab = await chrome.tabs.create(createProperties);
      activeAssigned = activeAssigned || shouldActivate;
      restoredCount += 1;

      if (shouldActivate && typeof createdTab?.id === "number") {
        targetTabId = createdTab.id;
      }
    } catch (_error) {
      // Ignore tabs that Chrome refuses to recreate.
    }
  }

  if (restoredCount === 0) {
    return state;
  }

  if (typeof blockedTab?.id === "number") {
    await chrome.tabs.remove(blockedTab.id).catch(() => undefined);
  }

  if (typeof blockedTab?.windowId === "number") {
    await chrome.windows.update(blockedTab.windowId, { focused: true }).catch(() => undefined);
  }

  if (typeof targetTabId === "number") {
    await chrome.tabs.update(targetTabId, { active: true }).catch(() => undefined);
  }

  return {
    ...state,
    restorableTabs: [],
    restoredTabsAt: Date.now()
  };
}

function getScopedFallbackUrl(state) {
  const selectedUrl = String(state?.allowedContentUrl || "").trim();
  const contentKey = String(state?.contentKey || "").trim();

  if (contentKey === AUTONEXT_CONTENT_KEY) {
    return CONTENT_URL_FALLBACKS[AUTONEXT_CONTENT_KEY];
  }

  if (contentKey === DTC_EXPERIENCE_CONTENT_KEY) {
    return CONTENT_URL_FALLBACKS[DTC_EXPERIENCE_CONTENT_KEY];
  }

  if (contentKey === COMBO_VITALICIO_CONTENT_KEY) {
    return getComboLinksPageUrl();
  }

  if (contentKey === PIXEL_AI_HUB_CONTENT_KEY) {
    return "https://hotmart.com/pt-br/club/pixel-educacao";
  }

  if (selectedUrl) {
    return selectedUrl;
  }

  return getBlockedPageUrl();
}

function isSamePixelEntryPage(currentUrl, targetUrl) {
  try {
    const current = new URL(String(currentUrl || ""));
    const target = new URL(String(targetUrl || ""));
    const normalizePath = (value) => {
      const path = String(value || "/").replace(/\/{2,}/g, "/").replace(/\/+$/, "");
      return path || "/";
    };
    return current.protocol === target.protocol &&
      current.hostname.toLowerCase() === target.hostname.toLowerCase() &&
      normalizePath(current.pathname) === normalizePath(target.pathname);
  } catch (_error) {
    return false;
  }
}

async function openPixelAiHubPages(preferredTabId) {
  const tabsBefore = await chrome.tabs.query({}).catch(() => []);
  let primaryTab = Number.isInteger(preferredTabId)
    ? tabsBefore.find((tab) => tab.id === preferredTabId)
    : null;

  if (primaryTab?.id) {
    await chrome.tabs.update(primaryTab.id, {
      url: PIXEL_AI_HUB_PRIMARY_URL,
      active: true
    }).catch(() => undefined);
  } else {
    primaryTab = tabsBefore.find((tab) =>
      isSamePixelEntryPage(tab.pendingUrl || tab.url || "", PIXEL_AI_HUB_PRIMARY_URL)
    );

    if (primaryTab?.id) {
      await chrome.tabs.update(primaryTab.id, { active: true }).catch(() => undefined);
    } else {
      primaryTab = await chrome.tabs.create({
        url: PIXEL_AI_HUB_PRIMARY_URL,
        active: true
      }).catch(() => null);
    }
  }

  const tabs = await chrome.tabs.query({}).catch(() => []);
  const auxiliaryUrls = PIXEL_AI_HUB_URLS.filter((url) => url !== PIXEL_AI_HUB_PRIMARY_URL);

  for (const targetUrl of auxiliaryUrls) {
    const alreadyOpen = tabs.some((tab) =>
      isSamePixelEntryPage(tab.pendingUrl || tab.url || "", targetUrl)
    );
    if (alreadyOpen) continue;

    await chrome.tabs.create({
      url: targetUrl,
      active: false,
      ...(Number.isInteger(primaryTab?.windowId) ? { windowId: primaryTab.windowId } : {})
    }).catch(() => undefined);
  }
}

async function enforceScopedBrowser(state) {
  if (!isValidSelectedAccessState(state)) {
    const config = await getAuthConfig();
    const relockedState = buildSiteAccessLockedState(state, config);
    await saveLockState(relockedState);
    await notifyPixelGate(false, relockedState);
    await updateBadge(relockedState);
    await enforceLockedBrowser(relockedState);
    return relockedState;
  }

  try {
    await configureScopedNetworkRules(state);
  } catch (_error) {
    const config = await getAuthConfig();
    const relockedState = buildSiteAccessLockedState(state, config);
    await saveLockState(relockedState);
    await notifyPixelGate(false, relockedState);
    await updateBadge(relockedState);
    await enforceLockedBrowser(relockedState);
    return relockedState;
  }

  const tabs = await chrome.tabs.query({});

  await Promise.all(tabs.map(async (tab) => {
    if (typeof tab.id !== "number") {
      return;
    }

    const url = tab.pendingUrl || tab.url || "";

    if (await isAllowedTabAfterUnlock(tab.id, url, state)) {
      return;
    }

    await redirectScopedTabIfCurrent(tab.id, url, state);
  }));

  return {
    ...state,
    restorableTabs: [],
    restoredTabsAt: Date.now()
  };
}

function getBlockedPageUrl() {
  return chrome.runtime.getURL(BLOCKED_PAGE_PATH);
}

function isBlockedPageUrl(url) {
  return normalizeUrl(url) === normalizeUrl(getBlockedPageUrl());
}

async function clearScopedNetworkRules() {
  if (chrome.declarativeNetRequest?.updateDynamicRules) {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: SCOPED_RULE_IDS
    });
  }

  await clearZoomMeetingSessions();
  await clearComboAuthSessions();
}

function getAllowedContentOrigins(state) {
  const primaryOrigin = String(state?.allowedContentOrigin || "").trim();
  const contentKey = String(state?.contentKey || "").trim();

  if (contentKey === PIXEL_AI_HUB_CONTENT_KEY) {
    return [
      PIXEL_AI_HUB_APP_ORIGIN,
      PIXEL_AI_HUB_CHECKLIST_ORIGIN,
      PIXEL_AI_HUB_CASES_ORIGIN,
      PIXEL_AI_HUB_HOTMART_ORIGIN
    ];
  }

  if (DTC_CONTENT_KEYS.has(contentKey)) {
    return [...DTC_ALLOWED_ORIGINS];
  }

  if (contentKey === CLAUDE_CODE_CONTENT_KEY) {
    return Array.from(new Set([
      ...(primaryOrigin ? [primaryOrigin] : []),
      ...CLAUDE_CODE_HOTMART_AUTH_ORIGINS
    ]));
  }

  if (contentKey === ROTA100K_CONTENT_KEY) {
    return [...ROTA100K_ALLOWED_ORIGINS];
  }

  if (contentKey === "doug-skool") {
    return Array.from(new Set([
      ...(primaryOrigin ? [primaryOrigin] : []),
      "https://files.skool.com"
    ]));
  }

  return primaryOrigin ? [primaryOrigin] : [];
}

async function configureScopedNetworkRules(state) {
  if (!chrome.declarativeNetRequest?.updateDynamicRules) {
    throw new Error("dynamic_network_rules_unavailable");
  }

  const allowedOrigins = getAllowedContentOrigins(state);
  if (allowedOrigins.length === 0) {
    throw new Error("allowed_origin_missing");
  }

  await clearZoomMeetingSessions();
  if (!isComboVitalicioState(state)) await clearComboAuthSessions();

  if (String(state?.contentKey || "").trim() === EDU_LED_CONTENT_KEY) {
    const eduRules = [
      {
        id: SCOPED_BLOCK_RULE_ID,
        priority: 1,
        action: { type: "block" },
        condition: {
          regexFilter: "^https?://",
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: SCOPED_ALLOW_RULE_ID_START,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://hotmart\\.com/[pP][tT]-[bB][rR]/club/full-stack-marketing(?:/|\\?|$)",
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: SCOPED_ALLOW_RULE_ID_START + 1,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://sso\\.hotmart\\.com/",
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: SCOPED_ALLOW_RULE_ID_START + 2,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://sso-surrogate\\.hotmart\\.com/",
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: SCOPED_ALLOW_RULE_ID_START + 3,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://consumer\\.hotmart\\.com/",
          resourceTypes: ["main_frame"]
        }
      }
    ];

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: SCOPED_RULE_IDS,
      addRules: eduRules
    });

    const activeRuleIds = new Set(
      (await chrome.declarativeNetRequest.getDynamicRules()).map((rule) => rule.id)
    );

    if (!activeRuleIds.has(SCOPED_BLOCK_RULE_ID) ||
        !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START) ||
        !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START + 1) ||
        !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START + 2) ||
        !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START + 3)) {
      throw new Error("edu_led_scoped_network_rules_not_applied");
    }
    return;
  }

  if (isComboVitalicioState(state)) {
    const comboRules = [
      {
        id: SCOPED_BLOCK_RULE_ID,
        priority: 1,
        action: { type: "block" },
        condition: {
          regexFilter: "^https?://",
          resourceTypes: ["main_frame"]
        }
      },
      ...Array.from(COMBO_VITALICIO_ALLOWED_PRODUCT_PATHS).map((allowedPath, index) => ({
        id: COMBO_SCOPED_ALLOW_RULE_ID_START + index,
        priority: 100,
        action: { type: "allow" },
        condition: {
          urlFilter: "|https://hotmart.com" + allowedPath + "^",
          isUrlFilterCaseSensitive: false,
          resourceTypes: ["main_frame"]
        }
      })),
      ...Array.from(COMBO_VITALICIO_ALLOWED_CLUB_SLUGS).map((slug, index) => ({
        id: COMBO_AUTH_ENTRY_RULE_ID_START + index,
        priority: 160,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://hotmart\\.com/pt-br/club/" + slug + "/auth/(?:login|logout)(?:[/?#]|$)",
          isUrlFilterCaseSensitive: false,
          resourceTypes: ["main_frame"]
        }
      })),

    ];

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: SCOPED_RULE_IDS,
      addRules: comboRules
    });

    const activeRuleIds = new Set(
      (await chrome.declarativeNetRequest.getDynamicRules()).map((rule) => rule.id)
    );

    if (!activeRuleIds.has(SCOPED_BLOCK_RULE_ID) ||
        COMBO_SCOPED_ALLOW_RULE_IDS.some((ruleId) => !activeRuleIds.has(ruleId)) ||
        COMBO_AUTH_ENTRY_RULE_IDS.some((ruleId) => !activeRuleIds.has(ruleId))) {
      throw new Error("combo_scoped_network_rules_not_applied");
    }
    return;
  }

  if (String(state?.contentKey || "").trim() === PIXEL_AI_HUB_CONTENT_KEY) {
    const pixelRules = [
      {
        id: SCOPED_BLOCK_RULE_ID,
        priority: 1,
        action: { type: "block" },
        condition: {
          regexFilter: "^https?://",
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: SCOPED_ALLOW_RULE_ID_START,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://app\\.pixeleducacao\\.com\\.br/",
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: SCOPED_ALLOW_RULE_ID_START + 1,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://checklist\\.pixeleducacao\\.com\\.br/",
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: SCOPED_ALLOW_RULE_ID_START + 2,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: PIXEL_AI_HUB_HOTMART_REGEX,
          resourceTypes: ["main_frame"]
        }
      },
      {
        id: PIXEL_AI_HUB_CASES_RULE_ID,
        priority: 100,
        action: { type: "allow" },
        condition: {
          regexFilter: "^https://cases\\.pixeleducacao\\.com\\.br/",
          resourceTypes: ["main_frame"]
        }
      }
    ];

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: SCOPED_RULE_IDS,
      addRules: pixelRules
    });

    const activeRuleIds = new Set(
      (await chrome.declarativeNetRequest.getDynamicRules()).map((rule) => rule.id)
    );

    if (!activeRuleIds.has(SCOPED_BLOCK_RULE_ID) ||
        !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START) ||
        !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START + 1) ||
        !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START + 2) ||
        !activeRuleIds.has(PIXEL_AI_HUB_CASES_RULE_ID)) {
      throw new Error("pixel_scoped_network_rules_not_applied");
    }
    return;
  }

  const isDtcContent = isDtcContentState(state);
  const addRules = [
    {
      id: SCOPED_BLOCK_RULE_ID,
      priority: 1,
      action: { type: "block" },
      condition: {
        regexFilter: "^https?://",
        resourceTypes: ["main_frame"]
      }
    },
    ...allowedOrigins.map((origin, index) => ({
      id: SCOPED_ALLOW_RULE_ID_START + index,
      priority: 100,
      action: { type: "allow" },
      condition: {
        regexFilter: `^${origin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/`,
        resourceTypes: ["main_frame"]
      }
    })),
    ...(isDtcContent ? [{
      id: SCOPED_ZOOM_ENTRY_RULE_ID,
      priority: 200,
      action: { type: "allow" },
      condition: {
        regexFilter: DTC_ZOOM_ENTRY_REGEX,
        resourceTypes: ["main_frame"]
      }
    }, {
      id: SCOPED_ZOOM_WEB_CLIENT_RULE_ID,
      priority: 200,
      action: { type: "allow" },
      condition: {
        regexFilter: DTC_ZOOM_WEB_CLIENT_REGEX,
        resourceTypes: ["main_frame"]
      }
    }] : [])
  ];

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: SCOPED_RULE_IDS,
    addRules
  });

  const activeRuleIds = new Set(
    (await chrome.declarativeNetRequest.getDynamicRules()).map((rule) => rule.id)
  );

  if (!activeRuleIds.has(SCOPED_BLOCK_RULE_ID) ||
      allowedOrigins.some((_, index) => !activeRuleIds.has(SCOPED_ALLOW_RULE_ID_START + index)) ||
      (isDtcContent && (!activeRuleIds.has(SCOPED_ZOOM_ENTRY_RULE_ID) ||
        !activeRuleIds.has(SCOPED_ZOOM_WEB_CLIENT_RULE_ID)))) {
    throw new Error("scoped_network_rules_not_applied");
  }
}

function isDtcContentState(state) {
  return DTC_CONTENT_KEYS.has(String(state?.contentKey || "").trim());
}

function isValidDtcZoomMeetingUrl(url, state) {
  if (!isDtcContentState(state)) {
    return false;
  }

  try {
    const parsed = new URL(String(url || "").trim());
    const meetingId = parsed.pathname.match(/^\/j\/([0-9]{9,13})\/?$/)?.[1] || "";
    const password = String(parsed.searchParams.get("pwd") || "").trim();

    return parsed.protocol === "https:"
      && parsed.hostname === "us05web.zoom.us"
      && Boolean(meetingId)
      && Boolean(password)
      && !/[\s&#]/.test(password);
  } catch (_error) {
    return false;
  }
}

async function maybeInjectZoomWebClientAutomation(tabId, url) {
  if (typeof tabId !== "number" || !chrome.scripting?.executeScript) {
    return false;
  }

  const state = await getPublicLockState();
  if (!state?.unlocked || !isValidDtcZoomWebClientUrl(url, state)) {
    return false;
  }

  await chrome.scripting.executeScript({
    target: { tabId, allFrames: true },
    files: ["zoom-client-main.js"],
    world: "MAIN"
  }).catch(() => undefined);
  return true;
}

async function injectZoomAutomationIntoOpenTabs() {
  if (!chrome.tabs?.query) {
    return;
  }

  const tabs = await chrome.tabs.query({});
  await Promise.all(tabs.map((tab) => maybeInjectZoomWebClientAutomation(
    tab.id,
    tab.pendingUrl || tab.url || ""
  )));
}

async function isValidDtcZoomWebClientUrl(url, state) {
  if (!isDtcContentState(state)) {
    return false;
  }

  try {
    const parsed = new URL(String(url || "").trim());
    const routeMatch = parsed.pathname.match(
      /^\/wc\/(?:join\/([0-9]{9,13})|([0-9]{9,13})\/join)\/?$/,
    );
    const meetingId = routeMatch?.[1] || routeMatch?.[2] || "";
    const password = String(parsed.searchParams.get("pwd") || "").trim();

    return parsed.protocol === "https:"
      && parsed.hostname === "app.zoom.us"
      && Boolean(meetingId)
      && Boolean(password)
      && !/[\s&#]/.test(password);
  } catch (_error) {
    return false;
  }
}

function isValidDtcZoomUrl(url, state) {
  return isValidDtcZoomMeetingUrl(url, state)
    || isValidDtcZoomWebClientUrl(url, state);
}

async function isAllowedTabAfterUnlock(tabId, url, state) {
  const origin = getUrlOrigin(url);

  if (isComboVitalicioState(state)) {
    if (!isValidSelectedAccessState(state)) return false;
    if (isComboLinksPageUrl(url) || isComboLaunchPageUrl(url)) return true;
    if (isComboVitalicioUrl(url)) {
      return true;
    }

    if (isComboAuthEntryUrl(url)) {
      await setComboAuthTabAuthorized(tabId, true);
      return true;
    }

    if (isComboAuthUrl(url) && await isComboAuthTabAuthorized(tabId)) {
      return true;
    }
    // Classification must not revoke a lease: tab events can be stale, and
    // document completion does not mean Hotmart's asynchronous login is done.
  }

  if (isAllowedAfterUnlock(url, state)) {
    if (!DTC_ZOOM_SESSION_ORIGINS.has(origin)) {
      await revokeZoomMeetingTab(tabId);
    }
    return true;
  }

  if (!isDtcContentState(state) || !DTC_ZOOM_SESSION_ORIGINS.has(origin)) {
    await revokeZoomMeetingTab(tabId);
    return false;
  }

  if (isValidDtcZoomUrl(url, state)) {
    return authorizeZoomMeetingTab(tabId);
  }

  return isZoomMeetingTabAuthorized(tabId);
}

async function authorizeZoomMeetingTab(tabId) {
  if (typeof tabId !== "number" ||
      !chrome.declarativeNetRequest?.getSessionRules ||
      !chrome.declarativeNetRequest?.updateSessionRules) {
    return false;
  }

  const sessionRules = await chrome.declarativeNetRequest.getSessionRules();
  const existingRule = sessionRules.find((rule) => rule.id === ZOOM_SESSION_ALLOW_RULE_ID);
  const tabIds = new Set(Array.isArray(existingRule?.condition?.tabIds)
    ? existingRule.condition.tabIds
    : []);

  tabIds.add(tabId);

  await chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [ZOOM_SESSION_ALLOW_RULE_ID],
    addRules: [{
      id: ZOOM_SESSION_ALLOW_RULE_ID,
      priority: 300,
      action: { type: "allow" },
      condition: {
        regexFilter: "^https://(us05web\\.zoom\\.us|app\\.zoom\\.us)/",
        resourceTypes: ["main_frame"],
        tabIds: [...tabIds]
      }
    }]
  });

  return true;
}

async function isZoomMeetingTabAuthorized(tabId) {
  if (typeof tabId !== "number" || !chrome.declarativeNetRequest?.getSessionRules) {
    return false;
  }

  const sessionRules = await chrome.declarativeNetRequest.getSessionRules();
  const rule = sessionRules.find((candidate) => candidate.id === ZOOM_SESSION_ALLOW_RULE_ID);
  return Array.isArray(rule?.condition?.tabIds) && rule.condition.tabIds.includes(tabId);
}

async function revokeZoomMeetingTab(tabId) {
  if (typeof tabId !== "number" ||
      !chrome.declarativeNetRequest?.getSessionRules ||
      !chrome.declarativeNetRequest?.updateSessionRules) {
    return;
  }

  const sessionRules = await chrome.declarativeNetRequest.getSessionRules();
  const existingRule = sessionRules.find((rule) => rule.id === ZOOM_SESSION_ALLOW_RULE_ID);
  const tabIds = (Array.isArray(existingRule?.condition?.tabIds)
    ? existingRule.condition.tabIds
    : []).filter((candidate) => candidate !== tabId);

  if (!existingRule) {
    return;
  }

  await chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [ZOOM_SESSION_ALLOW_RULE_ID],
    addRules: tabIds.length > 0 ? [{
      ...existingRule,
      condition: {
        ...existingRule.condition,
        tabIds
      }
    }] : []
  });
}

async function clearZoomMeetingSessions() {
  if (!chrome.declarativeNetRequest?.updateSessionRules) {
    return;
  }

  await chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [ZOOM_SESSION_ALLOW_RULE_ID]
  }).catch(() => undefined);
}
function matchesExtensionPageUrl(url, expectedUrl) {
  try {
    const actual = new URL(String(url || "").trim());
    const expected = new URL(String(expectedUrl || "").trim());

    return actual.protocol === expected.protocol
      && actual.host === expected.host
      && actual.pathname === expected.pathname;
  } catch (_error) {
    return false;
  }
}

function isCoursesDvdAccessUrl(url) {
  return matchesExtensionPageUrl(url, COURSES_DVD_ACCESS_URL);
}

function isCoursesDvdBlockedUrl(url) {
  return matchesExtensionPageUrl(url, COURSES_DVD_BLOCKED_URL);
}

function isAutonextBlockedUrl(url) {
  return matchesExtensionPageUrl(url, AUTONEXT_BLOCKED_URL);
}

function isValidSelectedAccessState(state) {
  const allowedUrl = String(state?.allowedContentUrl || "").trim();
  const allowedOrigin = String(state?.allowedContentOrigin || "").trim();

  if (isComboVitalicioState(state) &&
      (allowedOrigin !== "https://hotmart.com" ||
       (allowedUrl !== COMBO_VITALICIO_BASE_URL && !isComboVitalicioUrl(allowedUrl)))) return false;

  return Boolean(
    state?.contentKey
    && state?.recipientKey
    && allowedUrl
    && allowedOrigin
    && getUrlOrigin(allowedUrl) === allowedOrigin
  );
}


function isComboAuthEntryUrl(url) {
  try {
    const parsed = new URL(String(url || "").trim());
    if (parsed.protocol !== "https:" || parsed.hostname.toLowerCase() !== "hotmart.com") {
      return false;
    }

    const path = parsed.pathname.replace(/\/{2,}/g, "/").replace(/\/+$/, "").toLowerCase();
    for (const slug of COMBO_VITALICIO_ALLOWED_CLUB_SLUGS) {
      if (path === "/pt-br/club/" + slug + "/auth/login" ||
          path === "/pt-br/club/" + slug + "/auth/logout") {
        return true;
      }
    }
    return false;
  } catch (_error) {
    return false;
  }
}

function isComboOidcAuthorizeUrl(url) {
  try {
    const parsed = new URL(String(url || "").trim());
    return parsed.protocol === "https:"
      && parsed.hostname.toLowerCase() === "sso.hotmart.com"
      && parsed.pathname === "/oidc/authorize";
  } catch (_error) {
    return false;
  }
}

function isComboAuthUrl(url) {
  return new RegExp(COMBO_AUTH_TRANSIT_REGEX, "i").test(String(url || ""));
}

async function isAuthorizedComboCompanionSender(sender) {
  const senderId = String(sender?.id || "").trim();
  if (!senderId || !chrome.management?.get) return false;
  try {
    const info = await chrome.management.get(senderId);
    const name = normalizeExtensionDisplayName(info?.name);
    return info?.enabled === true && COMBO_VITALICIO_EXTENSION_NAMES.includes(name)
      && senderId === await getStoredComboIsolationExtensionId();
  } catch (_error) {
    return false;
  }
}

async function setComboAuthTabAuthorized(tabId, active) {
  return comboAuthSessions.set(tabId, active);
}
async function isComboAuthTabAuthorized(tabId) {
  return comboAuthSessions.has(tabId);
}
async function clearComboAuthSessions() {
  return comboAuthSessions.clear();
}

function isComboVitalicioState(state) {
  return String(state?.contentKey || "").trim() === COMBO_VITALICIO_CONTENT_KEY;
}

function isPixelAiHubUrl(url) {
  try {
    const parsed = new URL(String(url || "").trim());
    const hostname = parsed.hostname.toLowerCase().replace(/\.$/, "");
    return parsed.protocol === "https:" && (
      hostname === "app.pixeleducacao.com.br" ||
      hostname === "checklist.pixeleducacao.com.br" ||
      hostname === "cases.pixeleducacao.com.br" ||
      hostname === "hotmart.com" ||
      hostname.endsWith(".hotmart.com")
    );
  } catch (_error) {
    return false;
  }
}

function isEduLedUrl(url) {
  try {
    const parsed = new URL(String(url || "").trim());
    if (parsed.protocol !== "https:") {
      return false;
    }

    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.replace(/\/{2,}/g, "/").toLowerCase();

    if (host === "hotmart.com") {
      return path === "/pt-br/club/full-stack-marketing"
        || path.startsWith("/pt-br/club/full-stack-marketing/");
    }

    return EDU_LED_ALLOWED_AUTH_HOSTS.has(host);
  } catch (_error) {
    return false;
  }
}

function isComboVitalicioUrl(url) {
  try {
    const parsed = new URL(String(url || "").trim());
    if (parsed.protocol !== "https:" || parsed.hostname.toLowerCase() !== "hotmart.com") {
      return false;
    }

    const path = parsed.pathname.replace(/\/{2,}/g, "/").replace(/\/+$/, "").toLowerCase();
    for (const allowedPath of COMBO_VITALICIO_ALLOWED_PRODUCT_PATHS) {
      if (path === allowedPath || path.startsWith(allowedPath + "/")) {
        return true;
      }
    }
    return false;
  } catch (_error) {
    return false;
  }
}

function isAllowedAfterUnlock(url, state) {
  if (isCoursesDvdAccessUrl(url) || isCoursesDvdBlockedUrl(url) || isAutonextBlockedUrl(url)) {
    return true;
  }

  if (!isValidSelectedAccessState(state)) {
    return false;
  }

  if (String(state?.contentKey || "").trim() === PIXEL_AI_HUB_CONTENT_KEY) {
    return isPixelAiHubUrl(url);
  }

  if (String(state?.contentKey || "").trim() === EDU_LED_CONTENT_KEY) {
    return isEduLedUrl(url);
  }

  if (isComboVitalicioState(state)) {
    if (isComboLinksPageUrl(url) || isComboLaunchPageUrl(url)) {
      return true;
    }

    return isComboVitalicioUrl(url);
  }

  return getAllowedContentOrigins(state).includes(getUrlOrigin(url));
}

function isAllowedWhileLocked(url, state = null, tab = null) {
  const normalizedUrl = normalizeUrl(url);

  if (isPendingHostAccessTab(tab, state)) {
    return true;
  }

  if (!normalizedUrl) {
    return false;
  }

  return normalizedUrl === normalizeUrl(getBlockedPageUrl())
    || isComboPermissionPageUrl(normalizedUrl)
    || isExtensionsManagerUrl(normalizedUrl)
    || isCoursesDvdAccessUrl(normalizedUrl)
    || isCoursesDvdBlockedUrl(normalizedUrl)
    || isAutonextBlockedUrl(normalizedUrl)
    || isPendingHostAccessUrl(normalizedUrl, state)
    || isAllowedWhileLockedOrigin(normalizedUrl);
}

function isAllowedWhileLockedOrigin(url) {
  return ALLOWED_WHILE_LOCKED_ORIGINS.has(getUrlOrigin(url));
}

function isPendingHostAccessTab(tab, state) {
  return typeof tab?.id === "number"
    && typeof state?.pendingHostAccessTabId === "number"
    && tab.id === state.pendingHostAccessTabId;
}

function isPendingHostAccessUrl(url, state) {
  const requestedOrigin = String(state?.pendingHostAccessOrigin || "").trim();

  if (!requestedOrigin) {
    return false;
  }

  return getUrlOrigin(url) === requestedOrigin;
}

function clearPendingHostAccessState(state) {
  if (!state?.pendingHostAccessOrigin && !state?.pendingHostAccessTabId && !state?.pendingHostAccessUrl) {
    return state;
  }

  return {
    ...state,
    pendingHostAccessOrigin: "",
    pendingHostAccessTabId: null,
    pendingHostAccessUrl: "",
    pendingHostAccessRequestedAt: null
  };
}

async function getSiteAccessTargetUrl(state) {
  const pendingUrl = String(state?.pendingHostAccessUrl || "").trim();

  if (pendingUrl && !isAllowedWithoutPendingHostAccess(pendingUrl)) {
    return pendingUrl;
  }

  const snapshot = await getLastActiveTabSnapshot();
  const snapshotUrl = String(snapshot?.url || "").trim();

  if (snapshotUrl) {
    return snapshotUrl;
  }

  const restorableTab = Array.isArray(state?.restorableTabs)
    ? state.restorableTabs.find((tab) => tab && typeof tab.url === "string" && tab.url.trim())
    : null;

  return String(restorableTab?.url || "").trim();
}

function isAllowedWithoutPendingHostAccess(url) {
  const normalizedUrl = normalizeUrl(url);
  return normalizedUrl === normalizeUrl(getBlockedPageUrl())
    || normalizedUrl === normalizeUrl(chrome.runtime.getURL("options.html"))
    || isExtensionsManagerUrl(normalizedUrl)
    || isCoursesDvdAccessUrl(normalizedUrl)
    || isCoursesDvdBlockedUrl(normalizedUrl)
    || isAutonextBlockedUrl(normalizedUrl)
    || isAllowedWhileLockedOrigin(normalizedUrl);
}

function isExtensionsManagerUrl(url) {
  return /^(chrome|edge):\/\/extensions\/?(?:[?#].*)?$/i.test(String(url || "").trim());
}

function getUrlOrigin(url) {
  try {
    return new URL(String(url || "").trim()).origin;
  } catch (_error) {
    return "";
  }
}

function normalizeUrl(url) {
  return String(url || "").split("#")[0];
}

async function getBrowserSessionId() {
  const data = await chrome.storage.session.get(SESSION_KEY);

  if (data[SESSION_KEY]) {
    return data[SESSION_KEY];
  }

  const sessionId = createSessionId();
  await chrome.storage.session.set({ [SESSION_KEY]: sessionId });
  return sessionId;
}

function createSessionId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

async function updateBadge(state) {
  let text = "LOCK";
  let color = "#c62828";
  const siteAccessGranted = await hasRequiredSiteAccess();

  if (!siteAccessGranted) {
    text = "SITE";
    color = "#8e24aa";
  } else if (state.unlocked) {
    text = "OPEN";
    color = "#2e7d32";
  } else if (state.sendStatus === "not_configured") {
    text = "CFG";
    color = "#6d4c41";
  } else if (state.sendStatus === "failed") {
    text = "ERR";
    color = "#ef6c00";
  }

  await chrome.action.setBadgeBackgroundColor({ color });
  await chrome.action.setBadgeText({ text });
}

async function postJson(url, body, token) {
  const headers = {
    "Content-Type": "application/json"
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body)
  });

  const text = await response.text();
  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch (_error) {
      data = {};
    }
  }

  if (!response.ok && !data.error) {
    throw new Error(`HTTP ${response.status}`);
  }

  return data;
}

function buildSiblingApiUrl(baseUrl, endpointName) {
  const url = new URL(baseUrl);
  const segments = url.pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    throw new Error("Webhook invalido.");
  }

  segments[segments.length - 1] = endpointName;
  url.pathname = `/${segments.join("/")}`;
  return url.toString();
}

function normalizePixStatus(status) {
  const normalizedStatus = String(status || "").trim().toLowerCase();

  if (!normalizedStatus) {
    return "pending";
  }

  if (["paid", "completed", "approved", "success", "succeeded"].includes(normalizedStatus)) {
    return "paid";
  }

  if (["expired", "canceled", "cancelled"].includes(normalizedStatus)) {
    return "expired";
  }

  return normalizedStatus;
}

function normalizePixImageSource(value) {
  const normalizedValue = String(value || "").trim();

  if (!normalizedValue) {
    return "";
  }

  if (normalizedValue.startsWith("data:")) {
    return normalizedValue;
  }

  return `data:image/png;base64,${normalizedValue}`;
}

function normalizeExtensionConfig(config) {
  const rawConfig = config && typeof config === "object" && !Array.isArray(config) ? config : {};

  return {
    version: Number(rawConfig.version || 1),
    pixEnabled: rawConfig.pixEnabled !== false,
    autoUnlockAfterPaid: rawConfig.autoUnlockAfterPaid === true,
    allowCodeRequestAfterPaid: rawConfig.allowCodeRequestAfterPaid !== false,
    pendingProfiles: normalizePendingProfiles(rawConfig.pendingProfiles),
    accessContents: normalizeAccessContents(rawConfig.accessContents)
  };
}

function normalizeAccessContents(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce((result, item) => {
    const key = String(item?.key || "").trim();
    const label = String(item?.label || "").trim();

    if (!key || !label) {
      return result;
    }

    result.push({
      key,
      label,
      url: String(item?.url || "").trim(),
      available: item?.available === true,
      recipients: normalizeContentRecipients(item?.recipients)
    });
    return result;
  }, []);
}

function normalizeContentRecipients(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce((result, item) => {
    const key = String(item?.key || "").trim();
    const label = String(item?.label || "").trim();

    if (key && label) {
      result.push({ key, label });
    }

    return result;
  }, []);
}

function normalizePendingProfiles(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  return Object.entries(value).reduce((result, [key, profile]) => {
    const normalizedKey = String(key || "").trim();

    if (!normalizedKey || !profile || typeof profile !== "object" || Array.isArray(profile)) {
      return result;
    }

    result[normalizedKey] = {
      email: String(profile.email || ""),
      renewalDate: String(profile.renewalDate || ""),
      monthlyPrice: String(profile.monthlyPrice || ""),
      chargeAmountCents: Number(profile.chargeAmountCents || 0),
      supportEmail: String(profile.supportEmail || ""),
      supportWhatsApp: String(profile.supportWhatsApp || "")
    };

    return result;
  }, {});
}

function mapServerError(errorCode) {
  switch (errorCode) {
    case "rhawk_email_paused":
      return RHAWK_PAUSE;
    case "invalid_code":
      return "Codigo invalido.";
    case "code_expired":
      return "O codigo expirou. Solicite um novo codigo.";
    case "extension_not_allowed":
      return "Esta extensao nao esta autorizada no servidor.";
    case "extension_email_not_configured":
      return "Nao existe email configurado para este ID de extensao no servidor.";
    case "recipient_not_selected":
      return "Selecione um destinatario antes de enviar o codigo.";
    case "recipient_not_found":
      return "O destinatario selecionado nao existe no servidor.";
    case "content_not_found":
      return "O conteúdo selecionado não existe no servidor.";
    case "content_unavailable":
      return "Este conteúdo ainda não está liberado para solicitar código.";
    case "authorized_recipient_not_configured":
      return "O destinatário autorizado para este conteúdo ainda não foi configurado no servidor.";
    case "recipient_not_allowed_for_content":
      return "Este destinatário não está autorizado para o conteúdo selecionado.";
    case "invalid_extension_email_map":
      return "O mapa de emails por extensao esta invalido no servidor.";
    case "missing_parameters":
      return "Faltam parametros obrigatorios para concluir a operacao.";
    case "unauthorized":
      return "Token do webhook invalido.";
    case "missing_signing_secret":
      return "O servidor nao foi configurado com a chave de assinatura.";
    case "missing_smtp_config":
      return "O servidor nao foi configurado com SMTP.";
    case "missing_pushinpay_config":
      return "O servidor nao foi configurado com o token da PushinPay.";
    case "pix_charge_failed":
      return "Nao foi possivel gerar a cobranca PIX.";
    case "pix_status_failed":
      return "Nao foi possivel consultar o status do PIX.";
    case "pending_profile_not_found":
      return "Este destinatario nao possui cobranca PIX ativa.";
    case "extension_config_failed":
      return "Nao foi possivel carregar a configuracao da extensao.";
    default:
      return errorCode ? `Erro do servidor: ${errorCode}` : "Falha ao comunicar com o servidor.";
  }
}

async function notifyPixelGate(unlocked, state = null) {
  const message = {
    type: unlocked ? PIXEL_GATE_UNLOCKED_MESSAGE : PIXEL_GATE_LOCKED_MESSAGE,
    unlocked: Boolean(unlocked),
    sessionId: String(state?.sessionId || ""),
    unlockedAt: state?.unlockedAt || null
  };

  return sendExternalExtensionMessage(
    PIXEL_EXTENSION_ID,
    message,
    EXTERNAL_EXTENSION_MESSAGE_TIMEOUT_MS
  );
}

function getMissingSiteAccessMessage() {
  return 'Ative "Em todos os sites" nas permissoes da extensao para continuar.';
}

function maskEmail(email) {
  if (!email || !email.includes("@")) {
    return "";
  }

  const [localPart, domain] = email.split("@");
  const safeLocalPart = localPart.length <= 2
    ? `${localPart[0] || "*"}*`
    : `${localPart.slice(0, 2)}***`;

  return `${safeLocalPart}@${domain}`;
}
async function readComboNavigation(tabId) {
  const key = COMBO_NAVIGATION_PREFIX + tabId;
  return (await chrome.storage.session.get(key))[key] || null;
}
async function writeComboNavigation(tabId, data) {
  const key = COMBO_NAVIGATION_PREFIX + tabId;
  const next = { ...data, tabId, updatedAt: Date.now() };
  await chrome.storage.session.set({ [key]: next });
  return next;
}
async function recordComboNavigationEvent(tabId, step, detail = {}) {
  const key = COMBO_NAVIGATION_PREFIX + tabId + ":events";
  const stored = await chrome.storage.session.get(key);
  const events = Array.isArray(stored[key]) ? stored[key] : [];
  events.push({ at: Date.now(), step, ...detail });
  if (events.length > COMBO_NAVIGATION_EVENT_LIMIT) events.splice(0, events.length - COMBO_NAVIGATION_EVENT_LIMIT);
  await chrome.storage.session.set({ [key]: events });
}
async function setComboNavigationSourceIndex(sourceTabId, productTabId) {
  if (Number.isInteger(sourceTabId)) await chrome.storage.session.set({ [COMBO_NAVIGATION_SOURCE_PREFIX + sourceTabId]: productTabId });
}
async function clearComboNavigationSourceIndex(sourceTabId, expectedTabId = null) {
  if (!Number.isInteger(sourceTabId)) return;
  const key = COMBO_NAVIGATION_SOURCE_PREFIX + sourceTabId;
  if (Number.isInteger(expectedTabId)) {
    const stored = await chrome.storage.session.get(key);
    if (stored[key] !== expectedTabId) return;
  }
  await chrome.storage.session.remove(key);
}
async function getExistingComboNavigationForSource(sourceTabId, targetUrl) {
  if (!Number.isInteger(sourceTabId)) return null;
  const key = COMBO_NAVIGATION_SOURCE_PREFIX + sourceTabId;
  const stored = await chrome.storage.session.get(key);
  const tabId = stored[key];
  if (!Number.isInteger(tabId)) return null;
  const [tab, navigation] = await Promise.all([chrome.tabs.get(tabId).catch(() => null), readComboNavigation(tabId)]);
  if (!tab || !navigation) { await chrome.storage.session.remove(key); return null; }
  if (["error","cancelled"].includes(navigation.status) || navigation.targetUrl !== targetUrl) return null;
  return { tab, navigation };
}
async function getComboLaunchSenderTab(sender, requestedTabId) {
  const tabId = sender?.tab?.id ?? requestedTabId;
  if (sender?.id !== chrome.runtime.id || !isComboLaunchPageUrl(sender.url) || !Number.isInteger(tabId) || tabId < 0)
    throw new Error("Página de navegação inválida.");
  const tab = await chrome.tabs.get(tabId);
  if (!isComboLaunchPageUrl(tab.pendingUrl || tab.url)) throw new Error("A aba de origem mudou.");
  return tabId;
}
async function openComboProduct(url, sender, requestedTabId) {
  const sourceTabId = sender?.tab?.id ?? requestedTabId;
  if (sender?.id !== chrome.runtime.id || !isComboLinksPageUrl(sender.url) ||
      !Number.isInteger(sourceTabId) || sourceTabId < 0 || !isComboVitalicioUrl(url))
    throw new Error("Solicitação de produto inválida.");
  const sourceTab = await chrome.tabs.get(sourceTabId);
  if (!isComboLinksPageUrl(sourceTab.pendingUrl || sourceTab.url)) throw new Error("A aba de origem mudou.");
  const state = await ensureCurrentLockState("combo_open_product");
  if (!state?.unlocked || !isValidSelectedAccessState(state) || !isComboVitalicioState(state) || !await hasRequiredSiteAccess())
    throw new Error("Valide novamente o acesso ao Combo.");
  const existing = await getExistingComboNavigationForSource(sourceTabId, url);
  if (existing) {
    await chrome.tabs.update(existing.tab.id, { active: true }).catch(() => undefined);
    await recordComboNavigationEvent(existing.tab.id, "menu_click_reused", { sourceTabId });
    return { ok: true, tabId: existing.tab.id, reused: true, status: existing.navigation.status };
  }
  const targetTab = await chrome.tabs.create({ url: getComboLaunchPageUrl(), active: true,
    ...(Number.isInteger(sourceTab.windowId) ? { windowId: sourceTab.windowId } : {}) });
  if (!Number.isInteger(targetTab?.id)) throw new Error("Não foi possível criar a aba de preparação.");
  const navigation = await writeComboNavigation(targetTab.id, { sourceTabId, targetUrl: url, startedAt: Date.now(),
    status: "preparing", error: "", rejectedPath: "" });
  await setComboNavigationSourceIndex(sourceTabId, targetTab.id);
  await recordComboNavigationEvent(targetTab.id, "menu_click", { sourceTabId, targetPath: new URL(url).pathname });
  void prepareComboProductNavigation(targetTab.id, url, navigation).catch(() => undefined);
  return { ok: true, tabId: targetTab.id, reused: false, status: "preparing" };
}
async function waitForComboLaunchPage(tabId, timeoutMs = 4000) {
  const startedAt = Date.now();
  let lastUrl = "";
  while (Date.now() - startedAt < timeoutMs) {
    const tab = await chrome.tabs.get(tabId).catch(() => null);
    if (!tab) throw new Error("A aba de preparação foi fechada.");
    lastUrl = tab.pendingUrl || tab.url || "";
    if (isComboLaunchPageUrl(lastUrl)) return tab;
    if (lastUrl && !isTransientCreatedTabUrl(lastUrl) && !isComboLinksPageUrl(lastUrl)) {
      throw new Error("A aba de preparação abriu uma URL inesperada.");
    }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  throw new Error("combo-launch.html não ficou pronto a tempo.");
}

const comboNavigationInFlight = new Set();
async function prepareComboProductNavigation(tabId, url, seedNavigation = null) {
  if (!Number.isInteger(tabId) || tabId < 0 || !isComboVitalicioUrl(url)) throw new Error("Produto inválido.");
  if (comboNavigationInFlight.has(tabId)) {
    const current = await readComboNavigation(tabId);
    return { ok: true, tabId, reused: true, status: current?.status || "preparing" };
  }
  comboNavigationInFlight.add(tabId);
  let companion = null, companionPrepareAttempted = false;
  const previous = seedNavigation || await readComboNavigation(tabId) || {};
  const navigation = { ...previous, targetUrl: url, startedAt: previous.startedAt || Date.now(),
    status: "preparing", error: "", rejectedPath: "" };
  try {
    await writeComboNavigation(tabId, navigation);
    await recordComboNavigationEvent(tabId, "preparing_started");
    const state = await ensureCurrentLockState("combo_open_product");
    if (!state?.unlocked || !isValidSelectedAccessState(state) || !isComboVitalicioState(state) || !await hasRequiredSiteAccess())
      throw new Error("Valide novamente o acesso ao Combo.");
    await recordComboNavigationEvent(tabId, "waiting_launch_page");
    await waitForComboLaunchPage(tabId);
    await recordComboNavigationEvent(tabId, "launch_page_ready");
    const extensions = await chrome.management.getAll();
    const duplicateRead = extensions.filter(item => item.type === "extension" && item.enabled &&
      item.id !== chrome.runtime.id && normalizeExtensionDisplayName(item.name) === "browser read any site");
    if (duplicateRead.length) throw new Error("Há outro Browser Read ativo neste perfil. Desative a cópia duplicada.");
    await recordComboNavigationEvent(tabId, "browser_rules_check");
    const activeRules = new Set((await chrome.declarativeNetRequest.getDynamicRules()).map(rule => rule.id));
    if (!activeRules.has(SCOPED_BLOCK_RULE_ID) || COMBO_SCOPED_ALLOW_RULE_IDS.some(id => !activeRules.has(id)) ||
        COMBO_AUTH_ENTRY_RULE_IDS.some(id => !activeRules.has(id))) await configureScopedNetworkRules(state);
    companion = await findComboVitalicioExtension();
    if (!companion?.id) throw new Error("Extensão Combo Vitalício não encontrada ou desativada.");
    const duplicateCombo = extensions.filter(item => item.type === "extension" && item.enabled &&
      item.id !== companion.id && COMBO_VITALICIO_EXTENSION_NAMES.includes(normalizeExtensionDisplayName(item.name)));
    if (duplicateCombo.length) throw new Error("Há outro Combo Vitalício ativo neste perfil. Desative a cópia duplicada.");
    await chrome.storage.local.set({ [COMBO_ISOLATION_EXTENSION_ID_KEY]: companion.id });
    await setComboAuthTabAuthorized(tabId, true);
    if (!await isComboAuthTabAuthorized(tabId)) throw new Error("Browser Read não conseguiu criar a autorização temporária da aba.");
    await recordComboNavigationEvent(tabId, "browser_tab_lease_ready");
    companionPrepareAttempted = true;
    const result = await sendExternalExtensionMessage(companion.id, { type: "browser-read:prepare-combo-navigation", tabId, url }, 10000);
    if (result?.ok !== true || result?.leaseActive !== true || result?.rulesReady !== true)
      throw new Error(result?.error || "O Combo Vitalício não confirmou regras e autorização da aba.");
    await recordComboNavigationEvent(tabId, "combo_tab_lease_ready");
    const current = await ensureCurrentLockState("combo_open_product");
    const tab = await chrome.tabs.get(tabId);
    if (!current?.unlocked || !isValidSelectedAccessState(current) || current.contentKey !== state.contentKey ||
        current.recipientKey !== state.recipientKey || !isComboLaunchPageUrl(tab.pendingUrl || tab.url))
      throw new Error("O acesso ou a aba mudou; tente novamente.");
    await writeComboNavigation(tabId, { ...navigation, status: "opening", openingAt: Date.now() });
    await recordComboNavigationEvent(tabId, "opening_product", { targetPath: new URL(url).pathname });
    await chrome.tabs.update(tabId, { url });
    return { ok: true, tabId, status: "opening" };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const rollback = [setComboAuthTabAuthorized(tabId, false)];
    if (companionPrepareAttempted && companion?.id)
      rollback.push(sendExternalExtensionMessage(companion.id, { type: "browser-read:cancel-combo-navigation", tabId }, 3000));
    await Promise.allSettled(rollback);
    await writeComboNavigation(tabId, { ...navigation, status: "error", error: message });
    await recordComboNavigationEvent(tabId, "prepare_error", { error: message });
    const tab = await chrome.tabs.get(tabId).catch(() => null);
    if (tab && !isComboLaunchPageUrl(tab.pendingUrl || tab.url || ""))
      await chrome.tabs.update(tabId, { url: getComboLaunchPageUrl(), active: true }).catch(() => undefined);
    return { ok: false, error: message, tabId };
  } finally { comboNavigationInFlight.delete(tabId); }
}
async function updateComboNavigationFromTab(tabId, url, status) {
  const navigation = await readComboNavigation(tabId);
  if (!navigation?.targetUrl || ["error","cancelled"].includes(navigation.status)) return;
  if (isComboVitalicioUrl(url)) {
    if (navigation.status !== "completed") {
      await writeComboNavigation(tabId, { ...navigation, status: "completed", completedAt: Date.now(), lastUrl: url });
      await recordComboNavigationEvent(tabId, status === "complete" ? "product_document_complete" : "product_url_reached",
        { path: new URL(url).pathname });
    }
    return;
  }
  if (isComboAuthEntryUrl(url) || isComboOidcAuthorizeUrl(url) || isComboAuthUrl(url))
    await recordComboNavigationEvent(tabId, "auth_transit", { path: (() => { try { return new URL(url).pathname; } catch (_) { return ""; } })() });
}

async function redirectScopedTabIfCurrent(tabId, rejectedUrl, state) {
  const tab = await chrome.tabs.get(tabId).catch(() => null);
  if (!tab || (tab.pendingUrl || tab.url || "") !== rejectedUrl) return;
  const current = await getLockState();
  if (!current?.unlocked || current.contentKey !== state.contentKey || current.recipientKey !== state.recipientKey) return;
  if (await isAllowedTabAfterUnlock(tabId, rejectedUrl, current)) return;
  const freshTab = await chrome.tabs.get(tabId).catch(() => null);
  if (!freshTab || (freshTab.pendingUrl || freshTab.url || "") !== rejectedUrl) return;
  if (isComboVitalicioState(current)) {
    let path = ""; try { path = new URL(rejectedUrl).pathname; } catch (_) {}
    const navigation = await readComboNavigation(tabId);
    const diagnostic = { at: Date.now(), tabId, path, reason: "outside_products_or_active_auth",
      source: "tabs.onUpdated/scoped_enforcement" };
    await chrome.storage.local.set({ comboLastNavigationRejection: diagnostic });
    await recordComboNavigationEvent(tabId, "scoped_rejection", diagnostic);
    if (navigation?.targetUrl) {
      await setComboAuthTabAuthorized(tabId, false).catch(() => undefined);
      const companion = await findComboVitalicioExtension().catch(() => null);
      if (companion?.id) await sendExternalExtensionMessage(companion.id,
        { type: "browser-read:cancel-combo-navigation", tabId }, 3000).catch(() => null);
      await writeComboNavigation(tabId, { ...navigation, status: "error",
        error: `Navegação recusada antes do produto: ${path || "rota desconhecida"}`, rejectedPath: path });
      await chrome.tabs.update(tabId, { url: getComboLaunchPageUrl(), active: true }).catch(() => undefined);
      return;
    }
  }
  await chrome.tabs.update(tabId, { url: getScopedFallbackUrl(current), active: true });
}