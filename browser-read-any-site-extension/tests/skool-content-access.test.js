'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const SKOOL_ID = 'jncbkkimmoapjemleedmklnlgiioiffj';
const CENTRAL_ID = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const CONTENT_KEY = 'doug-skool';

process.env.ALLOWED_EXTENSION_IDS = [CENTRAL_ID, SKOOL_ID].join(',');
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [SKOOL_ID]: {
    Agent: 'agent@example.test',
    Sam: 'sam@example.test'
  },
  [CENTRAL_ID]: {
    CentralOnly: 'central@example.test'
  }
});
process.env.EXTENSION_EMAIL_MAP_OVERRIDES = '{}';
process.env.EXTENSION_EMAIL_MAP_BLACK2026 = '{}';
process.env.EXTENSION_EMAIL_MAP_ADDITIONS = '{}';
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2 = '{}';
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3 = '{}';

const service = require('../lib/access-service');
const contentAccess = require('../lib/content-access');
const serviceWorker = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

test('DOUG - SKOOL exposes its own content selector and existing recipient MAP', () => {
  assert.equal(contentAccess.isContentSelectorEnabled(SKOOL_ID), true);
  assert.equal(contentAccess.getContentSelectorConfigId(SKOOL_ID, CONTENT_KEY), SKOOL_ID);

  const contents = contentAccess.getPublicAccessContents(SKOOL_ID);
  assert.equal(contents.length, 1);
  assert.equal(contents[0].key, CONTENT_KEY);
  assert.equal(contents[0].label, 'DOUG - SKOOL');
  assert.equal(contents[0].url, 'https://www.skool.com/');
  assert.match(serviceWorker, /"doug-skool":\s*"https:\/\/www\.skool\.com\/"/);
  assert.match(serviceWorker, /contentKey === "doug-skool"[\s\S]*?"https:\/\/files\.skool\.com"/);
  assert.equal(contents[0].available, true);
  assert.deepEqual(
    contents[0].recipients,
    service.listRecipientsForExtension(SKOOL_ID).map(({ key, label }) => ({ key, label }))
  );
  assert.ok(contents[0].recipients.some((recipient) => recipient.key === 'Agent'));
  assert.ok(contents[0].recipients.some((recipient) => recipient.key === 'Sam'));
  assert.ok(process.env.ALLOWED_EXTENSION_IDS.split(',').includes(SKOOL_ID));
});

test('DOUG - SKOOL keeps Agent and other recipients routed through its own MAP', () => {
  assert.equal(
    contentAccess.resolveContentRecipientKey({
      extensionId: SKOOL_ID,
      contentKey: CONTENT_KEY,
      recipientKey: 'Agent'
    }),
    'Agent'
  );
  assert.equal(
    service.resolveRecipientEmail({ extensionId: SKOOL_ID, recipientKey: 'Agent' }),
    'agent@example.test'
  );
  assert.equal(
    service.resolveRecipientEmail({ extensionId: SKOOL_ID, recipientKey: 'Sam' }),
    'samuelbuenopessoal@gmail.com'
  );
  assert.throws(
    () => contentAccess.resolveContentRecipientKey({
      extensionId: SKOOL_ID,
      contentKey: CONTENT_KEY,
      recipientKey: 'CentralOnly'
    }),
    /recipient_not_allowed_for_content/
  );
  assert.throws(
    () => contentAccess.resolveContentRecipientKey({
      extensionId: SKOOL_ID,
      contentKey: 'academy-pass',
      recipientKey: 'Agent'
    }),
    /content_not_found/
  );
});

test('DOUG - SKOOL stays isolated from the shared CURSOS - DVD selector', () => {
  const centralContents = contentAccess.getPublicAccessContents(CENTRAL_ID);
  assert.ok(!centralContents.some((item) => item.key === CONTENT_KEY));
  assert.throws(
    () => contentAccess.resolveContentRecipientKey({
      extensionId: CENTRAL_ID,
      contentKey: CONTENT_KEY,
      recipientKey: 'Agent'
    }),
    /content_not_found/
  );
});
