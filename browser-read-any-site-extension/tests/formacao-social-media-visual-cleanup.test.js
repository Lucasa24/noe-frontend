'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const contentScript = fs.readFileSync(path.join(root, 'content.js'), 'utf8');
const { getRemoteSiteStyles } = require('../lib/remote-site-styles');
const RUNTIME_ID = 'ndicahlhcldlopbcpgddleghnanhfcnc';
const HOST = 'vincisociety.curseduca.pro';

test('Formação Social Media visual cleanup is delivered remotely for its exact host', () => {
  const styles = getRemoteSiteStyles(RUNTIME_ID);
  assert.equal(styles.length, 1);
  assert.equal(styles[0].host, HOST);
  assert.equal(styles[0].enabled, true);
});

test('remote visual cleanup hides the selected targets and the lesson header identity without hiding the whole page', () => {
  const css = getRemoteSiteStyles(RUNTIME_ID)[0].css;
  const selectors = [
    'aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div:nth-of-type(2) > div.flex.flex-row > p.font-bold.text-2xs',
    'aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div.relative:nth-of-type(1)',
    'main.font-app.flex [class~="items-center"]:has(> [class~="rounded-full"][class~="w-10"][class~="h-10"])',
    'main.font-app.flex [class~="items-center"]:has(> [class~="rounded-full"][class~="w-9"][class~="h-9"])',
    'main.font-app.flex .interactions-container button:has(svg.lucide-star)',
    '[role="tabpanel"] div.comment.relative:has(.editor-container.w-full)',
    '[role="tabpanel"] div.flex.items-start > div.flex.items-center:has(> span.text-gray-800.border)'
  ];

  for (const selector of selectors) {
    assert.ok(css.includes(selector), 'missing selected target selector: ' + selector);
  }

  assert.equal((css.match(/display:\s*none\s*!important/g) || []).length, 1);
  assert.match(css, /revision|w-10/);
  assert.doesNotMatch(css, /body|main\s*\{|\*\s*\{/);
});

test('content script fetches and applies the stylesheet only on the Formação Social Media host', () => {
  assert.match(contentScript, /location\.hostname !== REMOTE_SITE_STYLE_HOST/);
  assert.match(contentScript, /lock:getRemoteSiteStyles/);
  assert.match(contentScript, /applyRemoteSiteStyles/);
  assert.doesNotMatch(contentScript, /FORMACAO_SOCIAL_MEDIA_VISUAL_CLEANUP_CSS/);
});
