(() => {
  if (window.__BROWSER_READ_ZOOM_MAIN_WORLD_V9__) return;
  try {
    if (window.top !== window && window.top.document) return;
  } catch (_error) {}

  const VERSION = "1.3.22";
  const MEDIA_CONTAINER_SELECTOR = ".pepc-permission-dialog__permission-container";
  const MEDIA_ELEMENT_SELECTOR = [
    ".pepc-permission-dialog__permission-button",
    "usermedia.pepc-permission-dialog__permission-button",
    "usermedia[type~='camera']",
    "usermedia[type~='microphone']"
  ].join(", ");
  const CONTINUE_SELECTOR = '.pepc-permission-dialog__footer-button[role="button"]';
  const CONTINUE_LABELS = new Set([
    "continuar sem microfone e camara",
    "continuar sem microfone e camera",
    "continue without microphone and camera"
  ]);
  const MEDIA_LABELS = new Set([
    "use microphone and camera",
    "usar microfone e camera",
    "usar o microfone e a camera"
  ]);
  const REQUESTED_HIDDEN_SELECTORS = [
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
    'button[aria-label*="AI Companion"]'
  ];
  const REQUESTED_HIDDEN_SELECTOR = REQUESTED_HIDDEN_SELECTORS.join(", ");
  const HIDDEN_NONINTERACTIVE_SELECTOR = ".preview-meeting-info__field-input";
  const HIDDEN_MARKER_SELECTOR = '[data-bras-zoom-hidden="1"]';
  const JOIN_SELECTOR = "button.preview-join-button";
  const JOIN_LABELS = new Set(["entrar", "join"]);
  const MICHEL_NAME_SELECTOR = [
    ".video-avatar__avatar-name",
    ".video-avatar__avatar-footer",
    ".participants-item__display-name",
    '[class*="display-name"]',
    '[class*="avatar-name"]',
    '[class*="avatar-footer"]',
    '[class*="participant-name"]',
    '[class*="user-name"]'
  ].join(", ");
  const MICHEL_ATTRIBUTE_SELECTOR = "[aria-label], [title], [data-tooltip], [aria-valuetext]";
  const STYLE_ID = "bras-zoom-main-world-style-v9";
  const capturedShadowRoots = new Set();
  const observedRoots = new WeakSet();
  const styledRoots = new WeakSet();
  const completedActions = new Set();
  const actionStates = new Map();
  const ACTION_CONFIG = Object.freeze({
    continue: { stableMs: 700, cooldownMs: 2200, maxAttempts: 3 },
    join: { stableMs: 900, cooldownMs: 2500, maxAttempts: 4 }
  });
  const JOIN_PROGRESS_LABELS = new Set([
    "entrando na reuniao",
    "joining meeting",
    "aguarde o anfitriao iniciar esta reuniao",
    "please wait for the host to start this meeting"
  ]);
  const state = {
    intervalId: null,
    attempts: 0,
    startedAt: Date.now(),
    completedActions,
    actionStates
  };

  window.__BROWSER_READ_ZOOM_MAIN_WORLD_V9__ = state;
  captureFutureShadowRoots();
  startWhenDocumentIsReady();

  function getMeetingId(url = window.location.href) {
    try {
      const parsed = new URL(url);
      const routeMatch = parsed.pathname.match(
        /^\/wc\/(?:join\/([0-9]{9,13})|([0-9]{9,13})\/join)\/?$/,
      );
      const meetingId = routeMatch?.[1] || routeMatch?.[2] || "";
      const password = String(parsed.searchParams.get("pwd") || "").trim();
      return parsed.protocol === "https:"
        && parsed.hostname === "app.zoom.us"
        && Boolean(meetingId)
        && Boolean(password)
        && !/[\s&#]/.test(password)
        ? meetingId
        : "";
    } catch (_error) {
      return "";
    }
  }

  function captureFutureShadowRoots() {
    const prototype = Element.prototype;
    const original = prototype.attachShadow;
    if (typeof original !== "function" || original.__brasZoomTracksRoots) return;

    function attachTrackedShadow(init) {
      const root = original.call(this, init);
      capturedShadowRoots.add(root);
      return root;
    }

    Object.defineProperty(attachTrackedShadow, "__brasZoomTracksRoots", { value: true });
    prototype.attachShadow = attachTrackedShadow;
  }

  function startWhenDocumentIsReady() {
    if (document.documentElement) {
      startSafeAutomation();
      return;
    }
    const bootstrapObserver = new MutationObserver(() => {
      if (!document.documentElement) return;
      bootstrapObserver.disconnect();
      startSafeAutomation();
    });
    bootstrapObserver.observe(document, { childList: true, subtree: true });
  }

  function startSafeAutomation() {
    document.documentElement.setAttribute("data-bras-zoom-automation", VERSION);
    observeRoot(document);
    scan();
    state.intervalId = globalThis.setInterval(scan, 250);
  }

  function scan() {
    const meetingId = getMeetingId();
    if (!meetingId) return;

    const roots = getSearchRoots();
    for (const root of roots) {
      observeRoot(root);
      installProtectiveStyle(root);
      hideMediaPermissionControlsByText(root);
      hideMichelReferences(root);
    }

    const action = findReadyAction(roots, meetingId);
    if (action) activateActionOnce(action, meetingId);
  }

  function observeRoot(root) {
    if (observedRoots.has(root)) return;
    observedRoots.add(root);
    const observer = new MutationObserver(queueScan);
    observer.observe(root === document ? document.documentElement : root, {
      childList: true,
      subtree: true
    });
  }

  let scanQueued = false;
  function queueScan() {
    if (scanQueued) return;
    scanQueued = true;
    queueMicrotask(() => {
      scanQueued = false;
      scan();
    });
  }

  function getSearchRoots() {
    const roots = [document, ...capturedShadowRoots];
    const seen = new Set(roots);
    for (let index = 0; index < roots.length; index += 1) {
      const root = roots[index];
      if (typeof root.querySelectorAll !== "function") continue;
      for (const element of root.querySelectorAll("*")) {
        if (element.shadowRoot && !seen.has(element.shadowRoot)) {
          seen.add(element.shadowRoot);
          roots.push(element.shadowRoot);
        }
        if (!/^(?:IFRAME|FRAME)$/.test(element.tagName || "")) continue;
        try {
          const frameDocument = element.contentDocument;
          if (frameDocument?.documentElement && !seen.has(frameDocument)) {
            seen.add(frameDocument);
            roots.push(frameDocument);
          }
        } catch (_error) {}
      }
    }
    return roots;
  }

  function getProtectiveCss() {
    return `
      ${MEDIA_CONTAINER_SELECTOR},
      ${MEDIA_ELEMENT_SELECTOR},
      ${REQUESTED_HIDDEN_SELECTOR},
      ${HIDDEN_MARKER_SELECTOR} {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        position: fixed !important;
        left: -100000px !important;
        top: -100000px !important;
        width: 0 !important;
        height: 0 !important;
        min-width: 0 !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        border: 0 !important;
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
        min-width: 0 !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
      }
    `;
  }

  function installProtectiveStyle(root) {
    if (styledRoots.has(root)) return;
    const css = getProtectiveCss();
    const rootDocument = root.nodeType === 9 ? root : (root.ownerDocument || document);
    const rootWindow = rootDocument.defaultView || window;

    try {
      if ("adoptedStyleSheets" in root && typeof rootWindow.CSSStyleSheet === "function") {
        const sheet = new rootWindow.CSSStyleSheet();
        sheet.replaceSync(css);
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
        styledRoots.add(root);
        return;
      }
    } catch (_error) {}

    if (root.querySelector?.(`#${STYLE_ID}`)) {
      styledRoots.add(root);
      return;
    }
    const style = rootDocument.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    if (root.nodeType === 9) (root.head || root.documentElement).appendChild(style);
    else root.appendChild(style);
    styledRoots.add(root);
  }

  function hideMediaPermissionControlsByText(root) {
    for (const element of root.querySelectorAll?.("button, [role='button'], usermedia") || []) {
      if (!MEDIA_LABELS.has(normalizeText(element.textContent))) continue;
      const target = element.closest?.(MEDIA_CONTAINER_SELECTOR) || element;
      markHidden(target);
    }
  }

  function hideMichelReferences(root) {
    root.querySelectorAll?.(MICHEL_NAME_SELECTOR).forEach((element) => {
      if (containsMichel(element.textContent) || hasMichelAttribute(element)) markHidden(element);
    });

    root.querySelectorAll?.(MICHEL_ATTRIBUTE_SELECTOR).forEach((element) => {
      if (hasMichelAttribute(element)) markHidden(element);
    });

    const textNodes = [];
    const rootDocument = root.nodeType === 9 ? root : (root.ownerDocument || document);
    const showText = rootDocument.defaultView?.NodeFilter?.SHOW_TEXT || NodeFilter.SHOW_TEXT;
    const walker = rootDocument.createTreeWalker(root, showText);
    while (walker.nextNode()) {
      if (containsMichel(walker.currentNode.nodeValue)) textNodes.push(walker.currentNode);
    }

    for (const textNode of textNodes) {
      const parent = textNode.parentElement;
      if (!parent || ["HTML", "BODY", "HEAD", "SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT"].includes(parent.tagName)) continue;
      const target = parent.closest?.(MICHEL_NAME_SELECTOR) || parent;
      markHidden(target);
    }
  }

  function markHidden(element) {
    if (!(element instanceof Element) || element.getAttribute("data-bras-zoom-hidden") === "1") return;
    element.setAttribute("data-bras-zoom-hidden", "1");
  }

  function hasMichelAttribute(element) {
    return ["aria-label", "title", "data-tooltip", "aria-valuetext"]
      .some((attribute) => containsMichel(element.getAttribute(attribute)));
  }

  function containsMichel(value) {
    return /(^|[^a-z0-9])michel(?=$|[^a-z0-9])/i.test(String(value || ""));
  }

  function findReadyAction(roots, meetingId) {
    const candidates = [
      { type: "continue", selector: CONTINUE_SELECTOR, labels: CONTINUE_LABELS },
      { type: "join", selector: JOIN_SELECTOR, labels: JOIN_LABELS }
    ];

    if (hasJoinProgress(roots)) {
      completeAction(`${meetingId}:join`);
      return null;
    }

    for (const candidate of candidates) {
      const actionKey = `${meetingId}:${candidate.type}`;
      if (completedActions.has(actionKey)) continue;
      const control = findUsableControl(roots, candidate.selector, candidate.labels);
      if (!control) continue;

      const now = Date.now();
      const config = ACTION_CONFIG[candidate.type];
      let actionState = actionStates.get(actionKey);
      if (!actionState) {
        actionState = { attempts: 0, control: null, firstSeenAt: 0, lastAttemptAt: 0 };
        actionStates.set(actionKey, actionState);
      }
      if (actionState.attempts >= config.maxAttempts) {
        completedActions.add(actionKey);
        continue;
      }
      if (actionState.control !== control) {
        actionState.control = control;
        actionState.firstSeenAt = now;
      }
      if (now - actionState.firstSeenAt < config.stableMs) continue;
      if (actionState.lastAttemptAt && now - actionState.lastAttemptAt < config.cooldownMs) continue;
      return { type: candidate.type, control, actionKey, actionState };
    }
    return null;
  }

  function findUsableControl(roots, prioritySelector, labels) {
    for (const root of roots) {
      const priorityControls = root.querySelectorAll?.(prioritySelector) || [];
      for (const control of priorityControls) {
        if (labels.has(normalizeText(control.textContent)) && isUsableControl(control)) return control;
      }
      for (const control of root.querySelectorAll?.("button, [role='button']") || []) {
        if (labels.has(normalizeText(control.textContent)) && isUsableControl(control)) return control;
      }
    }
    return null;
  }

  function isUsableControl(control) {
    if (!control || control.nodeType !== 1 || !control.isConnected) return false;
    if (control.disabled || control.getAttribute("aria-disabled") === "true") return false;
    const ownerWindow = control.ownerDocument?.defaultView || window;
    const style = ownerWindow.getComputedStyle(control);
    if (style.display === "none" || style.visibility === "hidden" || style.pointerEvents === "none") return false;
    const bounds = control.getBoundingClientRect();
    return bounds.width > 0 && bounds.height > 0;
  }

  function hasJoinProgress(roots) {
    for (const root of roots) {
      for (const element of root.querySelectorAll?.("[class*='joining'], [class*='waiting'], [role='status'], h1, h2, h3, p") || []) {
        const text = normalizeText(element.textContent);
        if ([...JOIN_PROGRESS_LABELS].some((label) => text.includes(label)) && isRendered(element)) return true;
      }
      for (const button of root.querySelectorAll?.(JOIN_SELECTOR) || []) {
        const loader = button.querySelector?.(".loading, [class*='loading'], [role='progressbar']");
        if (loader && isRendered(loader)) return true;
      }
    }
    return false;
  }

  function isRendered(element) {
    if (!element?.isConnected) return false;
    const ownerWindow = element.ownerDocument?.defaultView || window;
    const style = ownerWindow.getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
    const bounds = element.getBoundingClientRect();
    return bounds.width > 0 && bounds.height > 0;
  }

  function completeAction(actionKey) {
    completedActions.add(actionKey);
    const actionState = actionStates.get(actionKey);
    if (actionState) actionState.completed = true;
  }

  function activateActionOnce(action, meetingId) {
    if (completedActions.has(action.actionKey)) return;
    const { control, actionState } = action;
    const ownerWindow = control.ownerDocument?.defaultView || window;
    const attemptNumber = actionState.attempts + 1;

    actionState.attempts = attemptNumber;
    actionState.lastAttemptAt = Date.now();
    state.attempts += 1;
    document.documentElement.setAttribute("data-bras-zoom-last-action", action.type);
    document.documentElement.setAttribute("data-bras-zoom-last-attempt", String(attemptNumber));

    try { control.scrollIntoView({ block: "center", inline: "center" }); } catch (_error) {}
    try { control.focus({ preventScroll: true }); } catch (_error) {}

    try {
      if (attemptNumber % 2 === 1) {
        ownerWindow.HTMLElement.prototype.click.call(control);
      } else {
        control.dispatchEvent(new ownerWindow.MouseEvent("click", {
          bubbles: true,
          cancelable: true,
          composed: true,
          view: ownerWindow,
          button: 0
        }));
      }
    } catch (_error) {
      actionState.attempts -= 1;
      actionState.lastAttemptAt = 0;
      return;
    }

    if (action.type === "continue") {
      globalThis.setTimeout(() => {
        if (!control.isConnected || !isRendered(control)) completeAction(`${meetingId}:continue`);
      }, 600);
    }
  }
  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR")
      .replace(/\s+/g, " ")
      .trim();
  }
})();