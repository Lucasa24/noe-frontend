"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { SessionManager } = require("../src/session-manager");

function makeBrowser(pages) {
  const context = { pages: () => pages };
  return {
    contexts: () => [context],
    on() {}
  };
}

test("concurrent attach requests share one AdsPower launch and CDP connection", async () => {
  let ensureCalls = 0;
  let connectCalls = 0;
  const browser = makeBrowser([]);

  const manager = new SessionManager({
    adspower: {
      ensureProfile: async () => {
        ensureCalls += 1;
        await new Promise((resolve) => setTimeout(resolve, 10));
        return "ws://127.0.0.1:9222/devtools/browser/test";
      }
    },
    allowedProfileIds: ["k1a6mcfc"],
    chromiumImpl: {
      connectOverCDP: async () => {
        connectCalls += 1;
        return browser;
      }
    }
  });

  const [first, second] = await Promise.all([
    manager.attach("k1a6mcfc"),
    manager.attach("k1a6mcfc")
  ]);

  assert.equal(first, second);
  assert.equal(ensureCalls, 1);
  assert.equal(connectCalls, 1);
});

test("inspection reads Skool tabs only and omits titles from unrelated tabs", async () => {
  const skoolPage = {
    url: () => "https://www.skool.com/z4-clients/classroom/example?md=private",
    title: async () => "Skool classroom",
    evaluate: async () => ({
      title: "Skool classroom",
      readyState: "complete",
      headings: [],
      buttons: [],
      links: [],
      navigationCount: 1,
      dialogCount: 0,
      menuCount: 0,
      formCount: 0,
      inputCount: 0,
      landmarkCounts: { main: 1, header: 1, footer: 0, aside: 0 }
    })
  };
  const unrelatedPage = {
    url: () => "https://mail.google.com/mail/u/0/#inbox",
    title: async () => {
      throw new Error("unrelated title must not be read");
    },
    evaluate: async () => {
      throw new Error("unrelated page must not be inspected");
    }
  };

  const manager = new SessionManager({
    adspower: {
      ensureProfile: async () => "ws://127.0.0.1:9222/devtools/browser/test"
    },
    allowedProfileIds: ["k1a6mcfc"],
    chromiumImpl: {
      connectOverCDP: async () => makeBrowser([skoolPage, unrelatedPage])
    }
  });

  const result = await manager.inspectProfile("k1a6mcfc");

  assert.equal(result.readOnly, true);
  assert.equal(result.pageCount, 2);
  assert.equal(result.pages[0].title, "Skool classroom");
  assert.equal(result.pages[0].url, "https://www.skool.com/z4-clients/classroom/example");
  assert.equal(result.pages[0].inspected, true);
  assert.equal(result.pages[1].inspected, false);
  assert.equal(result.pages[1].reason, "outside_skool_scope");
  assert.equal(Object.hasOwn(result.pages[1], "title"), false);
});

test("session manager rejects profiles outside the pilot allowlist", async () => {
  const manager = new SessionManager({
    adspower: { ensureProfile: async () => "ws://127.0.0.1:9222/devtools/browser/test" },
    allowedProfileIds: ["k1a6mcfc"],
    chromiumImpl: { connectOverCDP: async () => makeBrowser([]) }
  });

  await assert.rejects(manager.attach("other-profile"), /profile_not_allowlisted/);
});
