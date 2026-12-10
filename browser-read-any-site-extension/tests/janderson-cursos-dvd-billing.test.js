'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const DVD = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const DVD_LEGACY = 'nfnpblbakohfcnkngbimljiehklmdcmk';
const COMBO_BROWSER_READ = 'miipjameglmiodjjgghegcidmkiefmlg';
const ASIMOV = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const PIXEL = 'aachjpoooepljhlphhaplfijppgbjdfp';
const ACADEMY_PASS_CLEAN = 'papoapfhfciiaaadmmondbdkfhgilbki';
const DOUG = 'jncbkkimmoapjemleedmklnlgiioiffj';
const RHawk = 'ebfndfgcpnomfmbnpfhnghbemgogoehl';
const EMAIL = 'jandergfx@gmail.com';
const NAME = 'Janderson';

const map = {
  [DVD]: { [NAME]: EMAIL },
  [ASIMOV]: { [NAME]: EMAIL },
  [PIXEL]: { [NAME]: EMAIL },
  [ACADEMY_PASS_CLEAN]: { [NAME]: EMAIL },
  [DOUG]: { [NAME]: EMAIL },
  [RHAwk]: { [NAME]: EMAIL }
};
process.env.EXTENSION_EMAIL_MAP = JSON.stringify(map);
process.env.EXTENSION_EMAIL_MAP_OVERRIDES = '{}';
process.env.EXTENSION_EMAIL_MAP_ADDITIONS = '{}';
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2 = '{}';
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3 = '{}';
process.env.EXTENSION_EMAIL_MAP_BLACK2026 = '{}';
process.env.EXTENSION_EMAIL_MAP_BLACK2026_2 = '{}';
process.env.EXTENSION_EMAIL_MAP_BLACK2026_3 = '{}';
process.env.EXTENSION_EMAIL_MAP_BLACK2026_4 = '{}';
process.env.ALLOWED_EXTENSION_IDS = [
  DVD, DVD_LEGACY, COMBO_BROWSER_READ, ASIMOV, PIXEL,
  ACADEMY_PASS_CLEAN, DOUG, RHawk
].join(',');

const paymentLookups = [];
const billingStatePath = require.resolve('../lib/billing-state');
require.cache[billingStatePath] = {
  id: billingStatePath,
  filename: billingStatePath,
  loaded: true,
  exports: {
    getLatestPayment: async () => null,
    getLatestPaymentByBillingKey: async (args) => {
      paymentLookups.push(args);
      return null;
    }
  }
};

const config = require('../api/extension-config');
const today = new Date('2026-12-10T15:00:00.000Z');
const firstDue = new Date('2027-01-10T15:00:00.000Z');

test('Janderson has one R$9 recurring profile on CURSOS - DVD only', async () => {
  for (const extensionId of [DVD, DVD_LEGACY]) {
    const result = await config.buildExtensionConfig(extensionId, today);
    const profile = result.pendingProfiles[NAME];
    assert.ok(profile, extensionId);
    assert.equal(profile.email, EMAIL);
    assert.equal(profile.billingKey, EMAIL);
    assert.equal(profile.monthlyPrice, 'R$ 9,00');
    assert.equal(profile.chargeAmountCents, 900);
    assert.equal(profile.renewalDate, '2027-01-10');
    assert.equal(profile.nextRenewalDate, '2027-02-10');
    assert.equal(config.isChargeDue(profile, today), false);
    assert.equal(config.isChargeDue(profile, firstDue), true);
  }
});

test('the same payment state is shared by the current and legacy CURSOS - DVD IDs', async () => {
  paymentLookups.length = 0;
  await config.buildExtensionConfig(DVD, today);
  assert.ok(paymentLookups.some((lookup) =>
    lookup.billingKey === EMAIL &&
    lookup.extensionIds.includes(DVD) &&
    lookup.extensionIds.includes(DVD_LEGACY)
  ));
});

test('Janderson has no billing profile on other MAPs or Combo Browser Read', async () => {
  for (const extensionId of [COMBO_BROWSER_READ, ASIMOV, PIXEL, ACADEMY_PASS_CLEAN, DOUG, RHawk]) {
    const result = await config.buildExtensionConfig(extensionId, today);
    assert.equal(result.pendingProfiles[NAME], undefined, extensionId);
    assert.equal(await config.resolvePendingProfile(extensionId, NAME), null, extensionId);
  }
});
