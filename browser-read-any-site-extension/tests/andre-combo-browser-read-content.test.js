'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const CENTRAL = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const COMBO_RUNTIME = 'miipjameglmiodjjgghegcidmkiefmlg';
const ASIMOV = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const SUBIDO = 'kjadaimbcapjhdfeafmopnbfdbgofdko';
const RHAWK = 'ebfndfgcpnomfmbnpfhnghbemgogoehl';
const ANDRE = 'decoex02@gmail.com';

process.env.ALLOWED_EXTENSION_IDS = [CENTRAL, COMBO_RUNTIME, ASIMOV, SUBIDO, RHAWK].join(',');
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [CENTRAL]: {},
  [ASIMOV]: {},
  [SUBIDO]: {},
  [RHAWK]: {}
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

process.env.EXTENSION_EMAIL_MAP_ADDITIONS_4 = JSON.stringify({
  [CENTRAL]: { 'André': ANDRE },
  [ASIMOV]: { 'André': ANDRE + ',lucasalvarezempresa@gmail.com' },
  [SUBIDO]: { 'André': ANDRE },
  [RHAWK]: { 'André': ANDRE }
});

const service = require('../lib/access-service');
const content = require('../lib/content-access');

test('André appears in every content of the Combo Browser Read selector', () => {
  const contents = content.getPublicAccessContents(COMBO_RUNTIME);
  const expected = [
    ['combo-vitalicio-leandro-ladeira', CENTRAL],
    ['ai-coding', CENTRAL],
    ['edu-led-growth', CENTRAL],
    ['comunidade-autonext-vibestack', CENTRAL],
    ['asimov', ASIMOV],
    ['subido-de-trafego', SUBIDO],
    ['rhawk-pro', RHAWK]
  ];

  assert.deepEqual(contents.map(item => item.key), expected.map(([key]) => key));

  for (const [key, mapId] of expected) {
    const item = contents.find(entry => entry.key === key);
    assert.equal(item.available, true, key);
    assert.ok(item.recipients.some(recipient => recipient.key === 'André' && recipient.label === 'André'), key);
    assert.equal(content.getContentSelectorConfigId(COMBO_RUNTIME, key), mapId, key);
    assert.equal(
      content.resolveContentRecipientKey({
        extensionId: COMBO_RUNTIME,
        contentKey: key,
        recipientKey: 'André'
      }),
      'André',
      key
    );
    assert.equal(
      service.resolveRecipientEmail({ extensionId: mapId, recipientKey: 'André' }),
      ANDRE,
      key
    );
  }
});

test('the Combo Browser Read selector does not expose unrelated DTC contents', () => {
  const keys = content.getPublicAccessContents(COMBO_RUNTIME).map(item => item.key);
  assert.ok(!keys.includes('dtc-experience'));
  assert.ok(!keys.includes('dtc-viral-lab'));
});
