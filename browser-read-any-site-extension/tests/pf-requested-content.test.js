'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const {CENTRAL, CLAUDE, FLOW, PIXEL, ACADEMY, CLEAN, DOUG} = {"CENTRAL":"nicnjmokndbjnpjlikgmnfkihkklobce","CLAUDE":"hbokpkaoocpcecbfgfadoplblcfannke","FLOW":"bioajcjmagbibhnleajecienfednodib","PIXEL":"aachjpoooepljhlphhaplfijppgbjdfp","ACADEMY":"njnehniaiehecdplafcbkdhhmjjcojfe","CLEAN":"papoapfhfciiaaadmmondbdkfhgilbki","DOUG":"jncbkkimmoapjemleedmklnlgiioiffj"};
const COMBO = 'miipjameglmiodjjgghegcidmkiefmlg';
const DVD = 'nfnpblbakohfcnkngbimljiehklmdcmk';
const ASIMOV = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const SUBIDO = 'kjadaimbcapjhdfeafmopnbfdbgofdko';
const RHAWK = 'ebfndfgcpnomfmbnpfhnghbemgogoehl';
const RENAUX = 'pecillnjjgjhippgfhankonbmnogohol';
const LABEL = 'PF Conta 669';
const EMAIL = 'pf-recipient@example.com';
const mapIds = [CENTRAL,CLAUDE,FLOW,PIXEL,ACADEMY,CLEAN,DOUG];
for (const key of ['EXTENSION_EMAIL_MAP_OVERRIDES','EXTENSION_EMAIL_MAP_ADDITIONS','EXTENSION_EMAIL_MAP_ADDITIONS_2','EXTENSION_EMAIL_MAP_ADDITIONS_3','EXTENSION_EMAIL_MAP_BLACK2026','EXTENSION_EMAIL_MAP_BLACK2026_2','EXTENSION_EMAIL_MAP_BLACK2026_3','EXTENSION_EMAIL_MAP_BLACK2026_4']) process.env[key] = '{}';
process.env.EXTENSION_EMAIL_MAP = JSON.stringify(Object.fromEntries([...mapIds,ASIMOV,SUBIDO,RHAWK,RENAUX].map(id => [id,{Existing:'existing@example.com'}])));
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_4 = JSON.stringify(Object.fromEntries(mapIds.map(id => [id,{[LABEL]:EMAIL}])));
process.env.ALLOWED_EXTENSION_IDS = [...mapIds,COMBO,DVD,ASIMOV,SUBIDO,RHAWK,RENAUX].join(',');
const core = require('../lib/access-service-core');
const access = require('../lib/access-service');
const content = require('../lib/content-access');

test('PF recipient is mapped in exactly the requested existing extensions', () => {
  for (const id of mapIds) {
    assert.ok(core.listRecipientsForExtension(id).some(r => r.key === LABEL), id);
    assert.equal(core.resolveRecipientEmail({extensionId:id,recipientKey:LABEL}), EMAIL, id);
    assert.equal(core.resolveRecipientEmail({extensionId:id,recipientKey:'Existing'}), 'existing@example.com', id);
  }
  for (const id of [ASIMOV,SUBIDO,RHAWK,RENAUX]) {
    assert.ok(!core.listRecipientsForExtension(id).some(r => r.key === LABEL), id);
  }
});

test('PF recipient can request access only in the six requested content paths', () => {
  const cases = [
    [CENTRAL,'claude-code-architect',CENTRAL],
    [CLAUDE,'claude-code-architect',CENTRAL],
    [CENTRAL,'ai-coding',CENTRAL],
    [COMBO,'ai-coding',CENTRAL],
    [DVD,'ai-coding',CENTRAL],
    [FLOW,'combo-flowgrammers-pro',FLOW],
    [CENTRAL,'pixel-ai-hub',PIXEL],
    [PIXEL,'pixel-ai-hub',PIXEL],
    [CENTRAL,'academy-pass',CENTRAL],
    [ACADEMY,'academy-pass',CENTRAL],
    [DOUG,'doug-skool',DOUG]
  ];
  for (const [runtime,key,mapId] of cases) {
    const item = content.getPublicAccessContents(runtime).find(c => c.key === key);
    assert.ok(item?.recipients.some(r => r.key === LABEL), key);
    assert.equal(content.getContentSelectorConfigId(runtime,key),mapId);
    assert.equal(content.resolveContentRecipientKey({extensionId:runtime,contentKey:key,recipientKey:LABEL}), LABEL);
    assert.deepEqual(access.resolveRecipientTargets({extensionId:mapId,recipientKey:LABEL}), [EMAIL]);
  }
  const allowed = ['claude-code-architect','ai-coding','pixel-ai-hub','academy-pass'];
  for (const item of content.getPublicAccessContents(CENTRAL)) {
    assert.equal(item.recipients.some(r=>r.key===LABEL), allowed.includes(item.key), item.key);
  }
  for (const item of content.getPublicAccessContents(COMBO)) {
    assert.equal(item.recipients.some(r=>r.key===LABEL), item.key==='ai-coding', item.key);
  }
});
