(() => {
  if (window.__BROWSER_READ_ZOOM_SAFE_STYLE_V7__) return;

  const DTC_CONTENT_KEYS = new Set(["dtc-viral-lab", "dtc-experience"]);
  const MEDIA_PERMISSION_SELECTOR = ".pepc-permission-dialog__permission-container, .pepc-permission-dialog__permission-button, usermedia.pepc-permission-dialog__permission-button, usermedia[type~='camera'], usermedia[type~='microphone']";
  const REQUESTED_HIDDEN_SELECTOR = [
    ".video-avatar__avatar-name",
    ".video-avatar__avatar-footer",
    ".participants-item__display-name",
    ".participants-item__avatar",
    ".participants-section-container__buttom-button",
    ".chat-rtf-box__chat-textarea-wrapper",
    ".reaction-simple-picker__container",
    ".dropdown.btn-group.btn-group-xs.btn-group-primary",
    "button.participants-item__margin-right",
    'button[aria-label="Sair"]',
    ".footer__leave-btn-container",
    'button[aria-label="Switch to Zoom Workplace Client"]',
    ".switch-to-native-button",
    'button[aria-label="React"]',
    '#share[data-feature-type="share"]',
    '.footer__button-wrap[data-feature-type="share"]',
    '[aria-label^="Mais controles da reunião"]',
    ".notification-message-wrap",
    ".meeting-info-encryption-icon__report",
    "#audioOptionMenu.audio-option-menu",
    "#videoOptionMenu.video-option-menu",
    'button[aria-label="More audio controls"]',
    'button[aria-label="More video controls"]',
    ".preview-meeting-info__remember-checkbox",
    "button.join-audio-by-voip__join-btn",
    ".join-audio-by-voip__join-btn",
    "button.join-audio-container__btn",
    'button[aria-label="join audio"]',
    ".footer-button__wrapper:has(.join-audio-container__btn)",
    "#aic",
    '#aic[data-feature-type="aic"]',
    '[data-feature-type="aic"]',
    ".footer-AIC-button",
    ".footer__button-wrap:has(.footer-AIC-button)",
    'button[aria-label*="Zoom AI"]',
    'button[aria-label*="AI Companion"]',
    '[data-bras-zoom-hidden="1"]'
  ].join(", ");
  const HIDDEN_NONINTERACTIVE_SELECTOR = ".preview-meeting-info__field-input";
  const STYLE_ID = "bras-zoom-safe-style-v7";

  void initialize();

  async function initialize() {
    const entryUrl = getTopLevelUrl();
    if (!isValidWebClientUrl(entryUrl)) return;
    const lockState = await sendMessage({ type: "lock:getState" });
    if (!lockState?.unlocked || !DTC_CONTENT_KEYS.has(String(lockState.contentKey || "").trim())) return;
    if (window.__BROWSER_READ_ZOOM_SAFE_STYLE_V7__) return;
    window.__BROWSER_READ_ZOOM_SAFE_STYLE_V7__ = true;
    if (!document.documentElement) {
      await new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }));
    }
    installProtectiveStyle();
  }

  function getTopLevelUrl() {
    try {
      return new URL(window.top.location.href);
    } catch (_error) {
      try { return new URL(window.location.href); }
      catch (_innerError) { return null; }
    }
  }

  function isValidWebClientUrl(url) {
    if (!(url instanceof URL)) return false;
    const routeMatch = url.pathname.match(/^\/wc\/(?:join\/([0-9]{9,13})|([0-9]{9,13})\/join)\/?$/);
    const meetingId = routeMatch?.[1] || routeMatch?.[2] || "";
    const password = String(url.searchParams.get("pwd") || "").trim();
    return url.protocol === "https:"
      && url.hostname === "app.zoom.us"
      && Boolean(meetingId)
      && Boolean(password)
      && !/[\s&#]/.test(password);
  }

  function getProtectiveCss() {
    return `
      ${MEDIA_PERMISSION_SELECTOR},
      ${REQUESTED_HIDDEN_SELECTOR} {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        position: fixed !important;
        left: -100000px !important;
        top: -100000px !important;
        width: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }
      ${HIDDEN_NONINTERACTIVE_SELECTOR} {
        display: block !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        user-select: none !important;
        position: fixed !important;
        left: -100000px !important;
        top: -100000px !important;
        width: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }
    `;
  }

  function installProtectiveStyle() {
    const css = getProtectiveCss();
    try {
      if ("adoptedStyleSheets" in document && typeof CSSStyleSheet === "function") {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(css);
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
        return;
      }
    } catch (_error) {}
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function sendMessage(message) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(message, (response) => resolve(response));
      } catch (_error) {
        resolve(null);
      }
    });
  }
})();