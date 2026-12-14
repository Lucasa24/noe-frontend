"use strict";

const { AdsPowerClient } = require("./adspower-client");
const { loadConfig, validateRuntimeConfig } = require("./config");
const { SessionManager } = require("./session-manager");
const { createServer } = require("./server");

async function main() {
  const config = loadConfig();
  validateRuntimeConfig(config);

  const adspower = new AdsPowerClient({
    baseUrl: config.apiBase,
    apiKey: config.apiKey
  });
  adspower.headless = config.headless;

  const manager = new SessionManager({
    adspower,
    allowedProfileIds: config.allowedProfileIds
  });

  const server = createServer({ manager, config });
  server.listen(config.port, config.host, () => {
    process.stdout.write(
      "SunBrowser CDP agent listening on http://" +
      config.host + ":" + config.port + "\n"
    );
  });

  if (config.autoAttachProfileId) {
    const attachPilot = async () => {
      try {
        const session = await manager.attach(config.autoAttachProfileId);
        if (!attachPilot.connectedOnce) {
          attachPilot.connectedOnce = true;
          process.stdout.write(
            "Attached to AdsPower profile " + session.profileId + " via CDP\n"
          );
        }
      } catch (error) {
        process.stderr.write(
          "Profile attach/reconnect pending: " +
          (error instanceof Error ? error.message : "unknown_error") + "\n"
        );
      }
    };

    void attachPilot();
    setInterval(attachPilot, 15000);
  }
}

main().catch((error) => {
  process.stderr.write(
    "SunBrowser CDP agent failed to start: " +
    (error instanceof Error ? error.message : "unknown_error") + "\n"
  );
  process.exitCode = 1;
});
