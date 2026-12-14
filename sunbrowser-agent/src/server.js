"use strict";

const http = require("node:http");
const { timingSafeEqual } = require("node:crypto");
const { assertAllowedProfile } = require("./config");

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function isAuthorized(req, expectedToken) {
  const header = String(req.headers.authorization || "");
  if (!header.startsWith("Bearer ")) return false;

  const provided = Buffer.from(header.slice(7).trim());
  const expected = Buffer.from(expectedToken);

  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

function createServer({ manager, config, startedAt = Date.now() }) {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");

    if (req.method === "GET" && url.pathname === "/health") {
      sendJson(res, 200, {
        ok: true,
        service: "sunbrowser-cdp-agent",
        uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
        browserEngine: "AdsPower SunBrowser",
        transport: "CDP",
        allowedProfileCount: config.allowedProfileIds.length
      });
      return;
    }

    if (!isAuthorized(req, config.agentToken)) {
      sendJson(res, 401, { ok: false, error: "unauthorized" });
      return;
    }

    if (req.method === "GET" && url.pathname === "/v1/status") {
      sendJson(res, 200, { ok: true, ...manager.status() });
      return;
    }

    const match = url.pathname.match(/^\/v1\/profiles\/([^/]+)\/(attach|inspect)$/);
    if (req.method === "POST" && match) {
      try {
        const profileId = decodeURIComponent(match[1]);
        assertAllowedProfile(profileId, config.allowedProfileIds);

        if (match[2] === "attach") {
          const session = await manager.attach(profileId);
          sendJson(res, 200, {
            ok: true,
            profileId: session.profileId,
            connectedAt: session.connectedAt,
            browser: "AdsPower SunBrowser",
            transport: "Chrome DevTools Protocol"
          });
          return;
        }

        const result = await manager.inspectProfile(profileId);
        sendJson(res, 200, { ok: true, result });
        return;
      } catch (error) {
        sendJson(res, Number(error?.statusCode || 500), {
          ok: false,
          error: error instanceof Error ? error.message : "agent_request_failed"
        });
        return;
      }
    }

    sendJson(res, 404, { ok: false, error: "not_found" });
  });
}

module.exports = { createServer, isAuthorized };
