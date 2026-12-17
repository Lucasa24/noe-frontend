"use strict";

// Tab state is local to the browser profile. The server only enforces the code pause.
const DIRECT_IDS = new Set(["icbfelnhpolnnlcamcmkadkdkmngdepa", "ebfndfgcpnomfmbnpfhnghbemgogoehl"]);
const COMBO_ID = "miipjameglmiodjjgghegcidmkiefmlg";
const CONTENT = "rhawk-pro";
const isDirect = id => DIRECT_IDS.has(String(id || "").trim());
const isProtected = (id, key) => isDirect(id) || String(key || "").trim() === CONTENT;
const canCheck = id => isDirect(id) || id === COMBO_ID;

const PAUSED = Object.freeze({ blocked: true, recent: false, message: "RHAWK.pro — acesso pausado por segurança" });
// For older clients, never interpret a stale report as an open tab.
function notice() { return PAUSED; }

function protectConfig(id, config) {
  if (!canCheck(id)) return config;
  const status = PAUSED;
  const items = Array.isArray(config.accessContents) ? config.accessContents : [];
  const entry = { key: CONTENT, label: status.message, available: false, recipients: [], url: "", urls: [] };
  return {
    ...config,
    rhawkSafety: status,
    accessContents: isDirect(id) ? [entry] : items.map(item => item.key === CONTENT ? entry : item)
  };
}
module.exports = { isDirect, isProtected, canCheck, notice, protectConfig };
