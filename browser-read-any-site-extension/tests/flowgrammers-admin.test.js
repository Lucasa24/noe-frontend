'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const id = 'bioajcjmagbibhnleajecienfednodib';
const other = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const admin = '~ Solicitar Ativação com Adm';
process.env.ALLOWED_EXTENSION_IDS = [id,other].join(',');
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({[id]: {Existing:'existing@example.com'},[other]: {Existing:'existing@example.com'}});
const service = require('../lib/access-service');
test('Flowgrammers PRO lists the administrator and retains existing recipients', () => {
  const recipients = service.listRecipientsForExtension(id);
  assert.equal(recipients.filter(r=>r.key===admin).length,1);
  assert.equal(recipients.find(r=>r.key===admin).label,admin);
  assert.equal(service.resolveRecipientEmail({extensionId:id,recipientKey:admin}),'lucasalvarezempresa@gmail.com');
  assert.equal(service.resolveRecipientEmail({extensionId:id,recipientKey:'Existing'}),'existing@example.com');
  assert.ok(recipients.some(r=>r.key==='Existing'));
  assert.ok(!service.listRecipientsForExtension(other).some(r=>r.key===admin));
});
