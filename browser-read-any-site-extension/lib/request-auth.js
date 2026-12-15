"use strict";
const crypto = require("crypto");

function assertWebhookAuthorized(req) {
  const expectedToken = String(process.env.WEBHOOK_TOKEN || "").trim();
  if (!expectedToken) throw createAuthError("webhook_auth_not_configured", 503);

  const providedToken = getBearerToken(req);
  if (!providedToken || !timingSafeEqual(expectedToken, providedToken)) {
    throw createAuthError("unauthorized", 401);
  }
}

function getBearerToken(req) {
  const header = String(req?.headers?.authorization || "");
  const match = /^Bearer\s+(.+)$/i.exec(header);
  return String(match?.[1] || "").trim();
}

function timingSafeEqual(left, right) {
  const a = Buffer.from(String(left), "utf8");
  const b = Buffer.from(String(right), "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function createAuthError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

module.exports = { assertWebhookAuthorized };
