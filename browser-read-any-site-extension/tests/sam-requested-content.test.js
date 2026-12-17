'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const CENTRAL='nicnjmokndbjnpjlikgmnfkihkklobce';
const COMBO='miipjameglmiodjjgghegcidmkiefmlg';
const PIXEL='aachjpoooepljhlphhaplfijppgbjdfp';
const ASIMOV='ngjacbpbiegcnfkinikfpdkcplhejael';
const SUBIDO='kjadaimbcapjhdfeafmopnbfdbgofdko';
const RHAWK='ebfndfgcpnomfmbnpfhnghbemgogoehl';
const SOCIAL='vincisociety-social-media-tay-dantas';
const SOCIAL_RUNTIME='ndicahlhcldlopbcpgddleghnanhfcnc';
const CLAUDE='hbokpkaoocpcecbfgfadoplblcfannke';
const LENDARIA='dmenpfckkeafegadpafdndbnhgfmiffb';
const BRANDS='ibkaciaphpkbfikgjnjjfbjcdenlciia';
const RENAUX='pecillnjjgjhippgfhankonbmnogohol';
const ids=[CENTRAL, PIXEL, ASIMOV, SUBIDO, RHAWK, SOCIAL, CLAUDE, LENDARIA, BRANDS, RENAUX];
const email='sam@example.com';
process.env.ALLOWED_EXTENSION_IDS=[...ids, COMBO, SOCIAL_RUNTIME].join(',');
for (const key of ['EXTENSION_EMAIL_MAP','EXTENSION_EMAIL_MAP_OVERRIDES','EXTENSION_EMAIL_MAP_ADDITIONS','EXTENSION_EMAIL_MAP_ADDITIONS_2','EXTENSION_EMAIL_MAP_ADDITIONS_3','EXTENSION_EMAIL_MAP_BLACK2026','EXTENSION_EMAIL_MAP_BLACK2026_2','EXTENSION_EMAIL_MAP_BLACK2026_3','EXTENSION_EMAIL_MAP_BLACK2026_4']) process.env[key]='{}';
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_4=JSON.stringify(Object.fromEntries(ids.map(id=>[id,{Sam:email}])));
const core=require('../lib/access-service-core');
const access=require('../lib/content-access');
test('Sam is available in all ten configured MAPs',()=>{
 for(const id of ids){
  assert.ok(core.listRecipientsForExtension(id).some(r=>r.key==='Sam'),id);
  assert.equal(core.resolveRecipientEmail({extensionId:id,recipientKey:'Sam'}),email,id);
 }
});
test('Sam appears in the requested existing content selectors',()=>{
 const cases=[[CENTRAL,'claude-code-architect',CENTRAL],[CENTRAL,'pixel-ai-hub',PIXEL],[COMBO,'ai-coding',CENTRAL],[COMBO,'edu-led-growth',CENTRAL],[COMBO,'asimov',ASIMOV],[COMBO,'subido-de-trafego',SUBIDO],[COMBO,'rhawk-pro',RHAWK],[SOCIAL_RUNTIME,'formacao-social-media-tay-dantas',SOCIAL],[RENAUX,'renaux-estrategistas-mkt360',RENAUX]];
 for(const [extensionId,contentKey,mapId] of cases){
  const item=access.getPublicAccessContents(extensionId).find(c=>c.key===contentKey);
  assert.ok(item?.recipients.some(r=>r.key==='Sam'),contentKey);
  assert.equal(access.getContentSelectorConfigId(extensionId,contentKey),mapId);
  assert.equal(access.resolveContentRecipientKey({extensionId,contentKey,recipientKey:'Sam'}),'Sam');
 }
 for(const k of ['combo-vitalicio-leandro-ladeira','comunidade-autonext-vibestack']){
  assert.ok(!access.getPublicAccessContents(COMBO).find(c=>c.key===k)?.recipients.some(r=>r.key==='Sam'),k);
 }
});
