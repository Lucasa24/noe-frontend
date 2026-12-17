(() => {
  const elements = {
    description: document.querySelector("#description"),
    input: document.querySelector("#code-input"),
    submitButton: document.querySelector("#submit-action"),
    reloadButton: document.querySelector("#reload-extension"),
    companionReloadButton: document.querySelector("#reload-companion-extension"),
    coursesDvdPermissionButton: document.querySelector("#courses-dvd-permission"),
    coursesDvdPermissionHelp: document.querySelector("#courses-dvd-permission-help"),
    autonextPermissionButton: document.querySelector("#autonext-permission"),
    autonextPermissionHelp: document.querySelector("#autonext-permission-help"),
    recipientPicker: document.querySelector("#recipient-picker"),
    status: document.querySelector("#status"),
    postUnlock: document.querySelector("#post-unlock"),
    pendingOverlay: document.querySelector("#pending-overlay")
  };
  let permissionPollId = null;
  let contentPickerReady = false;
  let accessContents = [];
  let contentConfigError = "";
  let contentQuery = "";
  let recipientQuery = "";
  let selectedContentKey = "";
  let contentPickerListenersAttached = false;
  let currentExtensionId = "";
  let pixPollingId = null;
  let clearedPendingProfileKeys = new Set();
  let pendingProfileClearanceExpiresAt = new Map();
  let pendingProfiles = {};

  const PENDING_PROFILES = {
    Agent: {
      email: "internetmoneyxtratosferic@gmail.com",
      renewalDate: "2026-07-25"
    },
    Jen: {
      email: "jennepherlopes@gmail.com",
      renewalDate: "2026-08-15",
      monthlyPrice: "R$ 47,00",
      chargeAmountCents: 4700
    },
    Andressa: {
      email: "andressamichaelsen16@gmail.com",
      renewalDate: "2026-08-16",
      monthlyPrice: "R$ 47,00",
      chargeAmountCents: 4700
    }
  };

  const DEFAULT_PENDING_CONFIG = {
    monthlyPrice: "R$ 9,00",
    chargeAmountCents: 900,
    supportEmail: "caixa@mentorxlab.com",
    supportWhatsApp: "http://wa.me/5591984272483?text=Ol%C3%A1,%20gostaria%20de%20consultar%20as%20op%C3%A7%C3%B5es%20de%20parcelamento%20do%20Plano%20D.....V.....D%205"
  };

  const RENEWAL_CLEARANCES_KEY = "renewalClearances";
  const EXTENSION_CONFIG_CACHE_KEY = "extensionConfigCache";
  const STARTUP_REMOTE_REFRESH_KEY = "startupRemoteDataRefresh";
  const MESSAGE_RESPONSE_TIMEOUT_MS = 30000;
  const ACADEMY_PASS_BROWSER_READ_ID = "njnehniaiehecdplafcbkdhhmjjcojfe";
  const ACADEMY_PASS_CLEAN_EXTENSION_ID = "papoapfhfciiaaadmmondbdkfhgilbki";
  const FLOWGRAMMERS_BROWSER_READ_ID = "bioajcjmagbibhnleajecienfednodib";
  const FLOWGRAMMERS_CLEAN_EXTENSION_ID = "jfhemgkfbncejpdbhnhnhmhfdhdgnmpf";
  const SKOOL_BROWSER_READ_ID = "jncbkkimmoapjemleedmklnlgiioiffj";
  const SKOOL_CLEAN_EXTENSION_ID = "ooiblmcdghfoadkjeinadlkdkefejioc";
  const SHARED_BROWSER_READ_IDS = new Set([
    "nicnjmokndbjnpjlikgmnfkihkklobce",
    "nfnpblbakohfcnkngbimljiehklmdcmk",
    "miipjameglmiodjjgghegcidmkiefmlg"
  ]);
  const COURSES_DVD_EXTENSION_ID = "jamchgcokehlhclhjgooeihlhnoblmji";
  const AUTONEXT_EXTENSION_ID = "ajbahhfleppkggefflekfencifmodjed";
  const EDU_LED_EXTENSION_ID = "kboehlnbpllkohfhcacjpjpgkbiaebmh";
  const DTC_EXPERIENCE_CONTENT_KEY = "dtc-experience";
  const AUTONEXT_CONTENT_KEY = "comunidade-autonext-vibestack";
  const COMBO_VITALICIO_CONTENT_KEY = "combo-vitalicio-leandro-ladeira";
  const EDU_LED_CONTENT_KEY = "edu-led-growth";

  const RHAWK_KEY = "rhawk-pro";
  const RHAWK_NOTICE = "O acesso ao RHAWK.pro está pausado por segurança. Nenhum código será enviado.";
  let stopTabCheck;
  function stopRhawkWatch() {
    stopTabCheck?.();
    stopTabCheck = undefined;
  }

  function showRhawkNotice() {
    const picker = elements.recipientPicker;
    if (!picker) return;
    picker.innerHTML = `
      <button id="content-back" class="content-back-button" type="button">← Voltar aos conteúdos</button>
      <p role="status" aria-live="polite" id="rhawk-notice">Consultando as abas deste perfil…</p>
    `;
    attachContentPickerListeners(picker);
    picker.style.display = "block";
    if (elements.input) elements.input.disabled = true;
    if (elements.submitButton) elements.submitButton.disabled = true;
    updateStatus("O envio de códigos para o RHAWK.pro está suspenso.");
    const notice = picker.querySelector("#rhawk-notice");
    stopRhawkWatch();
    stopTabCheck = rhawkTabs.watch(open => {
      if (notice?.isConnected) notice.textContent = rhawkTabs.label(open);
    });
  }

  init().catch((error) => {
    updateStatus(`Falha ao iniciar o bloqueio: ${error.message}`);
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") {
      return;
    }

    if (changes.lockState) {
      void refreshLockState();
    }

    if (changes[STARTUP_REMOTE_REFRESH_KEY]) {
      void refreshAfterStartupRemoteData();
    }
  });

  elements.submitButton?.addEventListener("click", () => {
    void handleSubmitCode();
  });

  elements.input?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();
    void handleSubmitCode();
  });

  elements.reloadButton?.addEventListener("click", () => {
    void handleReloadExtension();
  });

  elements.companionReloadButton?.addEventListener("click", () => {
    void handleReloadCompanionExtension();
  });

  elements.coursesDvdPermissionButton?.addEventListener("click", () => {
    void handleCoursesDvdPermission();
  });

  elements.autonextPermissionButton?.addEventListener("click", () => {
    void handleAutonextPermission();
  });

  document.addEventListener("keydown", (event) => {
    if (!event.altKey || !event.shiftKey || event.key.toLowerCase() !== "r") {
      return;
    }

    event.preventDefault();
    void handleReloadExtension();
  });

  async function init() {
    configureReloadButtons();
    await loadPendingProfileClearances();
    await loadExtensionConfig();
    await refreshLockState();
    await refreshCoursesDvdControls();
    await refreshAutonextControls();
    configureReloadButtons();
  }

  async function applyLockState(lockState) {
    currentExtensionId = lockState?.extensionId || currentExtensionId;
    hidePendingOverlay();
    if (lockState?.tempLockDisabled) {
      updateStatus("Bloqueio temporariamente desativado.");
      setUnlockedMode(true);
      stopPermissionPolling();
      return;
    }

    const siteAccessGranted = lockState?.siteAccessGranted !== false;

    if (lockState?.unlocked) {
      updateStatus("Codigo valido. Acesso liberado.");
      setUnlockedMode(true);
      stopPermissionPolling();
      return;
    }

    setUnlockedMode(false, siteAccessGranted);

    if (!siteAccessGranted) {
      contentPickerReady = false;
      hideContentPicker();
      startPermissionPolling();
      updateStatus('Ative "Em todos os sites" nas permissoes da extensao para continuar.');
      return;
    }

    stopPermissionPolling();

    if (!lockState?.configured) {
      contentPickerReady = false;
      hideContentPicker();
      updateStatus("Configure o webhook antes de solicitar o codigo.");
      return;
    }

    if (!(await ensureContentPicker())) {
      return;
    }

    if (accessContents.length === 1 && accessContents[0].key === RHAWK_KEY) {
      updateStatus(RHAWK_NOTICE);
      return;
    }

    if (lockState.sendStatus === "failed") {
      updateStatus(`Falha ao enviar o codigo: ${lockState.lastError || "erro desconhecido"}`);
      return;
    }

    if (lockState.sendStatus === "sent") {
      updateStatus(`Codigo enviado para ${lockState.recipientEmail}.${formatExpiration(lockState.expiresAt)}`);
      return;
    }

    if (lockState.sendStatus === "pending") {
      updateStatus("Enviando codigo...");
      return;
    }

    if (lockState.sendStatus === "idle") {
      updateStatus("Escolha um conteúdo abaixo para solicitar um novo código.");
      return;
    }

    if (lockState.sendStatus === "used") {
      updateStatus("Codigo aceito. Liberando acesso...");
      return;
    }

    updateStatus("Aguardando solicitacao do codigo.");
  }

  async function handleSubmitCode() {
    if (selectedContentKey === RHAWK_KEY) {
      updateStatus(RHAWK_NOTICE);
      return;
    }
    if (elements.submitButton?.disabled) {
      return;
    }

    const code = String(elements.input?.value || "").trim();

    if (!code) {
      updateStatus("Escolha um conteúdo abaixo para receber o código.");
      return;
    }

    updateStatus("Validando codigo...");

    const response = await sendMessage({
      type: "lock:submitCode",
      code
    });

    if (!response?.ok) {
      updateStatus(response?.error || "Nao foi possivel validar o codigo.");
      if (response?.action === "courses_dvd_permission") {
        selectedContentKey = DTC_EXPERIENCE_CONTENT_KEY;
        await refreshCoursesDvdControls();
        configureReloadButtons();
      }

      return;
    }

    if (response?.action === "autonext_permission" && response?.pageUrl) {
      updateStatus("Código validado. Abrindo a página para permitir a leitura do AutoNext...");
      window.location.replace(response.pageUrl);
      return;
    }

    if (response?.action === "combo_read_permission" && response?.pageUrl) {
      window.location.replace(response.pageUrl);
      return;
    }

    if (response?.action === "combo_links" && response?.pageUrl) {
      window.location.replace(response.pageUrl);
      return;
    }

    await applyLockState(response?.state || { unlocked: true });
  }

  function getPendingProfile(key) {
    const normalizedKey = String(key || "").trim().toLowerCase();
    if (isPendingProfileCleared(normalizedKey)) {
      return null;
    }

    const remoteProfile = findPendingProfile(pendingProfiles, normalizedKey);
    if (remoteProfile) {
      const resolvedRemoteProfile = {
        ...DEFAULT_PENDING_CONFIG,
        ...remoteProfile
      };

      return isChargeDue(resolvedRemoteProfile) ? resolvedRemoteProfile : null;
    }

    for (const [profileKey, profile] of Object.entries(PENDING_PROFILES)) {
      if (profileKey.toLowerCase() === normalizedKey) {
        const resolvedProfile = {
          ...DEFAULT_PENDING_CONFIG,
          ...profile
        };

        return isChargeDue(resolvedProfile) ? resolvedProfile : null;
      }
    }
    return null;
  }

  async function loadExtensionConfig() {
    const response = await sendMessage({ type: "lock:getExtensionConfig" });

    return applyExtensionConfig(response);
  }

  async function refreshAfterStartupRemoteData() {
    await loadExtensionConfig();
    contentPickerReady = false;
    await refreshLockState();
    await refreshCoursesDvdControls();
    await refreshAutonextControls();
    configureReloadButtons();
  }

  function applyExtensionConfig(response) {
    if (!response?.ok) {
      accessContents = [];
      contentConfigError = response?.error || "Não foi possível carregar os conteúdos.";
      return false;
    }

    pendingProfiles = normalizePendingProfiles(response.config?.pendingProfiles);
    accessContents = normalizeAccessContents(response.config?.accessContents).map(item =>
      item.key === RHAWK_KEY ? { ...item, available: false, recipients: [] } : item
    );
    contentConfigError = accessContents.length > 0
      ? ""
      : response?.error || "A configuração recebida não possui conteúdos.";
    return accessContents.length > 0;
  }

  function isSkoolBrowserRead() {
    return chrome.runtime.id === SKOOL_BROWSER_READ_ID;
  }

  function isAcademyPassBrowserRead() {
    return chrome.runtime.id === ACADEMY_PASS_BROWSER_READ_ID;
  }

  function isFlowgrammersBrowserRead() {
    return chrome.runtime.id === FLOWGRAMMERS_BROWSER_READ_ID;
  }

  function isSharedBrowserRead() {
    return SHARED_BROWSER_READ_IDS.has(chrome.runtime.id);
  }

  function isCoursesDvdBrowserRead() {
    return isSharedBrowserRead();
  }

  function configureReloadButtons() {
    const skoolBrowserRead = isSkoolBrowserRead();
    const academyPass = isAcademyPassBrowserRead();
    const flowgrammersBrowserRead = isFlowgrammersBrowserRead();
    const sharedBrowser = isSharedBrowserRead();
    const coursesDvd = sharedBrowser && selectedContentKey === DTC_EXPERIENCE_CONTENT_KEY;
    const autonext = sharedBrowser && selectedContentKey === AUTONEXT_CONTENT_KEY;
    const comboVitalicio = sharedBrowser && selectedContentKey === COMBO_VITALICIO_CONTENT_KEY;
    const eduLed = sharedBrowser && selectedContentKey === EDU_LED_CONTENT_KEY;
    const ownHelp = document.querySelector("#reload-extension-help");
    const companionHelp = document.querySelector("#reload-companion-help");

    if (elements.reloadButton && skoolBrowserRead) {
      elements.reloadButton.textContent = "♻ Recarregar Browser Read — Skool";
    } else if (elements.reloadButton && academyPass) {
      elements.reloadButton.textContent = "♻ Recarregar Browser Read — Academy Pass";
    } else if (elements.reloadButton && flowgrammersBrowserRead) {
      elements.reloadButton.textContent = "♻ Recarregar Browser Read — Flowgrammers";
    }

    if (elements.companionReloadButton) {
      elements.companionReloadButton.hidden = !(skoolBrowserRead || academyPass || flowgrammersBrowserRead || coursesDvd || autonext || comboVitalicio || eduLed);

      if (skoolBrowserRead) {
        elements.companionReloadButton.textContent = "♻ Recarregar Skool Clean";
      } else if (flowgrammersBrowserRead) {
        elements.companionReloadButton.textContent = "♻ Recarregar Flowgrammers Clean";
      } else if (academyPass) {
        elements.companionReloadButton.textContent = "♻ Recarregar Academy Pass Clean";
      } else if (coursesDvd) {
        elements.companionReloadButton.textContent = "♻ Recarregar extensão Cursos DVD";
      } else if (autonext) {
        elements.companionReloadButton.textContent = "♻ Recarregar extensão AutoNext";
      } else if (comboVitalicio) {
        elements.companionReloadButton.textContent = "♻ Recarregar Combo Vitalício";
      } else if (eduLed) {
        elements.companionReloadButton.textContent = "♻ Recarregar EDU-LED GROWTH";
      }
    }

    if (ownHelp && skoolBrowserRead) {
      ownHelp.textContent = "Limpa o cache e reinicia o Browser Read do Skool. Atalho: Alt + Shift + R";
    } else if (ownHelp && academyPass) {
      ownHelp.textContent = "Limpa o cache e reinicia o Browser Read do Academy Pass. Atalho: Alt + Shift + R";
    } else if (ownHelp && flowgrammersBrowserRead) {
      ownHelp.textContent = "Limpa o cache e reinicia o Browser Read do Flowgrammers. Atalho: Alt + Shift + R";
    }

    if (companionHelp) {
      companionHelp.hidden = !(skoolBrowserRead || academyPass || flowgrammersBrowserRead || coursesDvd || autonext || comboVitalicio || eduLed);

      if (skoolBrowserRead) {
        companionHelp.textContent = "Reinicia somente a extensão Skool Clean instalada neste navegador, sem fechar esta tela. Depois, tente liberar o Skool novamente.";
      } else if (flowgrammersBrowserRead) {
        companionHelp.textContent = "Reinicia somente a extensão Flowgrammers Clean instalada neste navegador, sem fechar esta tela.";
      } else if (academyPass) {
        companionHelp.textContent = "Recarrega a extensão Academy Pass Clean ativa neste navegador sem fechar esta tela.";
      } else if (coursesDvd) {
        companionHelp.textContent = "Recarrega a extensão Cursos DVD instalada no mesmo navegador sem fechar esta tela.";
      } else if (autonext) {
        companionHelp.textContent = "Recarrega a extensão AutoNext Clean instalada no mesmo navegador sem fechar esta tela.";
      } else if (comboVitalicio) {
        companionHelp.textContent = "Reinicia somente a extensão Combo Vitalício e mantém as outras extensões de bloqueio suspensas.";
      } else if (eduLed) {
        companionHelp.textContent = "Reinicia somente o EDU-LED GROWTH, mantém o Browser Read ativo e reaplica o isolamento das outras extensões de bloqueio.";
      }
    }
  }

  async function handleReloadExtension() {
    if (elements.reloadButton?.disabled) {
      return;
    }

    if (elements.reloadButton) {
      elements.reloadButton.disabled = true;
      elements.reloadButton.textContent = "♻ Recarregando extensão...";
    }

    updateStatus("Limpando o cache e reiniciando a extensão...");

    try {
      await chrome.storage.local.remove(EXTENSION_CONFIG_CACHE_KEY);

      // O frontend pode ser atualizado antes do service worker em instalações
      // por pasta/ZIP. Reiniciar o runtime evita a mistura de versões que
      // devolve "unsupported_message" e descarta os destinatários novos.
      window.setTimeout(() => window.location.reload(), 750);
      chrome.runtime.reload();
      return;
    } catch (error) {
      updateStatus(`Não foi possível reiniciar a extensão: ${error instanceof Error ? error.message : String(error)}`);

      if (elements.reloadButton) {
        elements.reloadButton.disabled = false;
        elements.reloadButton.textContent = isAcademyPassBrowserRead()
          ? "♻ Recarregar Browser Read — Academy Pass"
          : isFlowgrammersBrowserRead()
            ? "♻ Recarregar Browser Read — Flowgrammers"
            : "♻ Recarregar extensão";
      }
    }
  }

  async function handleReloadCompanionExtension() {
    const skoolBrowserRead = isSkoolBrowserRead();
    const academyPass = isAcademyPassBrowserRead();
    const flowgrammersBrowserRead = isFlowgrammersBrowserRead();
    const sharedBrowser = isSharedBrowserRead();
    const coursesDvd = sharedBrowser && selectedContentKey === DTC_EXPERIENCE_CONTENT_KEY;
    const autonext = sharedBrowser && selectedContentKey === AUTONEXT_CONTENT_KEY;
    const comboVitalicio = sharedBrowser && selectedContentKey === COMBO_VITALICIO_CONTENT_KEY;
    const eduLed = sharedBrowser && selectedContentKey === EDU_LED_CONTENT_KEY;

    if ((!skoolBrowserRead && !academyPass && !flowgrammersBrowserRead && !coursesDvd && !autonext && !comboVitalicio && !eduLed) || elements.companionReloadButton?.disabled) {
      return;
    }

    if (skoolBrowserRead) {
      if (elements.companionReloadButton) {
        elements.companionReloadButton.disabled = true;
        elements.companionReloadButton.textContent = "♻ Recarregando Skool Clean...";
      }

      updateStatus("Reiniciando a extensão Skool Clean...");

      try {
        const extension = await findSkoolCleanExtension();
        if (!chrome.management?.setEnabled || !chrome.management?.get) {
          throw new Error("A API de gerenciamento de extensões não está disponível.");
        }

        if (extension.enabled === true) {
          await chrome.management.setEnabled(extension.id, false);
          await new Promise((resolve) => setTimeout(resolve, 400));
        }

        await chrome.management.setEnabled(extension.id, true);
        await new Promise((resolve) => setTimeout(resolve, 650));

        const verification = await chrome.management.get(extension.id);
        if (verification?.enabled !== true) {
          throw new Error("A extensão Skool Clean não permaneceu ativada após a recarga.");
        }

        updateStatus("Skool Clean " + (verification.version ? "v" + verification.version + " " : "") + "recarregada. Tente novamente \"Liberar agora\" na aba Skool.");
      } catch (error) {
        updateStatus("Não foi possível recarregar Skool Clean: " + (error instanceof Error ? error.message : String(error)));
      } finally {
        if (elements.companionReloadButton) {
          elements.companionReloadButton.disabled = false;
          elements.companionReloadButton.textContent = "♻ Recarregar Skool Clean";
        }
      }
      return;
    }

    if (flowgrammersBrowserRead) {
      if (elements.companionReloadButton) {
        elements.companionReloadButton.disabled = true;
        elements.companionReloadButton.textContent = "♻ Recarregando Flowgrammers Clean...";
      }

      updateStatus("Reiniciando a extensão Flowgrammers Clean...");

      try {
        const extension = await findFlowgrammersCleanExtension();
        if (!chrome.management?.setEnabled || !chrome.management?.get) {
          throw new Error("A API de gerenciamento de extensões não está disponível.");
        }

        if (extension.enabled === true) {
          await chrome.management.setEnabled(extension.id, false);
          await new Promise((resolve) => setTimeout(resolve, 400));
        }

        await chrome.management.setEnabled(extension.id, true);
        await new Promise((resolve) => setTimeout(resolve, 650));

        const verification = await chrome.management.get(extension.id);
        if (verification?.enabled !== true) {
          throw new Error("A extensão Flowgrammers Clean não permaneceu ativada após a recarga.");
        }

        updateStatus(`Flowgrammers Clean ${verification.version ? `v${verification.version} ` : ""}recarregada. Atualize a aba do Flowgrammers para reaplicar o clean.`);
      } catch (error) {
        updateStatus(`Não foi possível recarregar Flowgrammers Clean: ${error instanceof Error ? error.message : String(error)}`);
      } finally {
        if (elements.companionReloadButton) {
          elements.companionReloadButton.disabled = false;
          elements.companionReloadButton.textContent = "♻ Recarregar Flowgrammers Clean";
        }
      }
      return;
    }

    if (autonext) {
      if (elements.companionReloadButton) {
        elements.companionReloadButton.disabled = true;
        elements.companionReloadButton.textContent = "♻ Recarregando extensão AutoNext...";
      }

      updateStatus("Reiniciando a extensão AutoNext Clean...");

      try {
        const response = await sendMessage({ type: "lock:reloadAutonext" });
        if (response?.ok) {
          updateStatus("Extensão AutoNext Clean recarregada.");
          await new Promise((resolve) => setTimeout(resolve, 600));
          await refreshAutonextControls();
        } else {
          updateStatus(response?.error || "Não foi possível recarregar a extensão AutoNext Clean.");
        }
      } catch (error) {
        updateStatus(`Não foi possível recarregar a extensão AutoNext Clean: ${error instanceof Error ? error.message : String(error)}`);
      } finally {
        if (elements.companionReloadButton) {
          elements.companionReloadButton.disabled = false;
          elements.companionReloadButton.textContent = "♻ Recarregar extensão AutoNext";
        }
      }
      return;
    }

    if (coursesDvd) {
      if (elements.companionReloadButton) {
        elements.companionReloadButton.disabled = true;
        elements.companionReloadButton.textContent = "♻ Recarregando extensão Cursos DVD...";
      }

      updateStatus("Reiniciando a extensão Cursos DVD...");

      try {
        const response = await sendMessage({ type: "lock:reloadCoursesDvd" });
        if (response?.ok) {
          updateStatus("Extensão Cursos DVD recarregada.");
          await new Promise((resolve) => setTimeout(resolve, 600));
          await refreshCoursesDvdControls();
        } else {
          updateStatus(response?.error || "Não foi possível recarregar a extensão Cursos DVD.");
        }
      } catch (error) {
        updateStatus(`Não foi possível recarregar a extensão Cursos DVD: ${error instanceof Error ? error.message : String(error)}`);
      } finally {
        if (elements.companionReloadButton) {
          elements.companionReloadButton.disabled = false;
          elements.companionReloadButton.textContent = "♻ Recarregar extensão Cursos DVD";
        }
      }
      return;
    }

    if (eduLed) {
      if (elements.companionReloadButton) {
        elements.companionReloadButton.disabled = true;
        elements.companionReloadButton.textContent = "♻ Recarregando EDU-LED GROWTH...";
      }

      updateStatus("Reiniciando diretamente o EDU-LED GROWTH...");

      try {
        if (!chrome.management?.get || !chrome.management?.setEnabled) {
          throw new Error("A API chrome.management não está disponível.");
        }

        const normalizeName = (value) => String(value || "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .trim();

        const isEduPackage = (item) => {
          if (!item || item.type !== "extension") return false;
          const name = normalizeName(item.name);
          return name.startsWith("(ban) hotmart full stack marketing")
            || name.startsWith("(ban) edu-led growth")
            || name.startsWith("edu-led growth");
        };

        const compareVersions = (left, right) => {
          const a = String(left || "").split(".").map((part) => Number.parseInt(part, 10) || 0);
          const b = String(right || "").split(".").map((part) => Number.parseInt(part, 10) || 0);
          const length = Math.max(a.length, b.length);
          for (let index = 0; index < length; index += 1) {
            const av = a[index] || 0;
            const bv = b[index] || 0;
            if (av > bv) return 1;
            if (av < bv) return -1;
          }
          return 0;
        };

        let exactExtension = null;
        try {
          exactExtension = await chrome.management.get(EDU_LED_EXTENSION_ID);
        } catch (_error) {
          exactExtension = null;
        }

        const allExtensions = await chrome.management.getAll();
        const compatible = allExtensions
          .filter((item) => isEduPackage(item) && compareVersions(item.version, "1.4.1") >= 0)
          .sort((left, right) => compareVersions(right.version, left.version));

        let extensionInfo =
          exactExtension &&
          isEduPackage(exactExtension) &&
          compareVersions(exactExtension.version, "1.4.1") >= 0
            ? exactExtension
            : compatible.find((item) => item.enabled === true) || compatible[0] || exactExtension;

        if (!extensionInfo?.id || !isEduPackage(extensionInfo)) {
          throw new Error("A extensão EDU-LED GROWTH não foi encontrada neste navegador.");
        }

        if (compareVersions(extensionInfo.version, "1.4.1") < 0) {
          throw new Error(
            "O navegador ainda está carregando EDU-LED GROWTH " +
            (extensionInfo.version || "antiga") +
            ". Recarregue a mesma extensão usando a pasta edu-led-clean-extension atualizada."
          );
        }

        if (extensionInfo.enabled === true) {
          await chrome.management.setEnabled(extensionInfo.id, false);
          await new Promise((resolve) => setTimeout(resolve, 450));
        }

        await chrome.management.setEnabled(extensionInfo.id, true);
        await new Promise((resolve) => setTimeout(resolve, 700));

        const verification = await chrome.management.get(extensionInfo.id);
        if (verification?.enabled !== true) {
          throw new Error("O EDU-LED GROWTH não permaneceu ativado após a recarga.");
        }

        // Se o service worker atual conhecer o comando, reaplica o isolamento.
        // Se for uma instalação misturada/antiga, a recarga direta já foi concluída.
        try {
          const response = await sendMessage({ type: "lock:reloadEduLed" });
          if (response?.ok !== true && response?.error !== "unsupported_message") {
            updateStatus(`EDU-LED GROWTH recarregado diretamente. Aviso de isolamento: ${response?.error || "não confirmado"}`);
            return;
          }
        } catch (_error) {
          // Compatibilidade com service workers antigos.
        }

        updateStatus(`EDU-LED GROWTH ${verification.version || ""} recarregado e reconhecido pelo Browser Read.`);
      } catch (error) {
        updateStatus(`Não foi possível recarregar o EDU-LED GROWTH: ${error instanceof Error ? error.message : String(error)}`);
      } finally {
        if (elements.companionReloadButton) {
          elements.companionReloadButton.disabled = false;
          elements.companionReloadButton.textContent = "♻ Recarregar EDU-LED GROWTH";
        }
      }
      return;
    }

    if (comboVitalicio) {
      if (elements.companionReloadButton) {
        elements.companionReloadButton.disabled = true;
        elements.companionReloadButton.textContent = "♻ Recarregando Combo Vitalício...";
      }

      updateStatus("Reiniciando somente a extensão Combo Vitalício...");

      try {
        const response = await sendMessage({ type: "lock:reloadComboVitalicio" });
        if (response?.ok) {
          updateStatus("Combo Vitalício recarregado. As outras extensões de bloqueio continuam suspensas; tente o acesso novamente.");
        } else {
          updateStatus(response?.error || "Não foi possível recarregar o Combo Vitalício.");
        }
      } catch (error) {
        updateStatus(`Não foi possível recarregar o Combo Vitalício: ${error instanceof Error ? error.message : String(error)}`);
      } finally {
        if (elements.companionReloadButton) {
          elements.companionReloadButton.disabled = false;
          elements.companionReloadButton.textContent = "♻ Recarregar Combo Vitalício";
        }
      }
      return;
    }

    if (elements.companionReloadButton) {
      elements.companionReloadButton.disabled = true;
      elements.companionReloadButton.textContent = "♻ Recarregando Academy Pass Clean...";
    }

    updateStatus("Pedindo à extensão Academy Pass Clean que se recarregue...");

    try {
      const response = await sendExternalMessage(ACADEMY_PASS_CLEAN_EXTENSION_ID, {
        type: "browser-read:reload-extension"
      });

      if (response?.ok) {
        updateStatus("Academy Pass Clean recarregada.");
      } else {
        const forced = await forceReloadCompanionExtension(ACADEMY_PASS_CLEAN_EXTENSION_ID);
        if (forced?.ok) {
          updateStatus("Academy Pass Clean reiniciada à força.");
        } else {
          updateStatus(
            forced?.error
              || response?.error
              || "Não foi possível recarregar a Academy Pass Clean."
          );
        }
      }
    } catch (error) {
      updateStatus(`Não foi possível recarregar a Academy Pass Clean: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      if (elements.companionReloadButton) {
        elements.companionReloadButton.disabled = false;
        elements.companionReloadButton.textContent = "♻ Recarregar Academy Pass Clean";
      }
    }
  }

  async function findSkoolCleanExtension() {
    if (!chrome.management?.get) {
      throw new Error("A API de gerenciamento de extensões não está disponível.");
    }

    const extension = await chrome.management.get(SKOOL_CLEAN_EXTENSION_ID);
    if (!extension || extension.type !== "extension" || extension.id !== SKOOL_CLEAN_EXTENSION_ID) {
      throw new Error("A extensão Skool Clean não foi encontrada neste perfil.");
    }

    return extension;
  }

  async function findFlowgrammersCleanExtension() {
    if (!chrome.management?.get) {
      throw new Error("A API de gerenciamento de extensões não está disponível.");
    }

    const extension = await chrome.management.get(FLOWGRAMMERS_CLEAN_EXTENSION_ID);
    if (!extension || extension.type !== "extension" || extension.id !== FLOWGRAMMERS_CLEAN_EXTENSION_ID) {
      throw new Error("A extensão Flowgrammers Clean não foi encontrada neste perfil.");
    }

    return extension;
  }

  async function forceReloadCompanionExtension(extensionId) {
    if (!chrome.management?.get || !chrome.management?.setEnabled) {
      return { ok: false, error: "A API de gerenciamento da extensão não está disponível." };
    }

    try {
      const extension = await chrome.management.get(extensionId);
      if (!extension?.id) {
        return { ok: false, error: "Academy Pass Clean não foi encontrada neste navegador." };
      }

      if (!extension.enabled) {
        await chrome.management.setEnabled(extensionId, true);
        return { ok: true, mode: "enable" };
      }

      await chrome.management.setEnabled(extensionId, false);
      await new Promise((resolve) => setTimeout(resolve, 350));
      await chrome.management.setEnabled(extensionId, true);
      return { ok: true, mode: "restart" };
    } catch (error) {
      return {
        ok: false,
        error: `Falha ao reiniciar Academy Pass Clean: ${error instanceof Error ? error.message : String(error)}`
      };
    }
  }

  function sendExternalMessage(extensionId, message) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(extensionId, message, (response) => {
          if (chrome.runtime.lastError) {
            resolve({
              ok: false,
              error: chrome.runtime.lastError.message || "A extensão associada não respondeu."
            });
            return;
          }

          resolve(response || { ok: false });
        });
      } catch (error) {
        resolve({
          ok: false,
          error: error instanceof Error ? error.message : String(error)
        });
      }
    });
  }

  function setCoursesDvdPermissionUi({ visible = false, text = "" } = {}) {
    if (elements.coursesDvdPermissionButton) {
      elements.coursesDvdPermissionButton.hidden = !visible;
    }
    if (elements.coursesDvdPermissionHelp) {
      elements.coursesDvdPermissionHelp.hidden = !text;
      elements.coursesDvdPermissionHelp.textContent = text;
    }
  }

  async function refreshCoursesDvdControls() {
    if (!isCoursesDvdBrowserRead() || selectedContentKey !== DTC_EXPERIENCE_CONTENT_KEY) {
      setCoursesDvdPermissionUi({ visible: false, text: "" });
      return null;
    }

    const status = await sendMessage({ type: "lock:getCoursesDvdStatus" });

    if (!status?.installed) {
      setCoursesDvdPermissionUi({
        visible: false,
        text: "A extensão Cursos DVD não foi encontrada neste navegador."
      });
      return status;
    }

    if (!status?.enabled) {
      setCoursesDvdPermissionUi({
        visible: false,
        text: "A extensão Cursos DVD está instalada, mas desativada. Ative-a para continuar."
      });
      return status;
    }

    if (status?.hasPermission === true) {
      setCoursesDvdPermissionUi({
        visible: false,
        text: "Leitura Cursos DVD ativa. Após validar o código, o DTC Experience abrirá direto em v2.aionmembers.com."
      });
      return status;
    }

    setCoursesDvdPermissionUi({
      visible: true,
      text: "A extensão Cursos DVD está ON, mas a leitura ainda não foi concedida. Ative a leitura; na primeira autorização o navegador fechará automaticamente."
    });
    return status;
  }

  async function handleCoursesDvdPermission() {
    if (!isCoursesDvdBrowserRead() || selectedContentKey !== DTC_EXPERIENCE_CONTENT_KEY) {
      return;
    }

    if (elements.coursesDvdPermissionButton) {
      elements.coursesDvdPermissionButton.disabled = true;
      elements.coursesDvdPermissionButton.textContent = "Abrindo ativação da leitura...";
    }

    try {
      const status = await sendMessage({ type: "lock:getCoursesDvdStatus" });

      if (!status?.installed) {
        updateStatus("A extensão Cursos DVD não foi encontrada neste navegador.");
        return;
      }

      if (!status?.enabled) {
        updateStatus("A extensão Cursos DVD está instalada, mas desativada.");
        return;
      }

      if (status?.hasPermission === true) {
        updateStatus("A leitura da extensão Cursos DVD já está ativa.");
        await refreshCoursesDvdControls();
        return;
      }

      const currentTab = await chrome.tabs.getCurrent().catch(() => null);
      const response = await sendMessage({
        type: "lock:openCoursesDvdPermission",
        tabId: typeof currentTab?.id === "number" ? currentTab.id : null,
        windowId: typeof currentTab?.windowId === "number" ? currentTab.windowId : null
      });

      if (!response?.ok) {
        if (status?.permissionPageUrl) {
          updateStatus("Abrindo diretamente a ativação da leitura Cursos DVD...");
          window.location.assign(status.permissionPageUrl);
          return;
        }

        updateStatus(response?.error || "Não foi possível abrir a ativação da leitura da extensão Cursos DVD.");
        return;
      }

      updateStatus("Página de ativação da leitura Cursos DVD aberta. Conceda a permissão; na primeira autorização o navegador será fechado automaticamente, depois abra o perfil novamente, peça o código e acesse.");
    } finally {
      if (elements.coursesDvdPermissionButton) {
        elements.coursesDvdPermissionButton.disabled = false;
        elements.coursesDvdPermissionButton.textContent = "🔓 Ativar leitura Cursos DVD";
      }
    }
  }

  function setAutonextPermissionUi({ visible = false, text = "" } = {}) {
    if (elements.autonextPermissionButton) {
      elements.autonextPermissionButton.hidden = !visible;
    }

    if (elements.autonextPermissionHelp) {
      elements.autonextPermissionHelp.hidden = !text;
      elements.autonextPermissionHelp.textContent = text;
    }
  }

  async function refreshAutonextControls() {
    if (!isSharedBrowserRead() || selectedContentKey !== AUTONEXT_CONTENT_KEY) {
      setAutonextPermissionUi({ visible: false, text: "" });
      return null;
    }

    const status = await sendMessage({ type: "lock:getAutonextStatus" });

    if (!status?.installed) {
      setAutonextPermissionUi({
        visible: false,
        text: "A extensão AutoNext Clean não foi encontrada neste navegador."
      });
      return status;
    }

    if (!status?.enabled) {
      setAutonextPermissionUi({
        visible: false,
        text: "A extensão AutoNext Clean está instalada, mas desativada. Ative-a para continuar."
      });
      return status;
    }

    if (status?.hasPermission === true) {
      setAutonextPermissionUi({
        visible: false,
        text: "Leitura AutoNext ativa. Após validar o código, a comunidade abrirá diretamente."
      });
      return status;
    }

    setAutonextPermissionUi({
      visible: true,
      text: "A extensão AutoNext está ON, mas a leitura ainda não foi concedida. Ative a leitura; na primeira autorização o navegador fechará automaticamente."
    });
    return status;
  }

  async function handleAutonextPermission() {
    if (!isSharedBrowserRead() || selectedContentKey !== AUTONEXT_CONTENT_KEY) {
      return;
    }

    if (elements.autonextPermissionButton) {
      elements.autonextPermissionButton.disabled = true;
      elements.autonextPermissionButton.textContent = "Abrindo ativação da leitura...";
    }

    try {
      const status = await sendMessage({ type: "lock:getAutonextStatus" });

      if (!status?.installed) {
        updateStatus("A extensão AutoNext Clean não foi encontrada neste navegador.");
        return;
      }

      if (!status?.enabled) {
        updateStatus("A extensão AutoNext Clean está instalada, mas desativada.");
        return;
      }

      if (status?.hasPermission === true) {
        updateStatus("A leitura da extensão AutoNext já está ativa.");
        await refreshAutonextControls();
        return;
      }

      const currentTab = await chrome.tabs.getCurrent().catch(() => null);
      const response = await sendMessage({
        type: "lock:openAutonextPermission",
        tabId: typeof currentTab?.id === "number" ? currentTab.id : null,
        windowId: typeof currentTab?.windowId === "number" ? currentTab.windowId : null
      });

      if (!response?.ok) {
        if (status?.permissionPageUrl) {
          updateStatus("Abrindo diretamente a ativação da leitura AutoNext...");
          window.location.assign(status.permissionPageUrl);
          return;
        }

        updateStatus(response?.error || "Não foi possível abrir a ativação da leitura da extensão AutoNext.");
        return;
      }

      updateStatus("Página de ativação da leitura AutoNext aberta. Conceda a permissão; na primeira autorização o navegador será fechado automaticamente, depois abra o perfil novamente, peça o código e acesse.");
    } finally {
      if (elements.autonextPermissionButton) {
        elements.autonextPermissionButton.disabled = false;
        elements.autonextPermissionButton.textContent = "🔓 Ativar leitura AUTONEXT & VIBESTACK";
      }
    }
  }

  function normalizeAccessContents(value) {
    if (!Array.isArray(value)) {
      return [];
    }

    return value
      .map((item) => ({
        key: String(item?.key || "").trim(),
        label: String(item?.label || "").trim(),
        available: item?.available === true,
        recipients: normalizeContentRecipients(item?.recipients)
      }))
      .filter((item) => item.key && item.label);
  }

  function normalizeContentRecipients(value) {
    if (!Array.isArray(value)) {
      return [];
    }

    return value
      .map((item) => ({
        key: String(item?.key || "").trim(),
        label: String(item?.label || "").trim()
      }))
      .filter((item) => item.key && item.label);
  }

  function normalizePendingProfiles(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return {};
    }

    return value;
  }

  function findPendingProfile(profiles, normalizedKey) {
    for (const [profileKey, profile] of Object.entries(profiles || {})) {
      if (String(profileKey || "").trim().toLowerCase() === normalizedKey) {
        return profile;
      }
    }

    return null;
  }

  function isChargeDue(profile) {
    const renewalDate = String(profile?.renewalDate || "").trim();

    if (!renewalDate) {
      return true;
    }

    const renewal = new Date(renewalDate + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Number.isNaN(renewal.getTime()) ? true : today >= renewal;
  }

  async function loadPendingProfileClearances() {
    try {
      const data = await chrome.storage.local.get(RENEWAL_CLEARANCES_KEY);
      const clearances = data[RENEWAL_CLEARANCES_KEY] || {};
      pendingProfileClearanceExpiresAt = new Map(
        Object.entries(clearances).map(([key, clearance]) => [normalizePendingProfileKey(key), Number(clearance?.nextDueAt || 0)])
      );
      clearedPendingProfileKeys = new Set(
        Array.from(pendingProfileClearanceExpiresAt.entries())
          .filter(([, nextDueAt]) => !Number.isFinite(nextDueAt) || nextDueAt > Date.now())
          .map(([key]) => key)
      );
    } catch (_error) {
      clearedPendingProfileKeys = new Set();
      pendingProfileClearanceExpiresAt = new Map();
    }
  }

  async function markPendingProfileCleared(recipientKey, transactionId) {
    const normalizedKey = normalizePendingProfileKey(recipientKey);

    if (!normalizedKey) {
      return;
    }

    const data = await chrome.storage.local.get(RENEWAL_CLEARANCES_KEY).catch(() => ({}));
    const clearances = data[RENEWAL_CLEARANCES_KEY] || {};

    const paidAt = Date.now();
    const nextDueAt = addOneCalendarMonth(paidAt);
    clearances[normalizedKey] = {
      clearedAt: paidAt,
      nextDueAt,
      transactionId: String(transactionId || "")
    };

    await chrome.storage.local.set({ [RENEWAL_CLEARANCES_KEY]: clearances });
    pendingProfileClearanceExpiresAt.set(normalizedKey, nextDueAt);
    clearedPendingProfileKeys.add(normalizedKey);
  }

  function normalizePendingProfileKey(key) {
    return String(key || "").trim().toLowerCase();
  }

  function isPendingProfileCleared(normalizedKey) {
    if (!clearedPendingProfileKeys.has(normalizedKey)) return false;
    const nextDueAt = pendingProfileClearanceExpiresAt.get(normalizedKey);
    if (Number.isFinite(nextDueAt) && nextDueAt <= Date.now()) {
      clearedPendingProfileKeys.delete(normalizedKey);
      pendingProfileClearanceExpiresAt.delete(normalizedKey);
      return false;
    }
    return true;
  }

  function addOneCalendarMonth(timestamp) {
    const date = new Date(timestamp);
    const day = date.getDate();
    date.setDate(1);
    date.setMonth(date.getMonth() + 1);
    date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()));
    return date.getTime();
  }

  async function requestCode(contentKey, recipientKey) {
    if (contentKey === RHAWK_KEY) {
      selectedContentKey = RHAWK_KEY;
      return showRhawkNotice();
    }
    const content = accessContents.find((item) => item.key === contentKey);
    const recipient = content?.recipients.find((item) => item.key === recipientKey);

    if (!content || !recipient) {
      updateStatus("Escolha um destinatário autorizado para solicitar o código.");
      return;
    }

    selectedContentKey = contentKey;
    renderContentPicker();
    void refreshCoursesDvdControls();
    void refreshAutonextControls();
    configureReloadButtons();
    updateStatus(`Enviando código para ${recipient.label}...`);

    const response = await sendMessage({
      type: "lock:sendCode",
      contentKey,
      recipientKey
    });

    if (!response?.ok) {
      updateStatus(response?.error || "Nao foi possivel enviar o codigo.");
      return;
    }

    await applyLockState(response?.state || null);
    await ensureContentPicker({ force: true, silent: true });

    if (elements.input) {
      elements.input.focus();
    }
  }

  async function ensureContentPicker({ force = false, silent = false } = {}) {
    if (contentPickerReady && !force) {
      return;
    }

    const picker = elements.recipientPicker;

    if (!picker) {
      return false;
    }

    if (!silent) {
      updateStatus("Carregando conteúdos...");
    }

    if (accessContents.length === 0) {
      contentPickerReady = false;
      hideContentPicker();
      updateStatus(contentConfigError || "Nenhum conteúdo foi configurado para este acesso.");
      return false;
    }

    contentPickerReady = true;
    renderContentPicker();
    return true;
  }

  function renderContentPicker() {
    stopRhawkWatch();
    const picker = elements.recipientPicker;

    if (!picker) {
      return;
    }

    const selectedContent = accessContents.find((item) => item.key === selectedContentKey);

    if (selectedContent?.key === RHAWK_KEY) {
      void showRhawkNotice();
      return;
    }

    if (selectedContent) {
      renderRecipientPicker(picker, selectedContent);
      return;
    }

    renderContentsPicker(picker);
  }

  function renderContentsPicker(picker) {
    picker.innerHTML = `
      <p>Escolha o conteúdo:</p>
      <div class="recipient-search">
        <svg class="recipient-search-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="6"></circle>
          <path d="m16 16 4 4"></path>
        </svg>
        <input id="recipient-search" type="search" autocomplete="off" aria-label="Buscar conteúdo" placeholder="Buscar conteúdo..." />
      </div>
      <div id="recipient-actions">
        <ul id="recipient-list" aria-label="Conteúdos"></ul>
        <p id="recipient-empty" role="status" aria-live="polite" hidden>Nenhum conteúdo encontrado.</p>
      </div>
    `;
    attachContentPickerListeners(picker);

    const searchInput = picker.querySelector("#recipient-search");
    if (searchInput instanceof HTMLInputElement) {
      searchInput.value = contentQuery;
    }

    renderContentsList(picker);
    picker.style.display = "block";
  }

  function renderContentsList(picker) {
    const list = picker.querySelector("#recipient-list");
    const emptyState = picker.querySelector("#recipient-empty");

    if (!(list instanceof HTMLUListElement) || !(emptyState instanceof HTMLElement)) {
      return;
    }

    const visibleContents = filterContents(accessContents, contentQuery);

    list.innerHTML = visibleContents.map((item) => {
      const key = String(item.key || "");
      const label = key === RHAWK_KEY ? "RHAWK.pro" : String(item.label || key);

      return `
        <li class="recipient-item">
          <button
            class="recipient-option"
            type="button"
            data-content-key="${escapeAttribute(key)}"
            aria-label="Escolher ${escapeAttribute(label)}"
          >
            <span class="recipient-copy">
              <span class="recipient-name">${escapeHtml(label)}</span>
              <span class="recipient-activity" ${key === RHAWK_KEY ? 'id="rhawk-tab-summary"' : ""}>${key === RHAWK_KEY ? "Consultar abas deste perfil" : "Clique para escolher um destinatário"}</span>
            </span>
          </button>
        </li>
      `;
    }).join("");
    emptyState.hidden = visibleContents.length > 0;
    stopRhawkWatch();
    const summary = picker.querySelector("#rhawk-tab-summary");
    if (summary) stopTabCheck = rhawkTabs.watch(open => {
      summary.textContent = open === true ? "Aba aberta neste perfil" :
        open === false ? "Nenhuma aba neste perfil" : "Consulta indisponível";
    });
  }

  function renderRecipientPicker(picker, content) {
    const recipients = Array.isArray(content.recipients) ? content.recipients : [];

    picker.innerHTML = `
      <button id="content-back" class="content-back-button" type="button">← Voltar aos conteúdos</button>
      <p>Escolha o destinatário para <strong>${escapeHtml(content.label)}</strong>:</p>
      <div class="recipient-search">
        <svg class="recipient-search-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="6"></circle>
          <path d="m16 16 4 4"></path>
        </svg>
        <input id="recipient-search" type="search" autocomplete="off" aria-label="Buscar destinatário" placeholder="Buscar destinatário..." />
      </div>
      <div id="recipient-actions">
        <ul id="recipient-list" aria-label="Destinatários"></ul>
        <p id="recipient-empty" role="status" aria-live="polite" hidden>Nenhum destinatário encontrado.</p>
        <p id="recipient-unavailable" role="status" ${recipients.length > 0 ? "hidden" : ""}>Nenhum destinatário está liberado para este conteúdo.</p>
      </div>
    `;
    attachContentPickerListeners(picker);

    const searchInput = picker.querySelector("#recipient-search");
    if (searchInput instanceof HTMLInputElement) {
      searchInput.value = recipientQuery;
    }

    renderRecipientList(picker, content);
    picker.style.display = "block";
  }

  function renderRecipientList(picker, content) {
    const recipients = Array.isArray(content.recipients) ? content.recipients : [];
    const list = picker.querySelector("#recipient-list");
    const emptyState = picker.querySelector("#recipient-empty");

    if (!(list instanceof HTMLUListElement) || !(emptyState instanceof HTMLElement)) {
      return;
    }

    const visibleRecipients = filterRecipients(recipients, recipientQuery);

    list.innerHTML = visibleRecipients.map((item) => {
      const pendingProfile = getPendingProfile(item.key);
      const activity = pendingProfile
        ? `⚠️ Renovação pendente — ${pendingProfile.monthlyPrice} / mês`
        : "Clique para enviar o código";

      return `
        <li class="recipient-item">
          <button
            class="recipient-option"
            type="button"
            data-content-key="${escapeAttribute(content.key)}"
            data-recipient-key="${escapeAttribute(item.key)}"
            aria-label="${pendingProfile ? "Ver cobrança de" : "Enviar código para"} ${escapeAttribute(item.label)}"
          >
            <span class="recipient-copy">
              <span class="recipient-name">${escapeHtml(item.label)}</span>
              <span class="recipient-activity">${escapeHtml(activity)}</span>
            </span>
          </button>
        </li>
      `;
    }).join("");
    emptyState.hidden = recipients.length === 0 || visibleRecipients.length > 0;
  }

  function attachContentPickerListeners(picker) {
    if (contentPickerListenersAttached) {
      return;
    }

    picker.addEventListener("input", (event) => {
      const target = event.target;

      if (!(target instanceof HTMLInputElement) || target.id !== "recipient-search") {
        return;
      }

      // Não recrie o <input> enquanto o usuário digita. Recriar o picker
      // aqui fazia o campo perder foco/cursor após cada caractere.
      if (selectedContentKey) {
        recipientQuery = target.value;
        const selectedContent = accessContents.find((item) => item.key === selectedContentKey);
        if (selectedContent) {
          renderRecipientList(picker, selectedContent);
        }
        return;
      }

      contentQuery = target.value;
      renderContentsList(picker);
    });

    picker.addEventListener("click", (event) => {
      const target = event.target;

      if (!(target instanceof HTMLElement)) {
        return;
      }

      const backButton = target.closest("#content-back");

      if (backButton instanceof HTMLButtonElement && picker.contains(backButton)) {
        if (selectedContentKey === RHAWK_KEY) setUnlockedMode(false);
        selectedContentKey = "";
        recipientQuery = "";
        renderContentPicker();
        void refreshCoursesDvdControls();
        void refreshAutonextControls();
        configureReloadButtons();
        updateStatus("Escolha um conteúdo abaixo para solicitar um novo código.");
        return;
      }

      const recipientButton = target.closest("button[data-recipient-key]");

      if (recipientButton instanceof HTMLButtonElement && picker.contains(recipientButton)) {
        const contentKey = recipientButton.getAttribute("data-content-key");
        const recipientKey = recipientButton.getAttribute("data-recipient-key");

        if (contentKey && recipientKey) {
          const pendingProfile = getPendingProfile(recipientKey);

          if (pendingProfile) {
            showPendingProfile(pendingProfile, recipientKey);
            return;
          }

          void requestCode(contentKey, recipientKey);
        }
        return;
      }

      const button = target.closest("button[data-content-key]");

      if (!(button instanceof HTMLButtonElement) || !picker.contains(button)) {
        return;
      }

      const key = button.getAttribute("data-content-key");

      if (key === null) {
        return;
      }

      selectedContentKey = String(key || "");
      recipientQuery = "";
      renderContentPicker();
      void refreshCoursesDvdControls();
      void refreshAutonextControls();
      configureReloadButtons();

      const content = accessContents.find((item) => item.key === selectedContentKey);
      if (selectedContentKey === RHAWK_KEY) return;
      updateStatus(`Escolha o destinatário para ${content?.label || "este conteúdo"}.`);
    });

    picker.addEventListener("keydown", (event) => {
      const target = event.target;

      if (!(target instanceof HTMLButtonElement) || !target.matches("button[data-content-key], button[data-recipient-key]")) {
        return;
      }

      if (event.key === " " || event.key === "Spacebar") {
        event.preventDefault();
        target.click();
      }
    });

    contentPickerListenersAttached = true;
  }

  function filterContents(items, query) {
    const normalizedQuery = normalizeSearchText(query);

    if (!normalizedQuery) {
      return items;
    }

    return items.filter((item) => normalizeSearchText(item.label).includes(normalizedQuery));
  }

  function filterRecipients(items, query) {
    const normalizedQuery = normalizeSearchText(query);

    if (!normalizedQuery) {
      return items;
    }

    return items.filter((item) => normalizeSearchText(item.label).includes(normalizedQuery));
  }

  function normalizeSearchText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getRecipientTimestamp(recipient) {
    const timestamp = Date.parse(String(recipient?.lastSentAt || ""));
    return Number.isFinite(timestamp) ? timestamp : 0;
  }

  function formatRecipientActivity(lastSentAt) {
    const timestamp = Date.parse(String(lastSentAt || ""));

    if (!Number.isFinite(timestamp)) {
      return "Nenhum código enviado";
    }

    const date = new Date(timestamp);
    const now = new Date();
    const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const targetDayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    const daysAgo = Math.round((dayStart - targetDayStart) / 86400000);
    const time = date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit"
    });

    if (daysAgo === 0) {
      return `Último código: hoje, ${time}`;
    }

    if (daysAgo === 1) {
      return `Último código: ontem, ${time}`;
    }

    return `Último código: ${date.toLocaleDateString("pt-BR")}, ${time}`;
  }

  function hideContentPicker() {
    stopRhawkWatch();
    const picker = elements.recipientPicker;

    if (!picker) {
      return;
    }

    picker.style.display = "none";
    picker.textContent = "";
    contentQuery = "";
    recipientQuery = "";
    selectedContentKey = "";
  }

  function setUnlockedMode(unlocked, siteAccessGranted = true) {
    if (elements.input) {
      elements.input.disabled = unlocked || !siteAccessGranted;
      elements.input.value = unlocked ? "" : elements.input.value;
    }

    if (elements.submitButton) {
      elements.submitButton.disabled = unlocked || !siteAccessGranted;
      elements.submitButton.textContent = unlocked
        ? "Acesso liberado"
        : siteAccessGranted
          ? "Validar codigo"
          : "Permissao necessaria";
    }

    if (elements.postUnlock) {
      elements.postUnlock.style.display = unlocked ? "block" : "none";
    }

    if (elements.description) {
      elements.description.textContent = siteAccessGranted
        ? "Escolha um conteúdo abaixo para solicitar o código e depois valide-o para liberar esta sessão."
        : 'Ative "Em todos os sites" nas permissoes da extensao para liberar o envio e a validacao do codigo nesta sessao.';
    }
  }

  function updateStatus(text) {
    if (elements.status) {
      elements.status.textContent = text;
    }
  }

  function formatExpiration(expiresAt) {
    if (!expiresAt) {
      return "";
    }

    return ` Expira em ${new Date(expiresAt).toLocaleTimeString()}.`;
  }

  function sendMessage(message) {
    return new Promise((resolve) => {
      let settled = false;
      const finish = (response) => {
        if (settled) {
          return;
        }

        settled = true;
        globalThis.clearTimeout(timeoutId);
        resolve(response);
      };
      const timeoutId = globalThis.setTimeout(() => {
        finish({
          ok: false,
          error: "A extensão não respondeu em 30 segundos. Recarregue-a e tente novamente."
        });
      }, MESSAGE_RESPONSE_TIMEOUT_MS);

      try {
        chrome.runtime.sendMessage(message, (response) => {
          if (chrome.runtime.lastError) {
            finish({
              ok: false,
              error: chrome.runtime.lastError.message || "Falha ao comunicar com a extensao."
            });
            return;
          }

          finish(response);
        });
      } catch (error) {
        finish({
          ok: false,
          error: error instanceof Error ? error.message : "Falha ao comunicar com a extensao."
        });
      }
    });
  }

  async function refreshLockState() {
    const response = await sendMessage({ type: "lock:getState" });
    await applyLockState(response);
  }

  function startPermissionPolling() {
    if (permissionPollId !== null) {
      return;
    }

    permissionPollId = globalThis.setInterval(async () => {
      const response = await sendMessage({ type: "lock:getState" });

      if (response?.siteAccessGranted !== false) {
        await applyLockState(response);
      }
    }, 2000);
  }

  function stopPermissionPolling() {
    if (permissionPollId === null) {
      return;
    }

    globalThis.clearInterval(permissionPollId);
    permissionPollId = null;
  }

  function calculateDaysLate(renewalDate) {
    const renewal = new Date(renewalDate + "T00:00:00");
    const now = new Date();
    const diffMs = now.getTime() - renewal.getTime();
    const days = Math.floor(diffMs / 86400000);
    return days > 0 ? days : 0;
  }

  function hidePendingOverlay() {
    stopPixPolling();
    if (elements.pendingOverlay) {
      elements.pendingOverlay.style.display = "none";
      elements.pendingOverlay.innerHTML = "";
    }
  }

  function showPendingProfile(profile, recipientKey) {
    const picker = elements.recipientPicker;
    if (picker) {
      picker.style.display = "none";
    }

    const overlay = elements.pendingOverlay;
    if (!overlay) {
      return;
    }

    const daysLate = calculateDaysLate(profile.renewalDate);
    const renewalFormatted = new Date(profile.renewalDate + "T00:00:00").toLocaleDateString("pt-BR");

    overlay.innerHTML = `
      <div class="pending-header">⚠️ PENDÊNCIA DE RENOVAÇÃO</div>
      <div class="pending-info">
        <div class="pending-info-row">
          <span class="pending-info-label">Perfil</span>
          <span>${escapeHtml(recipientKey)}</span>
        </div>
        <div class="pending-info-row">
          <span class="pending-info-label">E-mail</span>
          <span>${escapeHtml(profile.email)}</span>
        </div>
        <div class="pending-info-row">
          <span class="pending-info-label">Renovação</span>
          <span>${escapeHtml(renewalFormatted)}</span>
        </div>
        <div class="pending-info-row">
          <span class="pending-info-label">Valor</span>
          <span>${escapeHtml(profile.monthlyPrice)} / mês</span>
        </div>
        <div class="pending-info-row">
          <span class="pending-info-label">Status</span>
          <span class="pending-status-badge">⚠️ ATRASADO HÁ ${daysLate} DIAS</span>
        </div>
      </div>
      <div class="pending-message">
        Seu acesso está <strong>BLOQUEADO</strong> por falta de renovação. Pague agora via PIX para regularizar.
      </div>
      <button class="pending-pay-button" id="pending-pay-btn" type="button">
        🟢 PAGAR ${escapeHtml(profile.monthlyPrice)} VIA PIX
      </button>
      <button class="pending-back-button" id="pending-back-btn" type="button">
        ← Voltar aos destinatários
      </button>
    `;

    overlay.querySelector("#pending-pay-btn")?.addEventListener("click", () => {
      void startPixPayment(profile, recipientKey);
    });

    overlay.querySelector("#pending-back-btn")?.addEventListener("click", () => {
      hidePendingOverlay();
      if (picker) {
        picker.style.display = "block";
      }
    });

    overlay.style.display = "block";
    updateStatus("");
  }

  async function startPixPayment(profile, recipientKey) {
    const overlay = elements.pendingOverlay;
    if (!overlay) {
      return;
    }

    const payBtn = overlay.querySelector("#pending-pay-btn");
    if (payBtn) {
      payBtn.disabled = true;
      payBtn.textContent = "Gerando cobrança...";
    }

    const response = await sendMessage({
      type: "lock:createPixCharge",
      extensionId: currentExtensionId,
      recipientKey
    });

    if (!response?.ok) {
      updateStatus(response?.error || "Falha ao gerar cobrança PIX.");
      if (payBtn) {
        payBtn.disabled = false;
        payBtn.textContent = `🟢 PAGAR ${profile.monthlyPrice} VIA PIX`;
      }
      return;
    }

    showPixQrCode(response, profile, recipientKey);
  }

  function showPixQrCode(data, profile, recipientKey) {
    const overlay = elements.pendingOverlay;
    if (!overlay) {
      return;
    }

    overlay.innerHTML = `
      <div class="pix-container">
        <div class="pix-title">💳 PAGAMENTO PIX — ${escapeHtml(profile.monthlyPrice)}</div>
        <p style="color:#cbd5e1;font-size:14px;margin:0 0 14px">Escaneie o QR Code ou copie o código:</p>
        <div class="pix-qr-wrapper">
          <img src="${escapeAttribute(data.qrCodeBase64)}" alt="QR Code PIX" />
        </div>
        <button class="pix-copy-button" id="pix-copy-btn" type="button">📋 Copiar código PIX</button>
        <div class="pix-polling" id="pix-polling-indicator">
          <span class="pix-spinner"></span>
          Aguardando pagamento...
        </div>
        <button class="pending-back-button" id="pix-back-btn" type="button">
          ← Voltar
        </button>
      </div>
    `;

    overlay.querySelector("#pix-copy-btn")?.addEventListener("click", () => {
      void copyPixCode(data.qrCode);
    });

    overlay.querySelector("#pix-back-btn")?.addEventListener("click", () => {
      hidePendingOverlay();
      const picker = elements.recipientPicker;
      if (picker) {
        picker.style.display = "block";
      }
    });

    startPixPolling(data.transactionId, profile, recipientKey);
    updateStatus("");
  }

  async function copyPixCode(code) {
    try {
      await navigator.clipboard.writeText(code);
      const btn = elements.pendingOverlay?.querySelector("#pix-copy-btn");
      if (btn) {
        btn.textContent = "✅ Código copiado!";
        setTimeout(() => {
          btn.textContent = "📋 Copiar código PIX";
        }, 2000);
      }
    } catch (_error) {
      updateStatus("Não foi possível copiar. Selecione o código manualmente.");
    }
  }

  function startPixPolling(transactionId, profile, recipientKey) {
    stopPixPolling();

    pixPollingId = globalThis.setInterval(async () => {
      const response = await sendMessage({
        type: "lock:checkPixStatus",
        transactionId
      });

      if (!response?.ok) {
        return;
      }

      if (response.status === "paid") {
        stopPixPolling();
        await markPendingProfileCleared(recipientKey, transactionId);
        await ensureContentPicker({ force: true, silent: true });
        showPaymentSuccess(profile, recipientKey);
        return;
      }

      if (response.status === "expired") {
        stopPixPolling();
        const indicator = elements.pendingOverlay?.querySelector("#pix-polling-indicator");
        if (indicator) {
          indicator.className = "pix-expired";
          indicator.innerHTML = 'QR Code expirado. <button class="pending-back-button" style="margin-top:8px" id="pix-retry-btn" type="button">Gerar novo QR Code</button>';
          elements.pendingOverlay?.querySelector("#pix-retry-btn")?.addEventListener("click", () => {
            void startPixPayment(profile, recipientKey);
          });
        }
      }
    }, 5000);
  }

  function stopPixPolling() {
    if (pixPollingId !== null) {
      globalThis.clearInterval(pixPollingId);
      pixPollingId = null;
    }
  }

  function showPaymentSuccess(profile, recipientKey) {
    const overlay = elements.pendingOverlay;
    if (!overlay) {
      return;
    }

    overlay.innerHTML = `
      <div class="payment-success">
        <div class="payment-success-icon">✅</div>
        <div class="payment-success-title">PAGAMENTO CONFIRMADO!</div>
        <p class="payment-success-text">
          Seu pagamento de <strong>${escapeHtml(profile.monthlyPrice)}</strong> foi recebido com sucesso.
        </p>
        <div class="payment-wait-badge">Pagamento confirmado. Agora solicite o codigo de acesso.</div>
        <button class="pending-pay-button" id="payment-request-code-btn" type="button">
          Solicitar codigo para ${escapeHtml(recipientKey)}
        </button>
        <button class="pending-back-button" id="payment-back-btn" type="button">
          Voltar aos destinatarios
        </button>
        <div class="support-section">
          <div class="support-section-title">Se precisar, entre em contato:</div>
          <a class="support-link" href="mailto:${escapeAttribute(profile.supportEmail)}">
            <span class="support-link-icon">📧</span>
            Suporte: ${escapeHtml(profile.supportEmail)}
          </a>
          <a class="support-link support-link-whatsapp" href="${escapeAttribute(profile.supportWhatsApp)}" target="_blank" rel="noopener noreferrer">
            <span class="support-link-icon">📱</span>
            Falar no WhatsApp
          </a>
        </div>
      </div>
    `;

    overlay.querySelector("#payment-request-code-btn")?.addEventListener("click", () => {
      hidePendingOverlay();
      selectedContentKey = "";
      renderContentPicker();
      updateStatus("Escolha um conteúdo e depois um destinatário para solicitar o código.");
    });

    overlay.querySelector("#payment-back-btn")?.addEventListener("click", () => {
      hidePendingOverlay();
      const picker = elements.recipientPicker;
      if (picker) {
        picker.style.display = "block";
      }
    });

    updateStatus("");
  }

  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replaceAll("`", "&#96;");
  }
})();