'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const id = 'bioajcjmagbibhnleajecienfednodib';
const central = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const key = 'combo-flowgrammers-pro';
const legacy = 'Inova Produtos';
const admin = '~ Solicitar Ativação com Adm';
const email = 'inovaprodutoss@gmail.com';
process.env.ALLOWED_EXTENSION_IDS = [id,central].join(',');
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [id]: { Existing: 'existing@example.test', Lohran: 'lohran@example.test' },
  [central]: { CentralOnly: 'central@example.test' }
});
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3 = JSON.stringify({ [id]: {[legacy]:email} });
const service = require('../lib/access-service');
const content = require('../lib/content-access');

test('Flowgrammers shows exactly its own named course and all existing MAP recipients', () => {
  const contents = content.getPublicAccessContents(id);
  assert.equal(contents.length,1);
  const item = contents[0];
  assert.equal(item.key,key);
  assert.equal(item.label,'Combo Flowgrammers PRO');
  assert.equal(item.url,'https://app.flowgrammers.com.br/');
  assert.equal(item.available,true);
  assert.deepEqual(item.recipients,service.listRecipientsForExtension(id).map(({key,label})=>({key,label})));
  assert.equal(item.recipients.find(r=>r.key===legacy)?.label,'Adriel');
  assert.ok(item.recipients.some(r=>r.key===admin));
  assert.ok(item.recipients.some(r=>r.key==='Lohran'));
  assert.ok(!item.recipients.some(r=>r.key==='CentralOnly'));
});
test('Flowgrammers code requests retain the existing recipient routing and reject other contents', () => {
  assert.equal(content.getContentSelectorConfigId(id,key),id);
  for(const recipient of service.listRecipientsForExtension(id)) {
    assert.equal(content.resolveContentRecipientKey({extensionId:id,contentKey:key,recipientKey:recipient.key}),recipient.key);
  }
  assert.equal(service.resolveRecipientEmail({extensionId:id,recipientKey:legacy}),email);
  assert.throws(()=>content.resolveContentRecipientKey({extensionId:id,contentKey:key,recipientKey:'CentralOnly'}),/recipient_not_allowed_for_content/);
  assert.throws(()=>content.resolveContentRecipientKey({extensionId:id,contentKey:'academy-pass',recipientKey:legacy}),/content_not_found/);
  assert.ok(!content.getPublicAccessContents(central).some(c=>c.key===key));
});
test('later MAP additions appear automatically without a new hardcoded allowlist', () => {
  process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3 = JSON.stringify({[id]:{[legacy]:email,NewRecipient:'new@example.test'}});
  assert.ok(content.getPublicAccessContents(id)[0].recipients.some(r=>r.key==='NewRecipient'));
  assert.equal(content.resolveContentRecipientKey({extensionId:id,contentKey:key,recipientKey:'NewRecipient'}),'NewRecipient');
});
