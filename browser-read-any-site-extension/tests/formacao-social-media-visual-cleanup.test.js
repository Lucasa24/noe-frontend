'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const source = fs.readFileSync(
  path.join(__dirname, '..', 'content.js'),
  'utf8'
);

test('visual cleanup is scoped to the Formação Social Media Curseduca host', () => {
  assert.match(
    source,
    /if \(location\.hostname === "vincisociety\\.curseduca\\.pro"\) \{\s*style\.textContent \+= FORMacao_SOCIAL_MEDIA_VISUAL_CLEANUP_CSS;/
  );
});

test('visual cleanup covers the five selected visual targets without removing parent page sections', () => {
  const cssMatch = source.match(
    /const FORMacao_SOCIAL_MEDIA_VISUAL_CLEANUP_CSS = `([\s\S]*?)`;/
  );
  assert.ok(cssMatch, 'cleanup CSS constant should exist');

  const css = cssMatch[1];
  const selectors = [
    'aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div:nth-of-type(2) > div.flex.flex-row > p.font-bold.text-2xs',
    'aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div.relative:nth-of-type(1)',
    'main.font-app.flex .interactions-container button:has(svg.lucide-star)',
    '[role="tabpanel"] div.comment.relative:has(.editor-container.w-full)',
    '[role="tabpanel"] div.flex.items-start > div.flex.items-center:has(> span.text-gray-800.border)'
  ];

  for (const selector of selectors) {
    assert.ok(css.includes(selector), `missing selected target selector: ${selector}`);
  }

  assert.equal((css.match(/display:\s*none\s*!important/g) || []).length, selectors.length);
});
