'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const CENTRAL = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const RUNTIME = 'ndicahlhcldlopbcpgddleghnanhfcnc';
const SOCIAL_MAP = 'vincisociety-social-media-tay-dantas';
const CONTENT_KEY = 'formacao-social-media-tay-dantas';
const EXPECTED_RECIPIENTS = [
  'bobs.fisio@gmail.com',
  'ramondepicos@gmail.com',
  'isasmlima@gmail.com',
  'jirlanof@gmail.com',
  'lucasalvarezempresa@gmail.com'
];

process.env.ALLOWED_EXTENSION_IDS = CENTRAL;
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [CENTRAL]: {
    Janderson: 'jandergfx@gmail.com',
    Victor: 'victorsaantiago@gmail.com',
    Davidson: 'davidsonmfreitas@gmail.com'
  }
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

const accessService = require('../lib/access-service');
const contentAccess = require('../lib/content-access');

test('Tay Dantas is the first Browser Read Any Site content and uses its own URL and MAP', () => {
  const contents = contentAccess.getPublicAccessContents(RUNTIME);
  assert.deepEqual(contents.map((content) => content.key), [CONTENT_KEY]);
  const item = contents[0];

  assert.equal(item.key, CONTENT_KEY);
  assert.equal(item.label, 'Formação Social Media - Tay Dantas');
  assert.equal(item.url, 'https://vincisociety.curseduca.pro/');
  assert.equal(contentAccess.getContentSelectorConfigId(RUNTIME, CONTENT_KEY), SOCIAL_MAP);
  assert.deepEqual(
    item.recipients.map((recipient) => recipient.key).sort(),
    [...EXPECTED_RECIPIENTS].sort()
  );

  assert.deepEqual(
    Object.fromEntries(item.recipients.map(({ key, label }) => [key, label])),
    {
      'bobs.fisio@gmail.com': 'Bobs Fisio',
      'ramondepicos@gmail.com': 'Ramon de Picos',
      'isasmlima@gmail.com': 'Isa Lima',
      'jirlanof@gmail.com': 'Jirlan OF',
      'lucasalvarezempresa@gmail.com': 'ADM'
    }
  );
  assert.ok(item.recipients.every(({ label }) => !label.includes('@')));
  assert.ok(process.env.ALLOWED_EXTENSION_IDS.split(',').includes(RUNTIME));
  assert.ok(process.env.ALLOWED_EXTENSION_IDS.split(',').includes(SOCIAL_MAP));

  const generalDvdContents = contentAccess.getPublicAccessContents(CENTRAL);
  assert.ok(!generalDvdContents.some((content) => content.key === CONTENT_KEY));
});

test('Tay Dantas does not inherit recipients from the general DVD MAP', () => {
  for (const recipientKey of ['Janderson', 'Victor', 'Davidson']) {
    assert.throws(
      () => contentAccess.resolveContentRecipientKey({
        extensionId: RUNTIME,
        contentKey: CONTENT_KEY,
        recipientKey
      }),
      (error) => error.message === 'recipient_not_allowed_for_content'
    );
  }
});

test('each Tay Dantas recipient resolves only to its own email destination', () => {
  for (const email of EXPECTED_RECIPIENTS) {
    assert.equal(
      contentAccess.resolveContentRecipientKey({
        extensionId: RUNTIME,
        contentKey: CONTENT_KEY,
        recipientKey: email
      }),
      email
    );
    assert.equal(
      accessService.resolveRecipientEmail({
        extensionId: SOCIAL_MAP,
        recipientKey: email
      }),
      email
    );
  }
});
