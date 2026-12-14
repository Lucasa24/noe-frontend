"use strict";

const SKOOL_HOSTS = new Set(["www.skool.com", "files.skool.com"]);

function parseSafeUrl(rawUrl) {
  try {
    const url = new URL(String(rawUrl || ""));
    return {
      origin: url.origin,
      pathname: url.pathname,
      safe: url.origin + url.pathname
    };
  } catch (_error) {
    return { origin: "", pathname: "", safe: "" };
  }
}

function isSkoolUrl(rawUrl) {
  const parsed = parseSafeUrl(rawUrl);
  if (!parsed.origin) return false;

  try {
    return SKOOL_HOSTS.has(new URL(parsed.origin).hostname);
  } catch (_error) {
    return false;
  }
}

function sanitizeUrl(rawUrl) {
  return parseSafeUrl(rawUrl).safe;
}

async function inspectPage(page) {
  const rawUrl = page.url();
  const safeUrl = sanitizeUrl(rawUrl);

  if (!isSkoolUrl(rawUrl)) {
    return {
      url: safeUrl,
      inspected: false,
      reason: "outside_skool_scope"
    };
  }

  const snapshot = await page.evaluate(() => {
    const cleanText = (element) => String(
      element.innerText ||
      element.getAttribute("aria-label") ||
      element.getAttribute("title") ||
      ""
    ).replace(/\s+/g, " ").trim().slice(0, 140);

    const classNames = (element) => Array.from(element.classList || []).slice(0, 8);

    const collect = (selector, limit = 80) => Array.from(
      document.querySelectorAll(selector)
    ).slice(0, limit).map((element) => ({
      tag: element.tagName.toLowerCase(),
      text: cleanText(element),
      ariaLabel: String(element.getAttribute("aria-label") || "").slice(0, 140),
      title: String(element.getAttribute("title") || "").slice(0, 140),
      role: String(element.getAttribute("role") || "").slice(0, 60),
      classes: classNames(element)
    }));

    const links = Array.from(document.querySelectorAll("a[href]"))
      .slice(0, 100)
      .map((element) => {
        let href = "";
        try {
          const url = new URL(element.href, location.href);
          href = url.origin + url.pathname;
        } catch (_error) {
          href = "";
        }

        return {
          text: cleanText(element),
          href,
          ariaLabel: String(element.getAttribute("aria-label") || "").slice(0, 140),
          classes: classNames(element)
        };
      });

    return {
      title: String(document.title || "").slice(0, 200),
      readyState: document.readyState,
      headings: collect("h1,h2,h3", 60),
      buttons: collect("button,[role='button']", 100),
      links,
      navigationCount: document.querySelectorAll("nav,[role='navigation']").length,
      dialogCount: document.querySelectorAll("[role='dialog'],dialog").length,
      menuCount: document.querySelectorAll("[role='menu'],[role='menuitem']").length,
      formCount: document.forms.length,
      inputCount: document.querySelectorAll("input,textarea,select").length,
      landmarkCounts: {
        main: document.querySelectorAll("main,[role='main']").length,
        header: document.querySelectorAll("header,[role='banner']").length,
        footer: document.querySelectorAll("footer,[role='contentinfo']").length,
        aside: document.querySelectorAll("aside,[role='complementary']").length
      }
    };
  });

  return {
    url: safeUrl,
    inspected: true,
    snapshot
  };
}

module.exports = {
  SKOOL_HOSTS,
  inspectPage,
  isSkoolUrl,
  parseSafeUrl,
  sanitizeUrl
};
