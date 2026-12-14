"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { AdsPowerClient } = require("../src/adspower-client");

test("reuses an active SunBrowser CDP endpoint without starting another profile", async () => {
  const calls = [];
  const client = new AdsPowerClient({
    baseUrl: "http://127.0.0.1:50325",
    apiKey: "test-key",
    minIntervalMs: 0,
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({
          code: 0,
          data: {
            status: "Active",
            ws: { puppeteer: "ws://127.0.0.1:9222/devtools/browser/test" }
          }
        })
      };
    }
  });

  const endpoint = await client.ensureProfile("k1a6mcfc");

  assert.equal(endpoint, "ws://127.0.0.1:9222/devtools/browser/test");
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /api\/v1\/browser\/active/);
  assert.equal(calls[0].options.headers.Authorization, "Bearer test-key");
});

test("starts an inactive profile through AdsPower Browser Profile V2", async () => {
  const calls = [];
  const client = new AdsPowerClient({
    baseUrl: "http://127.0.0.1:50325",
    apiKey: "test-key",
    minIntervalMs: 0,
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      if (url.includes("/api/v1/browser/active")) {
        return {
          ok: true,
          json: async () => ({ code: 0, data: { status: "Inactive" } })
        };
      }

      return {
        ok: true,
        json: async () => ({
          code: 0,
          data: {
            ws: { puppeteer: "ws://127.0.0.1:9333/devtools/browser/new" }
          }
        })
      };
    }
  });
  client.headless = true;

  const endpoint = await client.ensureProfile("k1a6mcfc");
  const startCall = calls.find((call) => call.url.includes("/api/v2/browser-profile/start"));

  assert.equal(endpoint, "ws://127.0.0.1:9333/devtools/browser/new");
  assert.ok(startCall);
  assert.deepEqual(JSON.parse(startCall.options.body), {
    profile_id: "k1a6mcfc",
    headless: "1",
    last_opened_tabs: "1",
    proxy_detection: "0",
    cdp_mask: "1"
  });
});

test("rejects a successful API response without a CDP endpoint", async () => {
  const client = new AdsPowerClient({
    baseUrl: "http://127.0.0.1:50325",
    apiKey: "test-key",
    minIntervalMs: 0,
    fetchImpl: async () => ({
      ok: true,
      json: async () => ({ code: 0, data: { status: "Active", ws: {} } })
    })
  });

  await assert.rejects(client.getActiveProfile("k1a6mcfc"), /missing_cdp_endpoint/);
});
