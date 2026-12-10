'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(ROOT, 'blocked.js'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'blocked.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));

const SKOOL_BROWSER_READ_ID = 'jncbkkimmoapjemleedmklnlgiioiffj';
const SKOOL_CLEAN_EXTENSION_ID = 'ooiblmcdghfoadkjeinadlkdkefejioc';

function extract(startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.notEqual(start, -1, 'Missing source marker: ' + startMarker);
  assert.ok(end > start, 'Missing end marker: ' + endMarker);
  return source.slice(start, end).trim();
}

const configure = extract('  function configureReloadButtons() {', '  async function handleReloadExtension() {');
const isSkool = extract('  function isSkoolBrowserRead() {', '  function isAcademyPassBrowserRead() {');
const reloadHandler = extract('  async function handleReloadCompanionExtension() {', '  async function findSkoolCleanExtension() {');
const findSkool = extract('  async function findSkoolCleanExtension() {', '  async function findFlowgrammersCleanExtension() {');

test('Skool Browser Read identifies the exact profile and companion extension IDs', () => {
  assert.match(source, /SKOOL_BROWSER_READ_ID = "jncbkkimmoapjemleedmklnlgiioiffj"/);
  assert.match(source, /SKOOL_CLEAN_EXTENSION_ID = "ooiblmcdghfoadkjeinadlkdkefejioc"/);
  assert.ok(manifest.permissions.includes('management'));
  assert.equal(manifest.version, '1.3.82');
  assert.match(html, /id="reload-companion-extension"/);

  const context = {
    chrome: { runtime: { id: SKOOL_BROWSER_READ_ID } },
    SKOOL_BROWSER_READ_ID
  };
  vm.runInNewContext(isSkool + '\nglobalThis.detected = isSkoolBrowserRead();', context);
  assert.equal(context.detected, true);

  context.chrome.runtime.id = 'another-extension-id';
  vm.runInNewContext(isSkool + '\nglobalThis.detected = isSkoolBrowserRead();', context);
  assert.equal(context.detected, false);
});

test('Skool Browser Read displays both reload controls with Skool-specific labels', () => {
  const ownButton = { textContent: '', disabled: false };
  const companionButton = { textContent: '', disabled: false, hidden: true };
  const ownHelp = { textContent: '', hidden: false };
  const companionHelp = { textContent: '', hidden: true };

  const context = {
    elements: { reloadButton: ownButton, companionReloadButton: companionButton },
    selectedContentKey: '',
    isSkoolBrowserRead: () => true,
    isAcademyPassBrowserRead: () => false,
    isFlowgrammersBrowserRead: () => false,
    isSharedBrowserRead: () => false,
    DTC_EXPERIENCE_CONTENT_KEY: 'dtc-experience',
    AUTONEXT_CONTENT_KEY: 'autonext',
    COMBO_VITALICIO_CONTENT_KEY: 'combo-vitalicio',
    EDU_LED_CONTENT_KEY: 'edu-led',
    document: {
      querySelector(selector) {
        if (selector === '#reload-extension-help') return ownHelp;
        if (selector === '#reload-companion-help') return companionHelp;
        return null;
      }
    }
  };

  vm.runInNewContext(configure + '\nconfigureReloadButtons();', context);

  assert.equal(ownButton.textContent, '♻ Recarregar Browser Read — Skool');
  assert.equal(companionButton.hidden, false);
  assert.equal(companionButton.textContent, '♻ Recarregar Skool Clean');
  assert.match(ownHelp.textContent, /Browser Read do Skool/);
  assert.equal(companionHelp.hidden, false);
  assert.match(companionHelp.textContent, /extensão Skool Clean/);
});

test('Skool Clean lookup accepts only the exact installed extension ID', async () => {
  const extension = {
    id: SKOOL_CLEAN_EXTENSION_ID,
    type: 'extension',
    enabled: true,
    version: '1.4.6'
  };
  const requestedIds = [];
  const context = {
    SKOOL_CLEAN_EXTENSION_ID,
    chrome: {
      management: {
        get: async (id) => {
          requestedIds.push(id);
          return id === extension.id ? extension : null;
        }
      }
    }
  };

  vm.runInNewContext(findSkool + '\nglobalThis.find = findSkoolCleanExtension;', context);
  assert.equal((await context.find()).id, SKOOL_CLEAN_EXTENSION_ID);
  assert.deepEqual(requestedIds, [SKOOL_CLEAN_EXTENSION_ID]);

  context.chrome.management.get = async () => null;
  await assert.rejects(context.find(), /Skool Clean não foi encontrada/);
});

test('Skool Clean reload toggles only that extension and verifies it is enabled', async () => {
  const extension = {
    id: SKOOL_CLEAN_EXTENSION_ID,
    type: 'extension',
    enabled: true,
    version: '1.4.6'
  };
  const calls = [];
  const statuses = [];
  const button = { disabled: false, textContent: '♻ Recarregar Skool Clean' };

  const context = {
    isSkoolBrowserRead: () => true,
    isAcademyPassBrowserRead: () => false,
    isFlowgrammersBrowserRead: () => false,
    isSharedBrowserRead: () => false,
    selectedContentKey: '',
    DTC_EXPERIENCE_CONTENT_KEY: 'dtc-experience',
    AUTONEXT_CONTENT_KEY: 'autonext',
    COMBO_VITALICIO_CONTENT_KEY: 'combo-vitalicio',
    EDU_LED_CONTENT_KEY: 'edu-led',
    elements: { companionReloadButton: button },
    updateStatus: (value) => statuses.push(value),
    findSkoolCleanExtension: async () => extension,
    chrome: {
      management: {
        setEnabled: async (id, enabled) => {
          calls.push([id, enabled]);
          extension.enabled = enabled;
        },
        get: async (id) => id === extension.id ? extension : null
      }
    },
    setTimeout: (callback) => {
      callback();
      return 1;
    }
  };

  vm.runInNewContext(reloadHandler + '\nglobalThis.run = handleReloadCompanionExtension;', context);
  await context.run();

  assert.deepEqual(calls, [
    [SKOOL_CLEAN_EXTENSION_ID, false],
    [SKOOL_CLEAN_EXTENSION_ID, true]
  ]);
  assert.equal(extension.enabled, true);
  assert.equal(button.disabled, false);
  assert.equal(button.textContent, '♻ Recarregar Skool Clean');
  assert.ok(statuses.some((status) => /Skool Clean v1\.4\.6 recarregada/.test(status)));
  assert.ok(statuses.some((status) => /Liberar agora/.test(status)));
});

test('Skool Clean reload reports a missing extension and restores the button', async () => {
  const statuses = [];
  const button = { disabled: false, textContent: '♻ Recarregar Skool Clean' };
  const context = {
    isSkoolBrowserRead: () => true,
    isAcademyPassBrowserRead: () => false,
    isFlowgrammersBrowserRead: () => false,
    isSharedBrowserRead: () => false,
    selectedContentKey: '',
    DTC_EXPERIENCE_CONTENT_KEY: 'dtc-experience',
    AUTONEXT_CONTENT_KEY: 'autonext',
    COMBO_VITALICIO_CONTENT_KEY: 'combo-vitalicio',
    EDU_LED_CONTENT_KEY: 'edu-led',
    elements: { companionReloadButton: button },
    updateStatus: (value) => statuses.push(value),
    findSkoolCleanExtension: async () => {
      throw new Error('A extensão Skool Clean não foi encontrada neste perfil.');
    }
  };

  vm.runInNewContext(reloadHandler + '\nglobalThis.run = handleReloadCompanionExtension;', context);
  await context.run();

  assert.equal(button.disabled, false);
  assert.equal(button.textContent, '♻ Recarregar Skool Clean');
  assert.ok(statuses.some((status) => /Não foi possível recarregar Skool Clean/.test(status)));
});
