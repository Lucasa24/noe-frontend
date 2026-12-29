'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

const key = 'Mgrangeiro MGB';
const email = 'matheus-fixture@example.org';
const central = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const combo = 'miipjameglmiodjjgghegcidmkiefmlg';
const dvd = 'nfnpblbakohfcnkngbimljiehklmdcmk';
const renaux = 'pecillnjjgjhippgfhankonbmnogohol';
const claude = 'hbokpkaoocpcecbfgfadoplblcfannke';
const pixel = 'aachjpoooepljhlphhaplfijppgbjdfp';
const academy = 'njnehniaiehecdplafcbkdhhmjjcojfe';
const flow = 'bioajcjmagbibhnleajecienfednodib';
const social = 'ndicahlhcldlopbcpgddleghnanhfcnc';
const tay = 'vincisociety-social-media-tay-dantas';
const subido = 'kjadaimbcapjhdfeafmopnbfdbgofdko';
const asimov = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const blueprint = 'ibkaciaphpkbfikgjnjjfbjcdenlciia';
const lendaria = 'dmenpfckkeafegadpafdndbnhgfmiffb';
const assignments = [
  [claude, 'claude-code-architect', central],
  [academy, 'academy-pass', central],
  [pixel, 'pixel-ai-hub', pixel],
  [combo, 'combo-vitalicio-leandro-ladeira', central],
  [combo, 'subido-de-trafego', subido],
  [combo, 'asimov', asimov],
  [flow, 'combo-flowgrammers-pro', flow],
  [social, 'formacao-social-media-tay-dantas', tay],
  [central, 'renaux-estrategistas-mkt360', central],
  [dvd, 'renaux-estrategistas-mkt360', central],
  [renaux, 'renaux-estrategistas-mkt360', renaux]
];
const fixture = ids => JSON.stringify(Object.fromEntries(ids.map(id => [id, { [key]: email }])));
for (const variable of Object.keys(process.env)) {
  if (variable.startsWith('EXTENSION_EMAIL_MAP')) delete process.env[variable];
}
process.env.ALLOWED_EXTENSION_IDS = [central, flow, blueprint, lendaria, renaux, dvd].join(',');
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3 = fixture([central, pixel, academy, subido, flow, claude]);
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_4 = fixture([asimov, tay, renaux, blueprint, 'papoapfhfciiaaadmmondbdkfhgilbki']);
// Simulate a stale legacy entry and verify the removal is scoped to Lendária.
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({[lendaria]: {[key]: email, 'Existing member': 'existing@example.org'}});
const service = require('../lib/access-service');
const catalog = require('../lib/content-access');

function checkRecipient(recipients, mapId) {
  const matches = recipients.filter(r => r.key === key || r.label === 'Matheus');
  assert.deepEqual(matches, [{ key, label: 'Matheus' }]);
  assert.deepEqual(service.resolveRecipientTargets({extensionId: mapId, recipientKey: key}), [email]);
}

for (const [extensionId, contentKey, mapId] of assignments) {
  test('Matheus retains his routing key in ' + contentKey, () => {
    const entry = catalog.getPublicAccessContents(extensionId).find(c => c.key === contentKey);
    assert.ok(entry?.available);
    checkRecipient(entry.recipients, mapId);
    assert.equal(catalog.getContentSelectorConfigId(extensionId, contentKey), mapId);
    assert.equal(catalog.resolveContentRecipientKey({extensionId, contentKey, recipientKey: key}), key);
  });
}

test('Matheus retains BlueprintPRO but is removed from Lendária even with a stale legacy entry', () => {
  checkRecipient(service.listRecipientsForExtension(blueprint), blueprint);
  assert.ok(!service.listRecipientsForExtension(lendaria).some(r => r.key === key || r.label === 'Matheus'));
  assert.throws(() => service.resolveRecipientTargets({extensionId: lendaria, recipientKey: key}), /recipient_not_found/);
  assert.deepEqual(service.resolveRecipientTargets({extensionId: lendaria, recipientKey: 'Existing member'}), ['existing@example.org']);
});

test('Matheus has no unrelated catalog entries and the dedicated courses stay isolated', () => {
  const allowed = new Set(assignments.map(([, course]) => course));
  for (const id of [central, dvd, renaux, claude, academy, pixel, combo, flow, social]) {
    for (const item of catalog.getPublicAccessContents(id)) {
      if (!allowed.has(item.key)) assert.ok(!item.recipients.some(r => r.key === key), item.key);
      if (item.key === 'combo-flowgrammers-pro') assert.equal(id, flow);
      if (item.key === 'formacao-social-media-tay-dantas') assert.equal(id, social);
    }
  }
  assert.throws(() => catalog.resolveContentRecipientKey({
    extensionId: combo, contentKey: 'ai-coding', recipientKey: key
  }), /recipient_not_allowed_for_content/);
});
