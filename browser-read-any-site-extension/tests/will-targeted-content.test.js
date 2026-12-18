'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const CENTRAL = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const COMBO = 'miipjameglmiodjjgghegcidmkiefmlg';
const DVD_RUNTIME = 'nfnpblbakohfcnkngbimljiehklmdcmk';
const RENAUX = 'pecillnjjgjhippgfhankonbmnogohol';
const PIXEL = 'aachjpoooepljhlphhaplfijppgbjdfp';
const LABEL = 'Will — DVD Completo';
const EMAIL = 'will@example.com';
for (const name of ['EXTENSION_EMAIL_MAP','EXTENSION_EMAIL_MAP_OVERRIDES','EXTENSION_EMAIL_MAP_ADDITIONS','EXTENSION_EMAIL_MAP_ADDITIONS_2','EXTENSION_EMAIL_MAP_ADDITIONS_3','EXTENSION_EMAIL_MAP_BLACK2026_2','EXTENSION_EMAIL_MAP_BLACK2026_3','EXTENSION_EMAIL_MAP_BLACK2026_4']) process.env[name] = '{}';
process.env.EXTENSION_EMAIL_MAP_BLACK2026 = JSON.stringify({[CENTRAL]: {[LABEL]: EMAIL}, [PIXEL]: {[LABEL]: EMAIL}});
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_4 = JSON.stringify({[RENAUX]: {[LABEL]: EMAIL, Sam:'sam@example.com'}});
process.env.ALLOWED_EXTENSION_IDS = [CENTRAL, COMBO, DVD_RUNTIME, RENAUX, PIXEL].join(',');
const content = require('../lib/content-access');
const access = require('../lib/access-service');

test('Will can request AI CODING and integrated MKT360 codes from their configured MAPs', () => {
  for (const [runtime, key, mapId] of [
    [COMBO, 'ai-coding', CENTRAL],
    [CENTRAL, 'ai-coding', CENTRAL],
    [DVD_RUNTIME, 'ai-coding', CENTRAL],
    [CENTRAL, 'renaux-estrategistas-mkt360', CENTRAL],
    [DVD_RUNTIME, 'renaux-estrategistas-mkt360', CENTRAL],
    [RENAUX, 'renaux-estrategistas-mkt360', RENAUX]
  ]) {
    const item = content.getPublicAccessContents(runtime).find(c => c.key === key);
    assert.ok(item?.recipients.some(r => r.key === LABEL), key);
    assert.equal(content.getContentSelectorConfigId(runtime, key), mapId);
    assert.equal(content.resolveContentRecipientKey({extensionId:runtime,contentKey:key,recipientKey:LABEL}), LABEL);
    assert.deepEqual(access.resolveRecipientTargets({extensionId:mapId,recipientKey:LABEL}), [EMAIL]);
  }
});

test('other course permissions and prior Renaux recipients remain unchanged', () => {
  const existing = ['claude-code-architect','academy-pass','pixel-ai-hub'];
  const desired = ['ai-coding','renaux-estrategistas-mkt360'];
  const visible = content.getPublicAccessContents(CENTRAL);
  for (const item of visible) {
    assert.equal(item.recipients.some(r => r.key === LABEL), [...existing,...desired].includes(item.key), item.key);
  }
  assert.ok(content.getPublicAccessContents(RENAUX)[0].recipients.some(r => r.key === 'Sam'));
  assert.ok(!visible.some(c => c.key === 'mkt360-programa-marketing-360-camila-renaux'));
});
