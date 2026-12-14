"use strict";

const DEFAULT_PROFILE_ID = "k1a6mcfc";
const DEFAULT_POLICY_ID = "jncbkkimmoapjemleedmklnlgiioiffj";

function parseList(value) {
  return Array.from(new Set(
    String(value || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  ));
}

function loadConfig(env = process.env) {
  const apiBase = new URL(env.ADSPOWER_API_BASE || "http://127.0.0.1:50325");

  if (apiBase.protocol !== "http:" || !["127.0.0.1", "localhost"].includes(apiBase.hostname)) {
    throw new Error("adspower_api_must_use_local_loopback");
  }

  const allowedProfileIds = parseList(env.ALLOWED_PROFILE_IDS || DEFAULT_PROFILE_ID);
  const autoAttachProfileId = String(
    env.AUTO_ATTACH_PROFILE_ID === undefined
      ? DEFAULT_PROFILE_ID
      : env.AUTO_ATTACH_PROFILE_ID
  ).trim() || null;

  if (autoAttachProfileId && !allowedProfileIds.includes(autoAttachProfileId)) {
    throw new Error("auto_attach_profile_not_allowlisted");
  }

  return {
    apiBase: apiBase.toString().replace(/\/$/, ""),
    apiKey: String(env.ADSPOWER_API_KEY || "").trim(),
    headless: String(env.ADSPOWER_HEADLESS || "1") !== "0",
    allowedProfileIds,
    autoAttachProfileId,
    policyId: String(env.BROWSER_READ_POLICY_ID || DEFAULT_POLICY_ID).trim(),
    host: String(env.AGENT_HOST || "127.0.0.1").trim(),
    port: Number(env.AGENT_PORT || 8787),
    agentToken: String(env.AGENT_TOKEN || "").trim()
  };
}

function validateRuntimeConfig(config) {
  if (!config.apiKey) {
    throw new Error("missing_ADSPOWER_API_KEY");
  }

  if (
    config.agentToken.length < 32 ||
    config.agentToken.startsWith("replace-with-")
  ) {
    throw new Error("AGENT_TOKEN_must_be_a_real_secret_of_at_least_32_characters");
  }

  if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) {
    throw new Error("invalid_AGENT_PORT");
  }

  if (config.host !== "127.0.0.1" && config.host !== "localhost") {
    throw new Error("agent_host_must_use_loopback");
  }

  if (config.allowedProfileIds.length === 0) {
    throw new Error("empty_profile_allowlist");
  }
}

function assertAllowedProfile(profileId, allowedProfileIds) {
  const normalized = String(profileId || "").trim();

  if (!normalized || !allowedProfileIds.includes(normalized)) {
    const error = new Error("profile_not_allowlisted");
    error.statusCode = 403;
    throw error;
  }

  return normalized;
}

module.exports = {
  DEFAULT_POLICY_ID,
  DEFAULT_PROFILE_ID,
  assertAllowedProfile,
  loadConfig,
  parseList,
  validateRuntimeConfig
};
