"use strict";

// An observation can only reinforce a denial. Silence, an expired observation or
// a storage outage cannot establish that the external RHAWK account is free.
const DIRECT_IDS = new Set(["icbfelnhpolnnlcamcmkadkdkmngdepa", "ebfndfgcpnomfmbnpfhnghbemgogoehl"]);
const COMBO_ID = "miipjameglmiodjjgghegcidmkiefmlg";
const CONTENT = "rhawk-pro";
const isDirect = id => DIRECT_IDS.has(String(id || "").trim());
const isProtected = (id, key) => isDirect(id) || String(key || "").trim() === CONTENT;
const canCheck = id => isDirect(id) || id === COMBO_ID;

const PAUSED = Object.freeze({ blocked: true, recent: false, message: "RHAWK.pro — acesso pausado por segurança" });
const RECENT = Object.freeze({ blocked: true, recent: true, message: "RHAWK.pro — atividade recente no Browser Read. Novo acesso bloqueado" });

// Store a single server timestamp, never a user, URL, browsing history or code.
// Reports are advisory only; a browser is not an authority for issuing access.
async function notice(id, report = false) {
  if (!canCheck(id) || !process.env.WEBHOOK_TOKEN) return PAUSED;
  try {
    const storage = require("./billing-state");
    if (!storage.isBillingStorageAvailable()) return PAUSED;
    const db = storage.getPool();
    if (report) {
      await db.query(`CREATE TABLE IF NOT EXISTS public.browser_read_rhawk_notice (
        singleton boolean PRIMARY KEY CHECK (singleton), observed_at timestamptz NOT NULL
      )`);
      await db.query(`INSERT INTO public.browser_read_rhawk_notice VALUES (true, clock_timestamp())
        ON CONFLICT (singleton) DO UPDATE SET observed_at =
        GREATEST(browser_read_rhawk_notice.observed_at, EXCLUDED.observed_at)`);
      return RECENT;
    }
    const exists = await db.query("SELECT to_regclass('public.browser_read_rhawk_notice') AS present");
    if (!exists.rows[0]?.present) return PAUSED;
    const result = await db.query(`SELECT observed_at > clock_timestamp() - interval '2 minutes' AS recent
      FROM public.browser_read_rhawk_notice WHERE singleton`);
    return result.rows[0]?.recent === true ? RECENT : PAUSED;
  } catch {
    return PAUSED;
  }
}

async function protectConfig(id, config) {
  if (!canCheck(id)) return config;
  const status = await notice(id);
  const items = Array.isArray(config.accessContents) ? config.accessContents : [];
  const entry = { key: CONTENT, label: status.message, available: false, recipients: [], url: "", urls: [] };
  return {
    ...config,
    rhawkSafety: status,
    accessContents: isDirect(id) ? [entry] : items.map(item => item.key === CONTENT ? entry : item)
  };
}
module.exports = { isDirect, isProtected, canCheck, notice, protectConfig };
