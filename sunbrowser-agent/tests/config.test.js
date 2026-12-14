"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const {
  assertAllowedProfile,
  loadConfig,
  validateRuntimeConfig
} = require("../src/config");

test("pilot defaults to the known Skool profile and policy identity", () => {
  const config = loadConfig({
    ADSPOWER_API_KEY: "test-api-key",
    AGENT_TOKEN: "a".repeat(40)
  });

  assert.deepEqual(config.allowedProfileIds, ["k1a6mcfc"]);
  assert.equal(config.autoAttachProfileId, "k1a6mcfc");
  assert.equal(config.policyId, "jncbkkimmoapjemleedmklnlgiioiffj");
  validateRuntimeConfig(config);
});

test("agent rejects a public AdsPower API address", () => {
  assert.throws(
    () => loadConfig({
      ADSPOWER_API_BASE: "http://203.0.113.10:50325",
      ADSPOWER_API_KEY: "test",
      AGENT_TOKEN: "a".repeat(40)
    }),
    /adspower_api_must_use_local_loopback/
  );
});

test("only allowlisted AdsPower profiles can be attached", () => {
  assert.equal(assertAllowedProfile("k1a6mcfc", ["k1a6mcfc"]), "k1a6mcfc");
  assert.throws(
    () => assertAllowedProfile("another-profile", ["k1a6mcfc"]),
    /profile_not_allowlisted/
  );
});

test("agent token and listener must be configured safely", () => {
  const config = loadConfig({
    ADSPOWER_API_KEY: "test",
    AGENT_TOKEN: "short",
    AGENT_HOST: "0.0.0.0"
  });

  assert.throws(
    () => validateRuntimeConfig(config),
    /AGENT_TOKEN_must_be_a_real_secret/
  );
});

test("rejects the public example token even when it is long enough", () => {
  const config = loadConfig({
    ADSPOWER_API_KEY: "test",
    AGENT_TOKEN: "replace-with-at-least-32-random-characters"
  });

  assert.throws(
    () => validateRuntimeConfig(config),
    /AGENT_TOKEN_must_be_a_real_secret/
  );
});
