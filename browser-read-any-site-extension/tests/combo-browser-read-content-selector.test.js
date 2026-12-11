'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const CENTRAL = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const PIXEL = 'aachjpoooepljhlphhaplfijppgbjdfp';
const COMBO_BROWSER_READ = 'miipjameglmiodjjgghegcidmkiefmlg';
const ASIMOV = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const SUBIDO = 'kjadaimbcapjhdfeafmopnbfdbgofdko';
const RHAWK = 'ebfndfgcpnomfmbnpfhnghbemgogoehl';
const KETRIM_EMAIL = 'ketrym18@gmail.com';

process.env.ALLOWED_EXTENSION_IDS = [CENTRAL, PIXEL].join(',');
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [CENTRAL]: {
    Ketrim: KETRIM_EMAIL,
    John: 'john@example.com',
    'Gabriel Solano': 'gabriel@example.com',
    'Daniel Lins': 'daniel@example.com'
  },
  [PIXEL]: { Ketrim: KETRIM_EMAIL },
  [ASIMOV]: { Ketrim: KETRIM_EMAIL, 'Asimov Member': 'asimov@example.com' },
  [SUBIDO]: { Ketrim: KETRIM_EMAIL, 'Subido Member': 'subido@example.com' },
  [RHAWK]: { Ketrim: KETRIM_EMAIL, 'RHAWK Member': 'rhawk@example.com' }
});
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

const accessService = require('../lib/access-service');
const contentAccess = require('../lib/content-access');

test('Combo Browser Read exposes ASIMOV, Subido and RHAWK using their own MAPs', () => {
  const contents = contentAccess.getPublicAccessContents(COMBO_BROWSER_READ);
  const byKey = new Map(contents.map((item) => [item.key, item]));
  const expected = [
    ['asimov', ASIMOV, 'ASIMOV', 'https://hub.asimov.academy/login/'],
    ['subido-de-trafego', SUBIDO, 'Subido de Tráfego', 'https://hotmart.com/pt-br/club/'],
    ['rhawk-pro', RHAWK, 'RHAWK.pro', 'https://rhawk.pro/dominio']
  ];

  for (const [contentKey, mapId, label, url] of expected) {
    const item = byKey.get(contentKey);
    assert.ok(item, contentKey);
    assert.equal(item.label, label);
    assert.equal(item.url, url);
    assert.equal(item.available, true);
    assert.ok(item.recipients.some((recipient) => recipient.key === 'Ketrim'), contentKey);
    assert.equal(contentAccess.getContentSelectorConfigId(COMBO_BROWSER_READ, contentKey), mapId);
    assert.equal(
      contentAccess.resolveContentRecipientKey({
        extensionId: COMBO_BROWSER_READ,
        contentKey,
        recipientKey: 'Ketrim'
      }),
      'Ketrim'
    );
    assert.equal(
      accessService.resolveRecipientEmail({ extensionId: mapId, recipientKey: 'Ketrim' }),
      KETRIM_EMAIL
    );
    assert.ok(process.env.ALLOWED_EXTENSION_IDS.split(',').includes(mapId), mapId);
  }

  for (const key of [
    'combo-vitalicio-leandro-ladeira',
    'ai-coding',
    'edu-led-growth',
    'comunidade-autonext-vibestack'
  ]) assert.ok(byKey.has(key), key);

  const dvdContents = contentAccess.getPublicAccessContents(CENTRAL);
  for (const [contentKey] of expected) {
    assert.ok(!dvdContents.some((item) => item.key === contentKey), contentKey);
  }
});

test('Combo Browser Read includes Ketrim in AI CODING, EDU-LED GROWTH and AutoNext & VibeStack', () => {
  const contents = contentAccess.getPublicAccessContents(COMBO_BROWSER_READ);
  const expectedKeys = [
    'ai-coding',
    'edu-led-growth',
    'comunidade-autonext-vibestack'
  ];

  for (const contentKey of expectedKeys) {
    const item = contents.find((content) => content.key === contentKey);
    assert.ok(item, contentKey);
    assert.ok(item.recipients.some((recipient) => recipient.key === 'Ketrim'), contentKey);
    assert.equal(
      contentAccess.resolveContentRecipientKey({
        extensionId: COMBO_BROWSER_READ,
        contentKey,
        recipientKey: 'Ketrim'
      }),
      'Ketrim'
    );
    assert.equal(
      accessService.resolveRecipientEmail({ extensionId: CENTRAL, recipientKey: 'Ketrim' }),
      KETRIM_EMAIL
    );
  }
});


test('PIXEL AI HUB includes Ketrim from its dedicated MAP', () => {
  const item = contentAccess.getPublicAccessContents(PIXEL)
    .find((content) => content.key === 'pixel-ai-hub');

  assert.ok(item, 'pixel-ai-hub');
  assert.equal(item.available, true);
  assert.ok(item.recipients.some((recipient) => recipient.key === 'Ketrim'));
  assert.equal(contentAccess.getContentSelectorConfigId(PIXEL, 'pixel-ai-hub'), PIXEL);
  assert.equal(
    contentAccess.resolveContentRecipientKey({
      extensionId: PIXEL,
      contentKey: 'pixel-ai-hub',
      recipientKey: 'Ketrim'
    }),
    'Ketrim'
  );
  assert.equal(
    accessService.resolveRecipientEmail({ extensionId: PIXEL, recipientKey: 'Ketrim' }),
    KETRIM_EMAIL
  );
});
