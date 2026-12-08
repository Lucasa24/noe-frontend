'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const plan = 'ocnhopnkhbkgknjhpfcmbihmialpjboj';
const other = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const email = 'lfranklimvieira27@gmail.com';
process.env.ALLOWED_EXTENSION_IDS = [plan,other].join(',');
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [plan]: {Franklim:'old@example.com',Other:'other@example.com'},
  [other]: {Franklim:'old@example.com'}
});
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2 = JSON.stringify({
  [plan]: {'Franklim Vieira':email,Franklim:'old@example.com'}
});
const core = require('../lib/access-service-core');
const service = require('../lib/access-service');
test('remove only the first Franklim recipient from Plano DVD 3.1', () => {
  const list = service.listRecipientsForExtension(plan);
  assert.ok(!list.some(r=>r.key==='Franklim'));
  assert.ok(list.some(r=>r.key==='Franklim Vieira'));
  assert.ok(list.some(r=>r.key==='Other'));
  assert.equal(service.resolveRecipientEmail({extensionId:plan,recipientKey:'Franklim Vieira'}),email);
  assert.throws(()=>service.resolveRecipientEmail({extensionId:plan,recipientKey:'Franklim'}),/recipient_not_found/);
  assert.throws(()=>core.resolveRecipientTargets({extensionId:plan,recipientKey:'Franklim',fallbackEmail:'old@example.com'}),/recipient_not_found/);
  assert.equal(service.resolveRecipientEmail({extensionId:other,recipientKey:'Franklim'}),'old@example.com');
});
