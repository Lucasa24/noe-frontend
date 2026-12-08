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
  assert.ok(contents.length > 0, 'Flowgrammers should receive configured content records');

  const pixel = contents.find((item) => item.key === 'pixel-ai-hub');
  assert.ok(pixel, 'the shared content catalog should include PIXEL AI HUB');
  assert.equal(pixel.available, true);
  assert.ok(pixel.recipients.some((item) => item.key === 'Barlatay'));
  assert.ok(pixel.recipients.some((item) => item.key === ADMIN));
  assert.ok(!pixel.recipients.some((item) => item.key === 'Deivis'));
});
