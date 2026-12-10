'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));

function collectManifestFiles() {
  const files = [];
  if (manifest.background?.service_worker) files.push(manifest.background.service_worker);
  if (manifest.options_page) files.push(manifest.options_page);
  for (const scriptGroup of manifest.content_scripts || []) {
    files.push(...(scriptGroup.js || []), ...(scriptGroup.css || []));
  }
  for (const resourceGroup of manifest.web_accessible_resources || []) {
    files.push(...(resourceGroup.resources || []));
  }
  for (const iconPath of Object.values(manifest.icons || {})) files.push(iconPath);
  if (manifest.action?.default_icon && typeof manifest.action.default_icon === 'object') {
    files.push(...Object.values(manifest.action.default_icon));
  }
  return [...new Set(files)];
}

test('every file declared by the extension manifest exists in the package source', () => {
  const missing = collectManifestFiles().filter((file) => !fs.existsSync(path.join(ROOT, file)));
  assert.deepEqual(missing, [], 'Missing manifest assets: ' + missing.join(', '));
});

test('every service-worker importScripts dependency exists', () => {
  const workerPath = path.join(ROOT, manifest.background.service_worker);
  const worker = fs.readFileSync(workerPath, 'utf8');
  const imports = [...worker.matchAll(/importScripts\(([^)]*)\)/g)];
  const missing = [];
  for (const match of imports) {
    for (const file of match[1].matchAll(/['"]([^'"]+)['"]/g)) {
      if (!fs.existsSync(path.join(ROOT, file[1]))) missing.push(file[1]);
    }
  }
  assert.deepEqual(missing, [], 'Missing service-worker imports: ' + missing.join(', '));
});

test('every local JavaScript file referenced by packaged HTML exists', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((file) => file.endsWith('.html'));
  const missing = [];
  for (const htmlFile of htmlFiles) {
    const html = fs.readFileSync(path.join(ROOT, htmlFile), 'utf8');
    for (const match of html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)) {
      const source = match[1];
      if (/^(?:[a-z]+:)?\/\//i.test(source) || source.startsWith('data:')) continue;
      const localPath = path.resolve(ROOT, source);
      if (!localPath.startsWith(ROOT + path.sep) || !fs.existsSync(localPath)) missing.push(htmlFile + ' -> ' + source);
    }
  }
  assert.deepEqual(missing, [], 'Missing HTML script assets: ' + missing.join(', '));
});
