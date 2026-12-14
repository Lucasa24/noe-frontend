"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { createServer } = require("../src/server");

test("agent status and inspect endpoints require a bearer token", async (t) => {
  const config = {
    agentToken: "t".repeat(40),
    allowedProfileIds: ["k1a6mcfc"]
  };
  const manager = {
    status: () => ({ attachedProfiles: [] }),
    attach: async (profileId) => ({
      profileId,
      connectedAt: "2026-12-14T00:00:00.000Z"
    }),
    inspectProfile: async (profileId) => ({ profileId, readOnly: true, pages: [] })
  };
  const server = createServer({ manager, config });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const address = server.address();
  const baseUrl = "http://127.0.0.1:" + address.port;

  const denied = await fetch(baseUrl + "/v1/status");
  assert.equal(denied.status, 401);

  const allowed = await fetch(baseUrl + "/v1/status", {
    headers: { Authorization: "Bearer " + config.agentToken }
  });
  assert.equal(allowed.status, 200);
  assert.deepEqual(await allowed.json(), { ok: true, attachedProfiles: [] });

  const inspect = await fetch(baseUrl + "/v1/profiles/k1a6mcfc/inspect", {
    method: "POST",
    headers: { Authorization: "Bearer " + config.agentToken }
  });
  assert.equal(inspect.status, 200);
  assert.equal((await inspect.json()).result.readOnly, true);

  const deniedProfile = await fetch(baseUrl + "/v1/profiles/not-allowed/inspect", {
    method: "POST",
    headers: { Authorization: "Bearer " + config.agentToken }
  });
  assert.equal(deniedProfile.status, 403);
});
