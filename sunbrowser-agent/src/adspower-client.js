"use strict";

class AdsPowerClient {
  constructor({
    baseUrl,
    apiKey,
    fetchImpl = fetch,
    minIntervalMs = 1000
  }) {
    this.baseUrl = String(baseUrl || "").replace(/\/$/, "");
    this.apiKey = String(apiKey || "").trim();
    this.fetchImpl = fetchImpl;
    this.minIntervalMs = Math.max(0, Number(minIntervalMs) || 0);
    this.lastRequestAt = 0;
    this.queue = Promise.resolve();
    this.headless = true;

    if (!this.baseUrl || !this.apiKey) {
      throw new Error("missing_adspower_client_configuration");
    }
  }

  request(path, options = {}) {
    const run = async () => {
      const waitMs = Math.max(0, this.lastRequestAt + this.minIntervalMs - Date.now());
      if (waitMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, waitMs));
      }

      this.lastRequestAt = Date.now();

      const response = await this.fetchImpl(this.baseUrl + path, {
        method: options.method || "GET",
        headers: {
          Authorization: "Bearer " + this.apiKey,
          ...(options.body ? { "Content-Type": "application/json" } : {})
        },
        ...(options.body ? { body: JSON.stringify(options.body) } : {}),
        signal: AbortSignal.timeout(20000)
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error("adspower_http_" + response.status);
      }

      if (!payload || payload.code !== 0) {
        throw new Error("adspower_api_error:" + String(payload?.msg || "unknown"));
      }

      return payload.data || {};
    };

    const task = this.queue.then(run, run);
    this.queue = task.catch(() => {});
    return task;
  }

  async getActiveProfile(profileId) {
    const data = await this.request(
      "/api/v1/browser/active?user_id=" + encodeURIComponent(profileId)
    );

    if (String(data.status || "").toLowerCase() !== "active") {
      return null;
    }

    const endpoint = String(data.ws?.puppeteer || "").trim();
    if (!endpoint.startsWith("ws://") && !endpoint.startsWith("wss://")) {
      throw new Error("adspower_active_profile_missing_cdp_endpoint");
    }

    return endpoint;
  }

  async startProfile(profileId) {
    const data = await this.request("/api/v2/browser-profile/start", {
      method: "POST",
      body: {
        profile_id: profileId,
        headless: this.headless ? "1" : "0",
        last_opened_tabs: "1",
        proxy_detection: "0",
        cdp_mask: "1"
      }
    });

    const endpoint = String(data.ws?.puppeteer || "").trim();
    if (!endpoint.startsWith("ws://") && !endpoint.startsWith("wss://")) {
      throw new Error("adspower_start_missing_cdp_endpoint");
    }

    return endpoint;
  }

  async ensureProfile(profileId) {
    const activeEndpoint = await this.getActiveProfile(profileId);
    if (activeEndpoint) {
      return activeEndpoint;
    }

    try {
      return await this.startProfile(profileId);
    } catch (startError) {
      const endpointAfterStart = await this.getActiveProfile(profileId).catch(() => null);
      if (endpointAfterStart) {
        return endpointAfterStart;
      }
      throw startError;
    }
  }
}

module.exports = { AdsPowerClient };
