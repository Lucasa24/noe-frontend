'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const RUNTIME_ID = 'ndicahlhcldlopbcpgddleghnanhfcnc';
const HOST = 'vincisociety.curseduca.pro';
const { getRemoteSiteStyles } = require('../lib/remote-site-styles');
const endpoint = require('../api/extension-site-styles');
const serviceWorker = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const contentScript = fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8');
const blockedScript = fs.readFileSync(path.join(ROOT, 'blocked.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));

function createResponse() {
  return {
    headers: {},
    statusCode: 200,
    body: null,
    ended: false,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
    end() {
      this.ended = true;
      return this;
    }
  };
}

test('remote stylesheet is restricted to the Browser Read Any Site runtime ID', () => {
  const styles = getRemoteSiteStyles(RUNTIME_ID);
  assert.equal(styles.length, 1);
  assert.equal(styles[0].host, HOST);
  assert.equal(styles[0].enabled, true);
  assert.equal(getRemoteSiteStyles('another-extension-id').length, 0);
});

test('remote stylesheet covers the five selected Formação Social Media interface targets', () => {
  const css = getRemoteSiteStyles(RUNTIME_ID)[0].css;
  const selectors = [
    'aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div:nth-of-type(2) > div.flex.flex-row > p.font-bold.text-2xs',
    'aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div.relative:nth-of-type(1)',
    'main.font-app.flex .interactions-container button:has(svg.lucide-star)',
    '[role="tabpanel"] div.comment.relative:has(.editor-container.w-full)',
    '[role="tabpanel"] div.flex.items-start > div.flex.items-center:has(> span.text-gray-800.border)'
  ];

  for (const selector of selectors) {
    assert.ok(css.includes(selector), 'missing selected target selector: ' + selector);
  }
  assert.equal((css.match(/display:\s*none\s*!important/g) || []).length, 1);
});

test('remote stylesheet endpoint authenticates requests and returns only the matching extension rules', () => {
  const previousToken = process.env.WEBHOOK_TOKEN;
  process.env.WEBHOOK_TOKEN = 'remote-styles-test-token';

  try {
    const denied = createResponse();
    endpoint({
      method: 'POST',
      headers: { authorization: 'Bearer wrong-token' },
      body: { extensionId: RUNTIME_ID }
    }, denied);
    assert.equal(denied.statusCode, 401);
    assert.equal(denied.body.error, 'unauthorized');

    const allowed = createResponse();
    endpoint({
      method: 'POST',
      headers: { authorization: 'Bearer remote-styles-test-token' },
      body: { extensionId: RUNTIME_ID }
    }, allowed);
    assert.equal(allowed.statusCode, 200);
    assert.equal(allowed.body.ok, true);
    assert.equal(allowed.body.styles.length, 1);
    assert.equal(allowed.body.styles[0].host, HOST);

    const otherExtension = createResponse();
    endpoint({
      method: 'POST',
      headers: { authorization: 'Bearer remote-styles-test-token' },
      body: { extensionId: 'another-extension-id' }
    }, otherExtension);
    assert.equal(otherExtension.statusCode, 200);
    assert.deepEqual(otherExtension.body.styles, []);

    const options = createResponse();
    endpoint({ method: 'OPTIONS', headers: {} }, options);
    assert.equal(options.statusCode, 204);
    assert.equal(options.ended, true);
  } finally {
    if (previousToken === undefined) {
      delete process.env.WEBHOOK_TOKEN;
    } else {
      process.env.WEBHOOK_TOKEN = previousToken;
    }
  }
});

test('service worker caches remote styles, limits allowed hosts, and exposes the refresh message', () => {
  assert.match(serviceWorker, /REMOTE_SITE_STYLES_CACHE_TTL_MS = 5 \* 60 \* 1000/);
  assert.match(serviceWorker, /REMOTE_SITE_STYLE_ALLOWED_HOSTS = new Set\(\["vincisociety\.curseduca\.pro"\]\)/);
  assert.match(serviceWorker, /buildSiblingApiUrl\(config\.webhookUrl, "extension-site-styles"\)/);
  assert.match(serviceWorker, /message\?\.type === "lock:getRemoteSiteStyles"/);
  assert.match(serviceWorker, /function normalizeRemoteSiteStyles\(value\)/);
});

test('profile startup forces remote config and styles refresh and updates restored extension pages', () => {
  assert.match(serviceWorker, /async function refreshRemoteStartupData\(reason\)/);
  assert.match(serviceWorker, /await refreshRemoteStartupData\("startup"\)/);
  assert.match(serviceWorker, /await refreshRemoteStartupData\("installed"\)/);
  assert.match(serviceWorker, /getRemoteSiteStyles\(\{ forceRefresh: true \}\)/);
  assert.match(serviceWorker, /if \(!forceRefresh && cachedStyles/);
  assert.match(serviceWorker, /STARTUP_REMOTE_REFRESH_KEY/);
  assert.match(contentScript, /changes\[STARTUP_REMOTE_REFRESH_KEY\]/);
  assert.match(contentScript, /state\.recipientPickerReady = false/);
  assert.match(blockedScript, /changes\[STARTUP_REMOTE_REFRESH_KEY\]/);
  assert.match(blockedScript, /contentPickerReady = false/);
});

test('content script applies and periodically refreshes server-managed CSS without local selectors', () => {
  assert.match(contentScript, /lock:getRemoteSiteStyles/);
  assert.match(contentScript, /function applyRemoteSiteStyles\(styles\)/);
  assert.match(contentScript, /function startRemoteSiteStylePolling\(\)/);
  assert.match(contentScript, /REMOTE_SITE_STYLE_REFRESH_INTERVAL_MS/);
  assert.match(contentScript, /document\.visibilityState === "visible"/);
  assert.doesNotMatch(contentScript, /FORMACAO_SOCIAL_MEDIA_VISUAL_CLEANUP_CSS/);
  assert.equal(manifest.version, '1.3.93');
});

test('dedicated course startup and visible tab refresh request fresh remote styles', () => {
  assert.match(serviceWorker, /chrome\.runtime\.id === BROWSER_READ_ANY_SITE_RUNTIME_ID && message\.forceRefresh === true/);
  assert.match(contentScript, /REMOTE_SITE_STYLE_REFRESH_INTERVAL_MS = 30 \* 1000/);
  assert.match(contentScript, /loadRemoteSiteStyles\(\{ forceRefresh: true \}\)/);
  assert.match(contentScript, /window\.addEventListener\("pageshow"/);
  assert.match(serviceWorker, /remoteStyleRequestInFlight/);
});
