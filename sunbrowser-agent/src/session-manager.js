"use strict";

const { chromium } = require("playwright-core");
const { assertAllowedProfile } = require("./config");
const { inspectPage } = require("./diagnostics");

class SessionManager {
  constructor({
    adspower,
    allowedProfileIds,
    chromiumImpl = chromium
  }) {
    this.adspower = adspower;
    this.allowedProfileIds = allowedProfileIds;
    this.chromium = chromiumImpl;
    this.sessions = new Map();
    this.pending = new Map();
  }

  async attach(profileId) {
    const id = assertAllowedProfile(profileId, this.allowedProfileIds);
    const existing = this.sessions.get(id);

    if (existing && existing.connected) {
      return existing;
    }

    const pending = this.pending.get(id);
    if (pending) {
      return pending;
    }

    const attachPromise = this.attachNewSession(id);
    this.pending.set(id, attachPromise);

    try {
      return await attachPromise;
    } finally {
      if (this.pending.get(id) === attachPromise) {
        this.pending.delete(id);
      }
    }
  }

  async attachNewSession(id) {
    const endpoint = await this.adspower.ensureProfile(id);
    const browser = await this.chromium.connectOverCDP(endpoint, { timeout: 30000 });
    const contexts = browser.contexts();

    if (!contexts.length) {
      throw new Error("sunbrowser_has_no_default_context");
    }

    const session = {
      profileId: id,
      browser,
      context: contexts[0],
      connected: true,
      connectedAt: new Date().toISOString()
    };

    browser.on("disconnected", () => {
      session.connected = false;
      if (this.sessions.get(id) === session) {
        this.sessions.delete(id);
      }
    });

    this.sessions.set(id, session);
    return session;
  }

  async inspectProfile(profileId) {
    const session = await this.attach(profileId);
    const pages = session.context.pages();
    const results = [];

    for (const page of pages) {
      try {
        const diagnostic = await inspectPage(page);
        results.push({
          ...(diagnostic.inspected
            ? { title: String(await page.title().catch(() => "")).slice(0, 200) }
            : {}),
          ...diagnostic
        });
      } catch (error) {
        results.push({
          url: "",
          inspected: false,
          reason: "page_inspection_failed",
          error: error instanceof Error ? error.message : "unknown_error"
        });
      }
    }

    return {
      profileId: session.profileId,
      browser: "AdsPower SunBrowser",
      transport: "Chrome DevTools Protocol",
      readOnly: true,
      connectedAt: session.connectedAt,
      inspectedAt: new Date().toISOString(),
      pageCount: pages.length,
      pages: results
    };
  }

  status() {
    return {
      attachedProfiles: Array.from(this.sessions.values())
        .filter((session) => session.connected)
        .map((session) => ({
          profileId: session.profileId,
          connectedAt: session.connectedAt,
          pageCount: session.context.pages().length
        }))
    };
  }
}

module.exports = { SessionManager };
