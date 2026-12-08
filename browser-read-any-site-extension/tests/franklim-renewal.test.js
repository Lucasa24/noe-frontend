'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');

const email = 'lfranklimvieira27@gmail.com';
const central = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const asimov = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const name = 'Franklim Vieira';
let paidAt = null;
const db = require.resolve('../lib/billing-state');
require.cache[db] = { id: db, filename: db, loaded: true, exports: {
  getLatestPayment: async ({billingKey}) => billingKey === email && paidAt ? {paidAt} : null,
  getLatestPaymentByBillingKey: async ({billingKey}) => billingKey === email && paidAt ? {paidAt} : null
}};
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({
  [central]: {[name]: email},
  [asimov]: {[name]: email}
});
process.env.ALLOWED_EXTENSION_IDS = [central,asimov].join(',');
const config = require('../api/extension-config');
const dec8 = new Date('2026-12-08T15:00:00Z');
const jan5 = new Date('2027-01-05T15:00:00Z');
test('Franklim can request access without renewal until January 5 across existing MAP entries', async () => {
  for (const id of [central,asimov]) {
    const p = (await config.buildExtensionConfig(id, dec8)).pendingProfiles[name];
    assert.equal(p.renewalDate, '2027-01-05');
    assert.equal(p.nextRenewalDate, '2027-02-05');
    assert.equal(p.chargeAmountCents, 4700);
    assert.equal(config.isChargeDue(p, dec8), false);
    assert.equal(config.isChargeDue(p, jan5), true);
    assert.equal((await config.buildPublicExtensionConfig(id, dec8)).pendingProfiles[name], undefined);
    assert.equal((await config.buildPublicExtensionConfig(id, jan5)).pendingProfiles[name].renewalDate, '2027-01-05');
  }
});
test('Franklim deferral never shortens a later paid renewal', async () => {
  paidAt = '2026-12-10T15:00:00Z';
  const p = (await config.buildExtensionConfig(central, new Date('2026-12-11T15:00:00Z'))).pendingProfiles[name];
  assert.equal(p.renewalDate, '2027-01-10');
  assert.equal(p.nextRenewalDate, '2027-02-10');
  paidAt = null;
});
