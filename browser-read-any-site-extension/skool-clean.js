(() => {
  "use strict";

  const SCRIPT_VERSION = "2.0.7";
  const STYLE_ID = "skool-clean-style";
  const KILL_ATTRIBUTE = "data-skool-clean-kill";
  const KILL_SELECTOR = `[${KILL_ATTRIBUTE}="1"]`;
  const CLICK_BLOCK_ATTRIBUTE = "data-skool-clean-block-click";
  const CLICK_BLOCK_SELECTOR = `[${CLICK_BLOCK_ATTRIBUTE}="1"]`;
  const AVATAR_ATTRIBUTE = "data-skool-clean-anonymous-avatar";
  const CONFIG = window.__BROWSER_READ_SKOOL_CLEAN_CONFIG__;
  if (!CONFIG || CONFIG.version !== 1 || !CONFIG.identity) return;
  const IDENTITY = CONFIG.identity;
  const DISPLAY_NAME = String(IDENTITY.displayName || "").trim();
  const LUCAS_NAME = DISPLAY_NAME.toLowerCase();
  const LUCAS_EMAIL = String(IDENTITY.email || "").trim().toLowerCase();
  const LUCAS_SLUG = String(IDENTITY.profileSlug || "").trim().toLowerCase();
  const LUCAS_USERNAME = String(IDENTITY.username || "").trim().toLowerCase();
  const LUCAS_AVATAR_SRC_MARKER = String(IDENTITY.avatarImageSrcMarker || "").trim();
  const escapeCssValue = (value) => String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\a ");
  const DISPLAY_NAME_CSS = escapeCssValue(DISPLAY_NAME);
  const USERNAME_CSS = escapeCssValue(LUCAS_USERNAME);
  const EMAIL_CSS = escapeCssValue(LUCAS_EMAIL);
  const SLUG_CSS = escapeCssValue(LUCAS_SLUG);
  const AVATAR_SRC_CSS = escapeCssValue(LUCAS_AVATAR_SRC_MARKER);
  const LUCAS_PROFILE_LINK_SELECTOR = [
    LUCAS_USERNAME ? 'a[href*="' + USERNAME_CSS + '" i]' : "",
    LUCAS_EMAIL ? 'a[href^="mailto:' + EMAIL_CSS + '" i]' : ""
  ].filter(Boolean).join(", ");
  if (!LUCAS_NAME || !LUCAS_USERNAME || !LUCAS_SLUG || !LUCAS_PROFILE_LINK_SELECTOR) return;
  const LUCAS_CONTENT_CARD_SELECTOR = [
    "article",
    '[role="article"]',
    '[data-testid="post" i]',
    '[data-testid*="post-card" i]',
    '[data-testid*="post-item" i]',
    '[data-testid="comment" i]',
    '[data-testid*="comment-card" i]',
    '[data-testid*="comment-item" i]',
    '[data-testid*="feed-item" i]',
    '[data-testid*="activity-item" i]',
    '[class*="PostItem"]',
    '[class*="PostCard"]',
    '[class*="CommentItem"]',
    '[class*="CommentCard"]',
    '[class*="FeedItem"]',
    '[class*="ActivityItem"]',
    '[class*="DiscussionItem"]',
    '[class*="ReplyItem"]'
  ].join(",");

  const previous = window.__SKOOL_CLEAN__;
  if (previous?.running && previous.version === SCRIPT_VERSION) {
    previous.refresh?.();
    return;
  }

  try {
    previous?.destroy?.();
  } catch (_) {}

  const CSS = `
${KILL_SELECTOR} {
  display: none !important;
  visibility: hidden !important;
  pointer-events: none !important;
  user-select: none !important;
}

${CLICK_BLOCK_SELECTOR},
button:has([title*="${DISPLAY_NAME_CSS}" i]),
button:has([title*="${USERNAME_CSS}" i]),
button:has(img[alt="${DISPLAY_NAME_CSS}" i]),
button:has([data-skool-clean-anonymous-avatar="1"]) {
  pointer-events: none !important;
  cursor: default !important;
}

button[data-skool-clean-block-reason="lucas-avatar-button"],
div[class*="sc-9634fac0-"]:has(button[data-skool-clean-block-reason="lucas-avatar-button"]),
div[class*="sc-9634fac0-"]:has(button [title*="${DISPLAY_NAME_CSS}" i]),
div[class*="sc-9634fac0-"]:has(button [title*="${USERNAME_CSS}" i]),
div[class*="sc-9634fac0-"]:has(button img[alt="${DISPLAY_NAME_CSS}" i]) {
  display: none !important;
  visibility: hidden !important;
  pointer-events: none !important;
  user-select: none !important;
}

a[href*="${USERNAME_CSS}" i],
a[href^="mailto:${EMAIL_CSS}" i],
input[value="${DISPLAY_NAME_CSS}" i],
[title*="${DISPLAY_NAME_CSS}" i],
[title*="${USERNAME_CSS}" i],
[data-label*="${DISPLAY_NAME_CSS}" i],
div.sc-f59dc8d1-2.eLEwbd,
div.sc-823743ce-4,
div:has(> div > a[href^="${SLUG_CSS}?"]):has(a[href="${SLUG_CSS}"]) {
  display: none !important;
  visibility: hidden !important;
  pointer-events: none !important;
}

/* Current DOM fallbacks. Semantic JavaScript matchers remain the primary rules. */
button[aria-label="Open chats"],
button.sc-131c9aea-1.jXLhms,
button.sc-4222c792-1.cCAuwd.sc-358e129-7.euMBLf,
button.sc-4222c792-1.cEBuxU.sc-9c1d898f-29.hnoRHr,
button.sc-4222c792-1.jbqntc,
button.sc-4222c792-1.gwVmuw.sc-823743ce-2.lgGwvv,
button.sc-4222c792-1.kfWhtI.sc-f366fa8b-2.bJdOiG,
div.sc-c95338fa-0.bkwoNL.sc-ac35ad85-0.cUhehw,
div.sc-c95338fa-0.bQHwCg.sc-e1481e57-0.sc-9c1d898f-19.bLBiuS.eisGwZ {
  display: none !important;
  visibility: hidden !important;
  pointer-events: none !important;
}
`;

  const BLOCKED_BUTTON_LABELS = new Map([
    ["like", "like"],
    ["liked", "like"],
    ["chat", "chat"],
    ["reply", "reply"],
    ["leave group", "leave-group"],
    ["change plan", "change-plan"],
    ["following", "following"],
    ["follow", "following"],
    ["invite", "invite"],
    ["invite people", "invite"]
  ]);

  const LEGACY_ALWAYS_HIDE_SELECTORS = [
    'div[class*="styled__MemberItemWrapper"]',
    'div[class*="styled__NotificationItemLink"]',
    'div[class*="styled__MembersListWrapper"]',
    'div.styled__UserListUser-sc-2xbhsz-1.fcMBKH',
    'div[class*="styled__ReactionWrapper"]',
    'button[class*="styled__CommentItemReplyButton"]',
    'div[class*="styled__LikesRow"]',
    'div.comment-entry-point_wrapper_JOP',
    'div[class*="comment-entry-point_wrapper_"]'
  ];

  const state = {
    running: false,
    version: SCRIPT_VERSION,
    refresh: null,
    destroy: null
  };

  let observer = null;
  let scanScheduled = false;
  let destroyed = false;
  const eventBindings = [];

  function normalizeText(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function currentHostname() {
    const hostname = location.hostname.toLowerCase();
    const isLocalFixture =
      hostname === "127.0.0.1" || hostname === "localhost" || hostname === "";
    if (isLocalFixture && window.__SKOOL_CLEAN_TEST_HOST__ === "skool.com") {
      return "skool.com";
    }
    return hostname;
  }

  function isSkoolPage() {
    const hostname = currentHostname();
    return hostname !== "files.skool.com" && (hostname === "skool.com" || hostname.endsWith(".skool.com"));
  }

  function isLoomPage() {
    const hostname = currentHostname();
    return hostname === "loom.com" || hostname.endsWith(".loom.com");
  }

  function isElement(value) {
    return value && value.nodeType === Node.ELEMENT_NODE;
  }

  function injectCSS() {
    const parent = document.head || document.documentElement;
    if (!parent) return;

    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      parent.appendChild(style);
    }
    if (style.textContent !== CSS) style.textContent = CSS;
  }

  function hideElement(element, reason) {
    if (!isElement(element)) return null;

    if (element.getAttribute(KILL_ATTRIBUTE) !== "1") {
      element.setAttribute(KILL_ATTRIBUTE, "1");
    }
    if (reason && !element.hasAttribute("data-skool-clean-reason")) {
      element.setAttribute("data-skool-clean-reason", reason);
    }
    if (!element.hidden) element.hidden = true;
    if (element.getAttribute("aria-hidden") !== "true") {
      element.setAttribute("aria-hidden", "true");
    }
    if (!element.hasAttribute("inert")) element.setAttribute("inert", "");

    if (
      element instanceof HTMLButtonElement ||
      element instanceof HTMLInputElement ||
      element instanceof HTMLSelectElement ||
      element instanceof HTMLTextAreaElement
    ) {
      if (!element.disabled) element.disabled = true;
    } else if (element.hasAttribute("tabindex") && element.tabIndex !== -1) {
      element.tabIndex = -1;
    }

    return element;
  }

  function blockClickElement(element, reason) {
    if (!isElement(element)) return null;

    if (element.getAttribute(CLICK_BLOCK_ATTRIBUTE) !== "1") {
      element.setAttribute(CLICK_BLOCK_ATTRIBUTE, "1");
    }
    if (reason && !element.hasAttribute("data-skool-clean-block-reason")) {
      element.setAttribute("data-skool-clean-block-reason", reason);
    }
    if (element.getAttribute("aria-disabled") !== "true") {
      element.setAttribute("aria-disabled", "true");
    }
    if (!element.hasAttribute("inert")) element.setAttribute("inert", "");

    if (
      element instanceof HTMLButtonElement ||
      element instanceof HTMLInputElement ||
      element instanceof HTMLSelectElement ||
      element instanceof HTMLTextAreaElement
    ) {
      if (!element.disabled) element.disabled = true;
    } else if (element.tabIndex !== -1) {
      element.tabIndex = -1;
    }

    return element;
  }

  function hasPath(svg, expectedPath) {
    if (!svg) return false;
    return Array.from(svg.querySelectorAll("path")).some(
      (path) => (path.getAttribute("d") || "").replace(/\s+/g, " ").trim() === expectedPath
    );
  }

  function isUpArrowSvg(svg) {
    return (
      svg?.matches?.('svg[viewBox="0 0 18 18"]') &&
      hasPath(svg, "M12 9L9 6L6 9") &&
      hasPath(svg, "M9 12V6")
    );
  }

  function isVoteSvg(svg) {
    if (!svg?.matches?.('svg[viewBox="0 0 40 40"]')) return false;
    return Array.from(svg.querySelectorAll("path")).some((path) =>
      (path.getAttribute("d") || "").trim().startsWith("M26.9055 11.8961")
    );
  }

  function isNotificationOffButton(button) {
    if (!button || normalizeText(button.textContent) !== "off") return false;
    const crossedChat = button.querySelector('svg[viewBox="0 0 40 38"] line');
    const chevron = button.querySelector('svg[viewBox="0 0 40 25"]');
    return Boolean(crossedChat && chevron);
  }

  function classifyButton(button) {
    if (!(button instanceof HTMLButtonElement)) return null;
    if (button.matches(KILL_SELECTOR)) {
      return button.getAttribute("data-skool-clean-reason") || "already-blocked";
    }

    const ariaLabel = normalizeText(button.getAttribute("aria-label"));
    if (ariaLabel === "open chats") return "open-chats";

    const text = normalizeText(button.textContent);
    const textReason = BLOCKED_BUTTON_LABELS.get(text);
    if (textReason) return textReason;
    if (isNotificationOffButton(button)) return "notifications-off";
    if (Array.from(button.querySelectorAll('svg[viewBox="0 0 40 40"]')).some(isVoteSvg)) {
      return "vote-control";
    }
    if (Array.from(button.querySelectorAll('svg[viewBox="0 0 18 18"]')).some(isUpArrowSvg)) {
      return "up-arrow-control";
    }
    if (
      button.matches(
        'button[data-name="CreateCommentButton"], button[aria-label^="Comment, keyboard shortcut"]'
      )
    ) {
      return "video-comment";
    }
    return null;
  }

  function findVoteGroup(button) {
    let ancestor = button?.parentElement || null;
    for (let depth = 0; ancestor && depth < 6; depth += 1, ancestor = ancestor.parentElement) {
      if (ancestor.tagName !== "DIV") continue;
      const text = normalizeText(ancestor.textContent).replace(/\s+/g, "");
      const looksLikeCount = /^\d+(?:[.,]\d+)?[kmb]?$/.test(text);
      if (!looksLikeCount) continue;
      const voteButtons = Array.from(ancestor.querySelectorAll("button")).filter((candidate) =>
        Array.from(candidate.querySelectorAll('svg[viewBox="0 0 40 40"]')).some(isVoteSvg)
      );
      if (voteButtons.length === 1) return ancestor;
    }
    return null;
  }

  function findComposerRoot(editor) {
    if (!isElement(editor)) return null;
    let ancestor = editor.parentElement;
    for (let depth = 0; ancestor && ancestor !== document.body && depth < 14; depth += 1) {
      if (ancestor.tagName === "DIV") {
        let directDropInput = null;
        try {
          directDropInput = ancestor.querySelector(
            ':scope > input[type="file"][multiple][tabindex="-1"]'
          );
        } catch (_) {}

        const hasAttachmentInput =
          directDropInput || ancestor.querySelector('input[type="file"][multiple]');
        const hasLinkButton = ancestor.querySelector('[aria-label="Add link"]');
        const hasVideoButton = ancestor.querySelector('[aria-label="Add video"]');

        if (directDropInput && hasLinkButton && hasVideoButton) return ancestor;
        if (hasAttachmentInput && hasLinkButton && hasVideoButton && depth <= 8) return ancestor;
      }
      ancestor = ancestor.parentElement;
    }
    return null;
  }

  function isLucasAvatar(image) {
    if (!(image instanceof HTMLImageElement)) return false;
    if (image.getAttribute(AVATAR_ATTRIBUTE) === "1") return true;
    const alt = normalizeText(image.getAttribute("alt"));
    const src = image.getAttribute("src") || "";
    return (
      alt === LUCAS_NAME ||
      (LUCAS_AVATAR_SRC_MARKER && src.includes(LUCAS_AVATAR_SRC_MARKER))
    );
  }

  function isLucasProfileHref(value) {
    return String(value || "").toLowerCase().includes(LUCAS_USERNAME);
  }

  function hasLucasIdentityToken(value) {
    const text = normalizeText(value);
    if (!text) return false;
    if (text.includes(LUCAS_EMAIL) || text.includes(LUCAS_USERNAME)) return true;
    return text === LUCAS_NAME || text.startsWith(`${LUCAS_NAME} `);
  }

  function isLucasDisplayName(value) {
    return normalizeText(value) === LUCAS_NAME;
  }

  function directTextContent(element) {
    if (!isElement(element)) return "";
    return Array.from(element.childNodes)
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent || "")
      .join(" ");
  }

  function elementHasLucasIdentity(element, includeText = true) {
    if (!isElement(element)) return false;

    const attributes = ["href", "title", "aria-label", "data-label", "placeholder", "value"];
    for (const attribute of attributes) {
      if (hasLucasIdentityToken(element.getAttribute(attribute))) return true;
    }
    if (
      (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) &&
      hasLucasIdentityToken(element.value)
    ) {
      return true;
    }
    return includeText && isLucasDisplayName(directTextContent(element));
  }

  function isLucasIdentityButton(button) {
    if (!(button instanceof HTMLButtonElement)) return false;
    if (isLucasDisplayName(button.textContent)) return true;
    if (button.querySelector(`[${AVATAR_ATTRIBUTE}="1"]`)) return true;

    const descendants = button.querySelectorAll(
      "[href], [title], [aria-label], [data-label], [placeholder], [value]"
    );
    return Array.from(descendants).some((element) => elementHasLucasIdentity(element, false));
  }

  function isLucasAvatarControlButton(button) {
    if (!(button instanceof HTMLButtonElement)) return false;
    if (button.querySelector(`[${AVATAR_ATTRIBUTE}="1"]`)) return true;
    return Array.from(button.querySelectorAll("[title], img[alt]")).some((element) =>
      hasLucasIdentityToken(element.getAttribute("title") || element.getAttribute("alt"))
    );
  }

  function findLucasAvatarControlRoot(button) {
    if (!(button instanceof HTMLButtonElement)) return null;

    const knownWrapper = button.closest('div[class*="sc-9634fac0-"]');
    if (knownWrapper) return knownWrapper;

    let target = button;
    let ancestor = button.parentElement;
    for (let depth = 0; ancestor && ancestor !== document.body && depth < 3; depth += 1) {
      if (ancestor.tagName !== "DIV" || ancestor.querySelectorAll("button").length !== 1) break;
      target = ancestor;
      ancestor = ancestor.parentElement;
    }
    return target;
  }

  function forceHideLucasAvatarControl(button) {
    if (!(button instanceof HTMLButtonElement)) return null;

    blockClickElement(button, "lucas-avatar-button");
    hideElement(button, "lucas-avatar-button");

    const root = findLucasAvatarControlRoot(button) || button;
    hideElement(root, "lucas-avatar-control");
    root.style.setProperty("display", "none", "important");
    root.style.setProperty("visibility", "hidden", "important");
    root.style.setProperty("pointer-events", "none", "important");
    button.style.setProperty("display", "none", "important");
    button.style.setProperty("pointer-events", "none", "important");
    return root;
  }

  function findLucasProfileCard(source) {
    if (!isElement(source)) return null;

    let ancestor = source.tagName === "DIV" ? source : source.parentElement;
    for (let depth = 0; ancestor && ancestor !== document.body && depth < 7; depth += 1) {
      if (ancestor.tagName === "DIV") {
        const profileLinks = Array.from(
          ancestor.querySelectorAll('a[href*="' + SLUG_CSS + '"]')
        );
        const hasGroupLink = profileLinks.some((link) => {
          const href = link.getAttribute("href") || "";
          return isLucasProfileHref(href) && /[?&]g=/.test(href);
        });
        const hasDirectProfileLink = profileLinks.some((link) => {
          const href = (link.getAttribute("href") || "").split(/[?#]/, 1)[0].toLowerCase();
          return href === LUCAS_SLUG || href.endsWith(LUCAS_SLUG);
        });

        if (hasGroupLink && hasDirectProfileLink) {
          let target = ancestor;
          const parent = ancestor.parentElement;
          if (
            parent?.tagName === "DIV" &&
            parent !== document.body &&
            parent.children.length === 1
          ) {
            target = parent;
          }
          return target;
        }
      }
      ancestor = ancestor.parentElement;
    }
    return null;
  }

  function hasLucasContentMedia(candidate) {
    return Array.from(candidate.querySelectorAll("img, video, iframe, audio"))
      .some((media) => !isLucasAvatar(media));
  }

  function getLucasContentBodyText(candidate) {
    const clone = candidate.cloneNode(true);
    const removableSelectors = [
      LUCAS_PROFILE_LINK_SELECTOR,
      'img[alt="' + DISPLAY_NAME_CSS + '" i]',
      LUCAS_AVATAR_SRC_MARKER ? 'img[src*="' + AVATAR_SRC_CSS + '"]' : "",
      '[' + AVATAR_ATTRIBUTE + '="1"]',
      "button",
      '[role="button"]',
      "time",
      '[aria-hidden="true"]'
    ].filter(Boolean).join(", ");
    const removable = clone.querySelectorAll(removableSelectors);
    for (const node of removable) node.remove();

    for (const node of clone.querySelectorAll("a, span, label, strong, b, em, small")) {
      if (isLucasDisplayName(node.textContent)) node.remove();
    }

    return {
      text: normalizeText(clone.textContent),
      hasParagraph: Array.from(clone.querySelectorAll("p")).some((paragraph) =>
        normalizeText(paragraph.textContent).length > 0
      )
    };
  }

  function isLucasAuthoredContentCard(candidate) {
    if (!isElement(candidate) || candidate === document.body || candidate === document.documentElement) {
      return false;
    }

    if (candidate.matches(LUCAS_CONTENT_CARD_SELECTOR)) return true;

    const controls = candidate.querySelectorAll('button, [role="button"]').length;
    const hasMedia = hasLucasContentMedia(candidate);
    const body = getLucasContentBodyText(candidate);
    const hasLongBody = body.text.length >= 12;
    const hasShortBodyWithActions = body.text.length >= 4 && controls >= 2;
    return hasMedia || body.hasParagraph || hasLongBody || hasShortBodyWithActions;
  }

  function findLucasAuthoredContentRoot(source) {
    if (!isElement(source)) return null;

    const memberCard = findLucasProfileCard(source);
    if (memberCard) return memberCard;

    let ancestor = source.parentElement;
    for (let depth = 0; ancestor && ancestor !== document.body && depth < 14; depth += 1) {
      if (
        (ancestor.tagName === "DIV" ||
          ancestor.tagName === "ARTICLE" ||
          ancestor.tagName === "LI" ||
          ancestor.tagName === "SECTION") &&
        isLucasAuthoredContentCard(ancestor)
      ) {
        return ancestor;
      }
      ancestor = ancestor.parentElement;
    }

    return null;
  }

  function findLucasIdentityTarget(source) {
    if (!isElement(source)) return null;

    const identityLink = source.closest(LUCAS_PROFILE_LINK_SELECTOR);
    if (identityLink) {
      return findLucasAuthoredContentRoot(identityLink) || identityLink;
    }

    let element = source;
    for (let depth = 0; element && element !== document.body && depth < 5; depth += 1) {
      if (elementHasLucasIdentity(element)) {
        return findLucasAuthoredContentRoot(element) || element;
      }
      element = element.parentElement;
    }
    return null;
  }

  function hideLucasIdentity() {
    const handledCards = new Set();
    const links = document.querySelectorAll(LUCAS_PROFILE_LINK_SELECTOR);
    for (const link of links) {
      const target = findLucasAuthoredContentRoot(link) || link;
      if (handledCards.has(target)) continue;
      hideElement(target, target === link ? "lucas-identity-link" : "lucas-authored-content");
      handledCards.add(target);
    }

    const attributeCandidates = document.querySelectorAll(
      "[title], [aria-label], [data-label], [placeholder], [value], input, textarea, [data-user-mention]"
    );
    for (const element of attributeCandidates) {
      if (!elementHasLucasIdentity(element, false)) continue;
      const target = findLucasAuthoredContentRoot(element) || element;
      hideElement(target, target === element ? "lucas-identity-attribute" : "lucas-authored-content");
    }

    const textCandidates = document.querySelectorAll(
      "a, span, label, strong, b, em, small, h1, h2, h3, h4, h5, h6, button"
    );
    for (const element of textCandidates) {
      if (!isLucasDisplayName(element.textContent)) continue;
      const target = findLucasAuthoredContentRoot(element) || element;
      hideElement(target, target === element ? "lucas-identity-text" : "lucas-authored-content");
    }
  }

  function findMemberOfSection(label) {
    let ancestor = label?.parentElement || null;
    for (let depth = 0; ancestor && ancestor !== document.body && depth < 5; depth += 1) {
      if (
        ancestor.tagName === "DIV" &&
        ancestor.querySelectorAll("a[href]").length >= 2 &&
        ancestor.querySelector("button")
      ) {
        return ancestor;
      }
      ancestor = ancestor.parentElement;
    }
    return label?.parentElement || label || null;
  }

  function hideMemberOfSections() {
    for (const label of document.querySelectorAll("div, span, p, h1, h2, h3, h4, h5, h6")) {
      if (normalizeText(label.textContent) !== "member of") continue;
      hideElement(findMemberOfSection(label), "member-of-section");
    }
  }

  function isMembershipSinceNoticeText(value) {
    const text = normalizeText(value);
    return /^you(?:'|’)?ve been (?:a )?(?:group )?member of .+ since .+\.?$/.test(text);
  }

  function hideMembershipSinceNotices() {
    for (const notice of document.querySelectorAll("div.sc-823743ce-4")) {
      hideElement(notice, "membership-since-notice");
    }

    for (const textElement of document.querySelectorAll("p, span")) {
      if (!isMembershipSinceNoticeText(textElement.textContent)) continue;
      const notice = textElement.closest("div.sc-823743ce-4") || textElement.closest("div");
      hideElement(notice || textElement, "membership-since-notice");
    }
  }

  function hideCurrentSkoolControls() {
    for (const button of document.querySelectorAll("button")) {
      if (isLucasAvatarControlButton(button)) {
        forceHideLucasAvatarControl(button);
      } else if (isLucasIdentityButton(button)) {
        if (hasLucasIdentityToken(button.textContent)) {
          hideElement(button, "lucas-identity-button");
        } else {
          blockClickElement(button, "lucas-avatar-button");
        }
      }

      const reason = classifyButton(button);
      if (!reason) continue;
      hideElement(button, reason);

      if (reason === "vote-control") {
        hideElement(findVoteGroup(button), "vote-control-group");
      }
    }

    for (const svg of document.querySelectorAll('svg[viewBox="0 0 18 18"]')) {
      if (!isUpArrowSvg(svg)) continue;
      const button = svg.closest("button");
      if (button && (normalizeText(button.textContent) === "" || classifyButton(button))) {
        hideElement(button, "up-arrow-control");
      } else {
        hideElement(svg.parentElement, "up-arrow-icon");
      }
    }

    for (const editor of document.querySelectorAll(
      '.skool-editor[contenteditable="true"], .tiptap.ProseMirror[contenteditable="true"]'
    )) {
      hideElement(findComposerRoot(editor), "comment-composer");
    }

    hideLucasIdentity();
    hideMemberOfSections();
    hideMembershipSinceNotices();

    for (const image of document.querySelectorAll("img")) {
      if (!isLucasAvatar(image)) continue;
      const target = findLucasAuthoredContentRoot(image) || image;
      hideElement(target, target === image ? "lucas-avatar" : "lucas-authored-content");
    }
  }

  function hideLegacySkoolControls() {
    for (const selector of LEGACY_ALWAYS_HIDE_SELECTORS) {
      for (const element of document.querySelectorAll(selector)) {
        hideElement(element, "legacy-control");
      }
    }

    for (const node of document.querySelectorAll('div[class*="styled__TypographyWrapper"]')) {
      if (normalizeText(node.textContent) !== "write something") continue;
      hideElement(
        node.closest('div[class*="styled__CardWrapper"][class*="styled__CardParent"]') ||
          node.closest('div[class*="CardWrapper"][class*="CardParent"]') ||
          node,
        "write-something"
      );
    }

    for (const element of document.querySelectorAll(
      'button[class*="styled__InviteButton"], div[class*="styled__InviteButton"]'
    )) {
      const text = normalizeText(element.textContent);
      if (!text || text === "invite" || text === "invite people") {
        hideElement(element, "invite");
      }
    }

    for (const link of document.querySelectorAll('a[href*="/-/map"], a[class*="styled__RouteTabLink"]')) {
      const href = link.getAttribute("href") || "";
      if (href.includes("/-/map") || normalizeText(link.textContent) === "map") {
        hideElement(link.closest("li") || link, "map-tab");
      }
    }

    for (const box of document.querySelectorAll('div[class*="styled__BoxWrapper"]')) {
      if (/^\d+\s+online$/i.test(normalizeText(box.textContent))) {
        hideElement(box, "online-box");
      }
    }

    for (const button of document.querySelectorAll('button[class*="styled__ButtonWrapper"]')) {
      if (button.closest('div[class*="styled__PostItemCardContent"]')) continue;
      if (button.querySelector('div[class*="styled__AvatarWrapper"] img[alt]')) {
        hideElement(button, "header-avatar");
      }
    }

    for (const button of document.querySelectorAll(
      'button[class*="styled__ChatNotificationsIconButton"]'
    )) {
      hideElement(button, "chat-notifications");
    }

    for (const row of document.querySelectorAll(
      'div[class*="styled__BoxWrapper"][class*="Row-sc-"]'
    )) {
      if (row.closest('div[class*="styled__PostItemCardContent"]')) continue;
      if (row.querySelector('a[href*="?g="] div[class*="styled__AvatarWrapper"] img[alt]')) {
        hideElement(row, "online-avatar-row");
      }
    }

    for (const item of document.querySelectorAll(
      'div[class*="styled__DropdownItem"], [role="menuitem"]'
    )) {
      if (normalizeText(item.textContent) === "report to admins") {
        hideElement(item, "report-to-admins");
      }
    }

    for (const button of document.querySelectorAll('button[class*="styled__VoteButton"]')) {
      hideElement(
        button.closest('div[class*="styled__BoxWrapper"][class*="Row-sc-"]') || button,
        "legacy-vote-control"
      );
    }

    for (const form of document.querySelectorAll('div[class*="styled__PostInputFormWrapper"]')) {
      hideElement(
        form.closest('div[class*="styled__ContentWrapper"]') ||
          form.closest('div[class*="styled__BoxWrapper"]') ||
          form,
        "legacy-comment-composer"
      );
    }
  }

  function hideLoomControls() {
    for (const button of document.querySelectorAll(
      'button[data-name="CreateCommentButton"], button[aria-label^="Comment, keyboard shortcut"]'
    )) {
      hideElement(button.closest("li") || button.closest('div[class*="css-utvy5"]') || button, "loom-comment");
    }

    for (const wrapper of document.querySelectorAll(
      'div.comment-entry-point_wrapper_JOP, div[class*="comment-entry-point_wrapper_"]'
    )) {
      hideElement(wrapper, "loom-comment-entry");
    }

    for (const panel of document.querySelectorAll('div[data-testid="comments-panel"]')) {
      hideElement(panel.closest('div[class*="in-player-right-panel"]') || panel, "loom-comments-panel");
    }

    for (const button of document.querySelectorAll("#comment-reaction-submit-button")) {
      hideElement(button, "loom-comment-submit");
    }
  }

  function scan() {
    if (destroyed) return;
    injectCSS();

    if (isSkoolPage()) {
      hideCurrentSkoolControls();
      hideLegacySkoolControls();
    }
    if (isLoomPage()) {
      hideLoomControls();
    }
  }

  function scheduleScan() {
    if (destroyed || scanScheduled) return;
    scanScheduled = true;
    queueMicrotask(() => {
      scanScheduled = false;
      scan();
    });
  }

  function findProtectedTarget(eventTarget) {
    let element = isElement(eventTarget) ? eventTarget : eventTarget?.parentElement;
    if (!element) return null;

    const marked = element.closest(`${KILL_SELECTOR}, ${CLICK_BLOCK_SELECTOR}`);
    if (marked) return marked;

    if (!isSkoolPage()) return null;

    const nestedAvatarButton = element.querySelector?.([
      'button[data-skool-clean-block-reason="lucas-avatar-button"]',
      'button:has([' + AVATAR_ATTRIBUTE + '="1"])',
      'button:has([title*="' + DISPLAY_NAME_CSS + '" i])',
      'button:has([title*="' + USERNAME_CSS + '" i])',
      'button:has(img[alt="' + DISPLAY_NAME_CSS + '" i])'
    ].join(", "));
    if (isLucasAvatarControlButton(nestedAvatarButton)) {
      return forceHideLucasAvatarControl(nestedAvatarButton);
    }

    const button = element.closest("button");
    if (isLucasAvatarControlButton(button)) {
      return forceHideLucasAvatarControl(button);
    }
    if (isLucasIdentityButton(button)) {
      if (hasLucasIdentityToken(button.textContent)) {
        return hideElement(button, "lucas-identity-button");
      }
      return blockClickElement(button, "lucas-avatar-button");
    }

    const lucasTarget = findLucasIdentityTarget(element);
    if (lucasTarget) return hideElement(lucasTarget, "lucas-identity");

    const reason = classifyButton(button);
    if (reason) {
      hideElement(button, reason);
      if (reason === "vote-control") hideElement(findVoteGroup(button), "vote-control-group");
      return button;
    }

    const arrowSvg = element.closest('svg[viewBox="0 0 18 18"]');
    if (isUpArrowSvg(arrowSvg)) {
      return hideElement(arrowSvg.closest("button") || arrowSvg.parentElement, "up-arrow-control");
    }

    const editor = element.closest(
      '.skool-editor[contenteditable="true"], .tiptap.ProseMirror[contenteditable="true"]'
    );
    if (editor) return hideElement(findComposerRoot(editor), "comment-composer");

    const avatar = element.closest("img");
    if (isLucasAvatar(avatar)) {
      const target = findLucasAuthoredContentRoot(avatar) || avatar;
      return hideElement(target, target === avatar ? "lucas-avatar" : "lucas-authored-content");
    }

    const mapLink = element.closest('a[href*="/-/map"]');
    if (mapLink) return hideElement(mapLink.closest("li") || mapLink, "map-tab");

    return null;
  }

  function blockEvent(event) {
    if (event.type === "keydown") {
      const isActivationKey = event.key === "Enter" || event.key === " " || event.code === "Space";
      if (!isActivationKey) return;
    }
    if (!findProtectedTarget(event.target)) return;

    if (event.cancelable) event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
  }

  function bindEvent(target, type, listener, options) {
    target.addEventListener(type, listener, options);
    eventBindings.push(() => target.removeEventListener(type, listener, options));
  }

  function start() {
    injectCSS();

    for (const type of [
      "pointerdown",
      "pointerup",
      "mousedown",
      "mouseup",
      "click",
      "dblclick",
      "auxclick",
      "touchstart",
      "keydown"
    ]) {
      bindEvent(window, type, blockEvent, { capture: true, passive: false });
      bindEvent(document, type, blockEvent, { capture: true, passive: false });
    }

    bindEvent(window, "pageshow", scheduleScan, true);
    bindEvent(window, "popstate", scheduleScan, true);
    bindEvent(window, "hashchange", scheduleScan, true);
    bindEvent(document, "visibilitychange", scheduleScan, true);

    observer = new MutationObserver(scheduleScan);
    observer.observe(document, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [
        "alt",
        "aria-label",
        "class",
        "data-label",
        "data-user-mention",
        "disabled",
        "href",
        "placeholder",
        "src",
        "srcset",
        "title",
        "value"
      ]
    });

    scheduleScan();
    state.running = true;
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    state.running = false;
    observer?.disconnect();
    observer = null;
    while (eventBindings.length) {
      try {
        eventBindings.pop()();
      } catch (_) {}
    }
  }

  state.refresh = scheduleScan;
  state.destroy = destroy;
  window.__SKOOL_CLEAN__ = state;

  try {
    start();
  } catch (error) {
    destroy();
    console.error("[Skool Clean] initialization failed", error);
  }
})();