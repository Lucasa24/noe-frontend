"use strict";

// This module is used only in extension pages. No storage, messaging or network.
const rhawkTabs = (() => {
  const origins = ["*://*.rhawk.pro/*"];
  const unknown = "Não foi possível consultar as abas deste perfil.";
  function matches(tab) {
    try {
      const url = new URL(tab.url);
      const host = url.hostname.toLowerCase();
      return (url.protocol === "https:" || url.protocol === "http:") &&
        (host === "rhawk.pro" || host.endsWith(".rhawk.pro")) &&
        Boolean(tab.incognito) === Boolean(chrome.extension?.inIncognitoContext);
    } catch {
      return false;
    }
  }
  async function read() {
    try {
      // Chromium ignores a URL filter if the relevant permission is missing.
      if (!(await chrome.permissions.contains({origins})) &&
          !(await chrome.permissions.contains({permissions: ["tabs"]}))) return null;
      const tabs = await chrome.tabs.query({url: origins});
      if (!Array.isArray(tabs)) return null;
      if (tabs.some(matches)) return true;
      if (tabs.some(tab => !tab.url)) return null;
      return false;
    } catch {
      return null;
    }
  }
  function label(open) {
    if (open === true) return "RHAWK.pro aberto neste perfil.";
    if (open === false) return "Nenhuma aba do RHAWK.pro aberta neste perfil.";
    return unknown;
  }
  function watch(render) {
    let sequence = 0;
    let stopped = false;
    async function refresh() {
      const request = ++sequence;
      const open = await read();
      if (!stopped && sequence === request) render(open);
    }
    function updated(id, change) {
      if ("url" in change || change.status === "complete" || "discarded" in change) void refresh();
    }
    const listeners = [
      [chrome.tabs.onCreated, refresh], [chrome.tabs.onRemoved, refresh],
      [chrome.tabs.onReplaced, refresh], [chrome.tabs.onUpdated, updated],
      [chrome.permissions.onAdded, refresh], [chrome.permissions.onRemoved, refresh]
    ];
    for (const [event, listener] of listeners) event?.addListener(listener);
    void refresh();
    return () => {
      stopped = true;
      for (const [event, listener] of listeners) event?.removeListener(listener);
    };
  }
  return Object.freeze({read, label, watch});
})();
