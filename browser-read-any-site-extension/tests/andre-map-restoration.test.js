'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const INVICTUS = 'kdiclmpfoijaodmpobpfnakglkpclijl';
const PRE_VENDAS = 'kjclfjfidoohlndnjldcbcjomjlcgicd';
const ASIMOV = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const PIXEL = 'aachjpoooepljhlphhaplfijppgbjdfp';
const CURSOS_DVD = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const COMBO_BROWSER_READ = 'miipjameglmiodjjgghegcidmkiefmlg';
const ANDRE = 'decoex02@gmail.com';
const ADMIN = 'lucasalvarezempresa@gmail.com';

process.env.ALLOWED_EXTENSION_IDS = [
  INVICTUS, PRE_VENDAS, ASIMOV, PIXEL, CURSOS_DVD, COMBO_BROWSER_READ
].join(',');

process.env.EXTENSION_EMAIL_MAP = JSON.stringify({});
for (const key of [
  'EXTENSION_EMAIL_MAP_OVERRIDES',
  'EXTENSION_EMAIL_MAP_ADDITIONS',
  'EXTENSION_EMAIL_MAP_ADDITIONS_2',
  'EXTENSION_EMAIL_MAP_ADDITIONS_3',
  'EXTENSION_EMAIL_MAP_BLACK2026',
  'EXTENSION_EMAIL_MAP_BLACK2026_2',
  'EXTENSION_EMAIL_MAP_BLACK2026_3',
  'EXTENSION_EMAIL_MAP_BLACK2026_4'
]) process.env[key] = '{}';

process.env.EXTENSION_EMAIL_MAP_ADDITIONS_4 = JSON.stringify({
  [INVICTUS]: { andre: ANDRE },
  [PRE_VENDAS]: { andre: ANDRE },
  [ASIMOV]: { 'André': ANDRE + ',' + ADMIN },
  [PIXEL]: { 'André': ANDRE + ',' + ADMIN },
  [CURSOS_DVD]: { 'André': ANDRE }
});

const core = require('../lib/access-service-core');
const content = require('../lib/content-access');

test('restores André in the five historically confirmed extension maps', () => {
  const expected = [
    [INVICTUS, 'andre', ANDRE],
    [PRE_VENDAS, 'andre', ANDRE],
    [ASIMOV, 'André', ANDRE],
    [PIXEL, 'André', ANDRE],
    [CURSOS_DVD, 'André', ANDRE]
  ];

  for (const [extensionId, recipientKey, email] of expected) {
    const recipient = core.listRecipientsForExtension(extensionId)
      .find(item => item.key === recipientKey);
    assert.ok(recipient, extensionId);
    assert.equal(recipient.label, 'André', extensionId);
    assert.equal(
      core.resolveRecipientEmail({ extensionId, recipientKey }),
      email,
      extensionId
    );
  }
});

test('shows André only in content entries whose explicit allowlist includes him', () => {
  const dvd = content.getPublicAccessContents(CURSOS_DVD);
  const recipients = key => dvd.find(item => item.key === key)?.recipients ?? [];
  const hasAndre = key => recipients(key).some(item => item.label === 'André');

  assert.equal(hasAndre('comunidade-growth-hackers'), true);
  assert.equal(hasAndre('dtc-experience'), false);
  assert.equal(hasAndre('dtc-viral-lab'), false);

  const pixel = content.getPublicAccessContents(PIXEL)
    .find(item => item.key === 'pixel-ai-hub');
  assert.ok(pixel?.recipients.some(item => item.label === 'André'));

  const combo = content.getPublicAccessContents(COMBO_BROWSER_READ)
    .find(item => item.key === 'asimov');
  assert.ok(combo?.recipients.some(item => item.label === 'André'));
});
