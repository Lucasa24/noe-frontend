'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const FLOWGRAMMERS_ID = 'bioajcjmagbibhnleajecienfednodib';
const ADMIN = '~ Solicitar Ativação com Adm';

// The test deliberately allows only the Flowgrammers runtime ID. If the
// content selector accidentally falls back to the generic DVD MAP, this fails.
process.env.ALLOWED_EXTENSION_IDS = FLOWGRAMMERS_ID;
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [FLOWGRAMMERS_ID]: {
    Barlatay: 'barlatay@example.com'
  }
});

const contentAccess = require('../lib/content-access');

test('Flowgrammers loads the content selector from its own recipient MAP', () => {
  assert.equal(contentAccess.isContentSelectorEnabled(FLOWGRAMMERS_ID), true);
  assert.equal(contentAccess.getContentSelectorConfigId(FLOWGRAMMERS_ID), FLOWGRAMMERS_ID);

  const contents = contentAccess.getPublicAccessContents(FLOWGRAMMERS_ID);
  assert.equal(contents.length, 1, 'Flowgrammers must not expose unrelated shared contents');
  const flowgrammers = contents[0];
  assert.equal(flowgrammers.key, 'combo-flowgrammers-pro');
  assert.equal(flowgrammers.label, 'Combo Flowgrammers PRO');
  assert.equal(flowgrammers.available, true);
  assert.ok(flowgrammers.recipients.some((item) => item.key === 'Barlatay'));
  assert.ok(flowgrammers.recipients.some((item) => item.key === ADMIN));
  assert.ok(!flowgrammers.recipients.some((item) => item.key === 'Deivis'));
});
