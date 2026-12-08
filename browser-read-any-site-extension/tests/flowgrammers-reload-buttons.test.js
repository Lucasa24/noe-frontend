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

function extract(startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.notEqual(start, -1, `Missing source marker: ${startMarker}`);
  assert.ok(end > start, `Missing end marker: ${endMarker}`);
  return source.slice(start, end).trim();
}

const configure = extract('  function configureReloadButtons() {', '  async function handleReloadExtension() {');
const isFlowgrammers = extract('  function isFlowgrammersBrowserRead() {', '  function isSharedBrowserRead() {');
const findClean = extract('  async function findFlowgrammersCleanExtension() {', '  async function forceReloadCompanionExtension(extensionId) {');
const reloadCompanion = extract('  async function handleReloadCompanionExtension() {', '  async function findFlowgrammersCleanExtension() {');

test('Flowgrammers Browser Read shows its own reload and the Flowgrammers Clean reload', () => {
  assert.match(source, /FLOWGRAMMERS_BROWSER_READ_ID = "bioajcjmagbibhnleajecienfednodib"/);
  assert.match(html, /id="reload-extension"/);
  assert.match(html, /id="reload-companion-extension"/);
  assert.ok(manifest.permissions.includes('management'));

  const ownButton = { textContent: '', disabled: false };
  const companionButton = { textContent: '', disabled: false, hidden: true };
  const ownHelp = { textContent: '', hidden: false };
  const companionHelp = { textContent: '', hidden: true };
  const context = {
    elements: { reloadButton: ownButton, companionReloadButton: companionButton },
    selectedContentKey: '',
    isAcademyPassBrowserRead: () => false,
    isFlowgrammersBrowserRead: () => true,
    isSharedBrowserRead: () => false,
    DTC_EXPERIENCE_CONTENT_KEY: 'dtc-experience',
    AUTONEXT_CONTENT_KEY: 'comunidade-autonext-vibestack',
    COMBO_VITALICIO_CONTENT_KEY: 'combo-vitalicio-leandro-ladeira',
    EDU_LED_CONTENT_KEY: 'edu-led-growth',
    document: {
      querySelector(selector) {
        return selector === '#reload-extension-help' ? ownHelp : companionHelp;
      }
    }
  };

  vm.runInNewContext(`${configure}\nconfigureReloadButtons();`, context);
  assert.equal(ownButton.textContent, '♻ Recarregar Browser Read — Flowgrammers');
  assert.equal(companionButton.hidden, false);
  assert.equal(companionButton.textContent, '♻ Recarregar Flowgrammers Clean');
  assert.match(ownHelp.textContent, /Browser Read do Flowgrammers/);
  assert.match(companionHelp.textContent, /Flowgrammers Clean/);
});

test('Flowgrammers Browser Read detection is scoped to the installed Browser Read ID', () => {
  const yes = { chrome: { runtime: { id: 'bioajcjmagbibhnleajecienfednodib' } }, FLOWGRAMMERS_BROWSER_READ_ID: 'bioajcjmagbibhnleajecienfednodib' };
  const no = { chrome: { runtime: { id: 'another-extension-id' } }, FLOWGRAMMERS_BROWSER_READ_ID: 'bioajcjmagbibhnleajecienfednodib' };
  vm.runInNewContext(`${isFlowgrammers}\nglobalThis.detected = isFlowgrammersBrowserRead();`, yes);
  vm.runInNewContext(`${isFlowgrammers}\nglobalThis.detected = isFlowgrammersBrowserRead();`, no);
  assert.equal(yes.detected, true);
  assert.equal(no.detected, false);
});

test('Flowgrammers Clean lookup matches the exact installed extension identity', async () => {
  const extension = {
    id: 'flowgrammers-clean-id',
    type: 'extension',
    name: '(BAN) Clicar em (Quando você clicar na Extensão DÁ BAN) - Kiwify',
    description: 'OFF bloqueia Kiwify. ON libera por sessão e aplica clean em todo reload.',
    enabled: true
  };
  const context = {
    chrome: { management: { getAll: async () => [extension] } },
    FLOWGRAMMERS_CLEAN_EXTENSION_NAME: extension.name,
    FLOWGRAMMERS_CLEAN_EXTENSION_DESCRIPTION: extension.description
  };
  vm.runInNewContext(`${findClean}\nglobalThis.find = findFlowgrammersCleanExtension;`, context);
  assert.equal((await context.find()).id, extension.id);

  context.chrome.management.getAll = async () => [];
  await assert.rejects(context.find(), /não foi encontrada/);

  context.chrome.management.getAll = async () => [extension, { ...extension, id: 'duplicate-id' }];
  await assert.rejects(context.find(), /Mais de uma extensão/);
});

test('Flowgrammers Clean reload toggles only the identified extension and verifies it is enabled', async () => {
  const extension = { id: 'flowgrammers-clean-id', enabled: true, version: '1.3.2' };
  const calls = [];
  const statuses = [];
  const button = { disabled: false, textContent: '♻ Recarregar Flowgrammers Clean' };
  const context = {
    isAcademyPassBrowserRead: () => false,
    isFlowgrammersBrowserRead: () => true,
    isSharedBrowserRead: () => false,
    selectedContentKey: '',
    DTC_EXPERIENCE_CONTENT_KEY: 'dtc-experience',
    AUTONEXT_CONTENT_KEY: 'comunidade-autonext-vibestack',
    COMBO_VITALICIO_CONTENT_KEY: 'combo-vitalicio-leandro-ladeira',
    EDU_LED_CONTENT_KEY: 'edu-led-growth',
    elements: { companionReloadButton: button },
    updateStatus: value => statuses.push(value),
    findFlowgrammersCleanExtension: async () => extension,
    chrome: {
      management: {
        setEnabled: async (id, enabled) => {
          calls.push([id, enabled]);
          extension.enabled = enabled;
        },
        get: async id => id === extension.id ? extension : null
      }
    },
    setTimeout: callback => { callback(); return 1; }
  };

  vm.runInNewContext(`${reloadCompanion}\nglobalThis.run = handleReloadCompanionExtension;`, context);
  await context.run();

  assert.deepEqual(calls, [
    ['flowgrammers-clean-id', false],
    ['flowgrammers-clean-id', true]
  ]);
  assert.equal(extension.enabled, true);
  assert.equal(button.disabled, false);
  assert.equal(button.textContent, '♻ Recarregar Flowgrammers Clean');
  assert.ok(statuses.some(status => /Flowgrammers Clean .*recarregada/.test(status)));
});
