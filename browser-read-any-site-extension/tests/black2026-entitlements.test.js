'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const OLD = process.env.EXTENSION_EMAIL_MAP;
const OLD_OVERRIDES = process.env.EXTENSION_EMAIL_MAP_OVERRIDES;
const OLD_BLACK = process.env.EXTENSION_EMAIL_MAP_BLACK2026;
const OLD_ADDITIONS = process.env.EXTENSION_EMAIL_MAP_ADDITIONS;
const OLD_ADDITIONS_2 = process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2;
const OLD_ADDITIONS_3 = process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3;
const OLD_ALLOWED = process.env.ALLOWED_EXTENSION_IDS;
const OLD_SIGNING_SECRET = process.env.SIGNING_SECRET;

const CENTRAL = 'nicnjmokndbjnpjlikgmnfkihkklobce';
const PIXEL = 'aachjpoooepljhlphhaplfijppgbjdfp';
const LENDARIA = 'dmenpfckkeafegadpafdndbnhgfmiffb';
const LIAM = 'liamgton@gmail.com';
const ANDROMEDA = 'ikijmkigbfcanidmonpfaihfclefllin';
const CLAUDE = 'hbokpkaoocpcecbfgfadoplblcfannke';
const COMBO_BROWSER_READ = 'miipjameglmiodjjgghegcidmkiefmlg';
const ACADEMY_PASS = 'njnehniaiehecdplafcbkdhhmjjcojfe';
const ACADEMY_PASS_CLEAN = 'papoapfhfciiaaadmmondbdkfhgilbki';
const LINGUAGEM = 'khjkhgcjikniamfapkalobgapfpogfcm';
const BRANDSDECODED = 'ibkaciaphpkbfikgjnjjfbjcdenlciia';
const FLOWGRAMMERS = 'bioajcjmagbibhnleajecienfednodib';
const ASIMOV = 'ngjacbpbiegcnfkinikfpdkcplhejael';
const SUBIDO = 'kjadaimbcapjhdfeafmopnbfdbgofdko';
const RHAWK = 'ebfndfgcpnomfmbnpfhnghbemgogoehl';
process.env.EXTENSION_EMAIL_MAP = JSON.stringify({[CENTRAL]: {Existing:'existing@example.com'}});
process.env.EXTENSION_EMAIL_MAP_OVERRIDES = JSON.stringify({[CENTRAL]: {PreviousOverride:'override@example.com'}});
process.env.EXTENSION_EMAIL_MAP_BLACK2026 = JSON.stringify({
  [CENTRAL]: {XPaiva2016:'x@example.com',FlavioJrEcom:'f@example.com'},
  [PIXEL]: {XPaiva2016:'x@example.com',FlavioJrEcom:'f@example.com'},
  [LENDARIA]: {XPaiva2016:'x@example.com'}
});
process.env.EXTENSION_EMAIL_MAP_ADDITIONS = JSON.stringify({
  [CENTRAL]: {Damasceno:'damasceno.mkt2@gmail.com'}
});
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2 = JSON.stringify({
  [CENTRAL]: {[LIAM]:LIAM},
  [CLAUDE]: {[LIAM]:LIAM},
  [COMBO_BROWSER_READ]: {[LIAM]:LIAM},
  [ACADEMY_PASS]: {[LIAM]:LIAM},
  [ACADEMY_PASS_CLEAN]: {[LIAM]:LIAM},
  [LINGUAGEM]: {[LIAM]:LIAM},
  [BRANDSDECODED]: {[LIAM]:LIAM},
  [FLOWGRAMMERS]: {[LIAM]:LIAM},
  [ASIMOV]: {[LIAM]:LIAM},
  [SUBIDO]: {[LIAM]:LIAM},
  [RHAWK]: {[LIAM]:LIAM}
});
process.env.ALLOWED_EXTENSION_IDS = [CENTRAL,PIXEL,LENDARIA,CLAUDE,COMBO_BROWSER_READ,ACADEMY_PASS,ACADEMY_PASS_CLEAN,LINGUAGEM,BRANDSDECODED,FLOWGRAMMERS,ASIMOV,SUBIDO,RHAWK].join(',');

const RAMON = 'ramondepicos@gmail.com';
const RAMON_IDS = ["nicnjmokndbjnpjlikgmnfkihkklobce","aachjpoooepljhlphhaplfijppgbjdfp","njnehniaiehecdplafcbkdhhmjjcojfe","papoapfhfciiaaadmmondbdkfhgilbki","miipjameglmiodjjgghegcidmkiefmlg","khjkhgcjikniamfapkalobgapfpogfcm","ibkaciaphpkbfikgjnjjfbjcdenlciia","ngjacbpbiegcnfkinikfpdkcplhejael","kjadaimbcapjhdfeafmopnbfdbgofdko","ebfndfgcpnomfmbnpfhnghbemgogoehl","pecillnjjgjhippgfhankonbmnogohol"];
process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3 = JSON.stringify({"nicnjmokndbjnpjlikgmnfkihkklobce":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"aachjpoooepljhlphhaplfijppgbjdfp":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"njnehniaiehecdplafcbkdhhmjjcojfe":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"papoapfhfciiaaadmmondbdkfhgilbki":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"miipjameglmiodjjgghegcidmkiefmlg":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"khjkhgcjikniamfapkalobgapfpogfcm":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"ibkaciaphpkbfikgjnjjfbjcdenlciia":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"ngjacbpbiegcnfkinikfpdkcplhejael":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"kjadaimbcapjhdfeafmopnbfdbgofdko":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"ebfndfgcpnomfmbnpfhnghbemgogoehl":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"},"pecillnjjgjhippgfhankonbmnogohol":{"ramondepicos@gmail.com":"ramondepicos@gmail.com"}});
const core = require('../lib/access-service-core');
const content = require('../lib/content-access');

test('black 2026 recipients merge additively and preserve prior maps', () => {
  const recipients = core.listRecipientsForExtension(CENTRAL).map(r=>r.key);
  for(const k of ['Existing','PreviousOverride','XPaiva2016','FlavioJrEcom']) assert.ok(recipients.includes(k), k);
  assert.equal(core.resolveRecipientEmail({extensionId:CENTRAL,recipientKey:'XPaiva2016'}),'x@example.com');
  assert.equal(core.resolveRecipientEmail({extensionId:CENTRAL,recipientKey:'Existing'}),'existing@example.com');
  assert.equal(core.resolveRecipientEmail({extensionId:CENTRAL,recipientKey:'Damasceno'}),'damasceno.mkt2@gmail.com');
});
test('extension-specific recipients do not spread to unrelated extensions', () => {
  const rec = core.listRecipientsForExtension(LENDARIA).map(r=>r.key);
  assert.ok(rec.includes('XPaiva2016'));
  assert.ok(!rec.includes('FlavioJrEcom'));
});
test('content selector limits the added recipients to actual selections', () => {
  const contents=content.getPublicAccessContents(CENTRAL);
  const keys=k=>contents.find(c=>c.key===k).recipients.map(r=>r.key);
  for (const k of ['pixel-ai-hub','claude-code-architect','academy-pass']) {
    assert.ok(keys(k).includes('XPaiva2016'),k);
    assert.ok(keys(k).includes('FlavioJrEcom'),k);
  }
  assert.ok(keys('academy-pass').includes('Damasceno'));
  for (const k of ['pixel-ai-hub','claude-code-architect','ai-coding','dtc-experience','edu-led-growth']) {
    assert.ok(!keys(k).includes('Damasceno'),k);
  }
  for(const k of ['ai-coding','dtc-experience']) {
    assert.ok(!keys(k).includes('XPaiva2016'),k);
    assert.ok(keys(k).includes('FlavioJrEcom'),k);
  }
  for(const k of ['dtc-viral-lab','edu-led-growth']) {
    assert.ok(!keys(k).includes('XPaiva2016'),k);
    assert.ok(!keys(k).includes('FlavioJrEcom'),k);
  }
});

test('Liam receives only the requested course access paths', () => {
  const ids = [CENTRAL,CLAUDE,COMBO_BROWSER_READ,ACADEMY_PASS,ACADEMY_PASS_CLEAN,
    LINGUAGEM,BRANDSDECODED,FLOWGRAMMERS,ASIMOV,SUBIDO,RHAWK];
  for (const id of ids) {
    const recipient = core.listRecipientsForExtension(id).find(r=>r.key===LIAM);
    assert.ok(recipient, id);
    assert.equal(recipient.label, 'Clayton', id);
    assert.equal(core.resolveRecipientEmail({extensionId:id,recipientKey:LIAM}), LIAM, id);
  }

  const contents = content.getPublicAccessContents(CENTRAL);
  for (const k of ['claude-code-architect','academy-pass','combo-vitalicio-leandro-ladeira',
    'ai-coding','edu-led-growth','linguagem-secreta-rian-dutra-psicologia-design']) {
    const recipient = contents.find(c=>c.key===k)?.recipients.find(r=>r.key===LIAM);
    assert.ok(recipient, k);
    assert.equal(recipient.label, 'Clayton', k);
  }
  for (const k of ['pixel-ai-hub','comunidade-autonext-vibestack','dtc-experience','comunidade-growth-hackers','metodo-andromeda']) {
    assert.ok(!contents.find(c=>c.key===k)?.recipients.some(r=>r.key===LIAM), k);
  }
});

test('Método Andromeda is fully retired from selector, recipients and authorization', () => {
  assert.equal(content.isContentSelectorEnabled(ANDROMEDA), false);
  assert.deepEqual(content.getPublicAccessContents(ANDROMEDA), []);

  const dvdContents = content.getPublicAccessContents(CENTRAL);
  assert.ok(!dvdContents.some(item => item.key === 'metodo-andromeda'));
  assert.equal(
    content.resolveContentRecipientKey({
      extensionId: ANDROMEDA,
      contentKey: 'metodo-andromeda',
      recipientKey: LIAM
    }),
    ''
  );
  assert.throws(
    () => core.listRecipientsForExtension(ANDROMEDA),
    error => error.message === 'extension_not_allowed'
  );
  assert.throws(
    () => core.resolveRecipientTargets({extensionId: ANDROMEDA, fallbackEmail: LIAM}),
    error => error.message === 'extension_not_allowed'
  );
  assert.throws(
    () => core.resolveRecipientEmail({extensionId: ANDROMEDA, fallbackEmail: LIAM}),
    error => error.message === 'extension_not_allowed'
  );

  const previousAllowed = process.env.ALLOWED_EXTENSION_IDS;
  const previousSecret = process.env.SIGNING_SECRET;
  try {
    // Mesmo incluído artificialmente na allowlist, o ID aposentado deve ser recusado.
    process.env.ALLOWED_EXTENSION_IDS = ANDROMEDA;
    process.env.SIGNING_SECRET = 'retired-extension-test-secret';
    assert.throws(
      () => core.createAccessChallenge({
        extensionId: ANDROMEDA,
        recipientEmail: LIAM,
        reason: 'login'
      }),
      error => error.message === 'extension_not_allowed'
    );
  } finally {
    if (previousAllowed === undefined) delete process.env.ALLOWED_EXTENSION_IDS;
    else process.env.ALLOWED_EXTENSION_IDS = previousAllowed;
    if (previousSecret === undefined) delete process.env.SIGNING_SECRET;
    else process.env.SIGNING_SECRET = previousSecret;
  }

  const extensionConfig = fs.readFileSync(
    path.join(__dirname, '..', 'api', 'extension-config.js'),
    'utf8'
  );
  assert.ok(!extensionConfig.includes(ANDROMEDA));
});

test('Ramon keeps the requested scope and recipient display name', () => {
  const renaux = 'pecillnjjgjhippgfhankonbmnogohol';
  const oldAllowed = process.env.ALLOWED_EXTENSION_IDS;
  process.env.ALLOWED_EXTENSION_IDS = [oldAllowed,renaux].join(',');
  try {
    for (const id of RAMON_IDS) {
      const recipient = core.listRecipientsForExtension(id).find(r=>r.key===RAMON);
      assert.equal(recipient?.label, 'Ramon', id);
      assert.equal(core.resolveRecipientEmail({extensionId:id,recipientKey:RAMON}), RAMON, id);
    }
    const contents = content.getPublicAccessContents(CENTRAL);
    for (const key of ["pixel-ai-hub","academy-pass","combo-vitalicio-leandro-ladeira","edu-led-growth","linguagem-secreta-rian-dutra-psicologia-design","renaux-estrategistas-mkt360"]) {
      assert.equal(contents.find(c=>c.key===key)?.recipients.find(r=>r.key===RAMON)?.label, 'Ramon', key);
    }
    for (const item of contents) {
      if (!["pixel-ai-hub","academy-pass","combo-vitalicio-leandro-ladeira","edu-led-growth","linguagem-secreta-rian-dutra-psicologia-design","renaux-estrategistas-mkt360","mkt360-programa-marketing-360-camila-renaux"].includes(item.key)) assert.ok(!item.recipients.some(r=>r.key===RAMON), item.key);
    }
    assert.equal(content.getPublicAccessContents(renaux)[0]?.recipients.find(r=>r.key===RAMON)?.label,'Ramon');
  } finally {
    process.env.ALLOWED_EXTENSION_IDS = oldAllowed;
  }
});

test('Adriel display name preserves the legacy MAP key, recipient routing and content scope', () => {
  const email = 'inovaprodutoss@gmail.com';
  const legacy = 'Inova Produtos';
  const doug = 'jncbkkimmoapjemleedmklnlgiioiffj';
  const ids = [CENTRAL, CLAUDE, LENDARIA, ASIMOV, SUBIDO, RHAWK, doug];
  const oldBlack4 = process.env.EXTENSION_EMAIL_MAP_BLACK2026_4;
  const oldAllowed = process.env.ALLOWED_EXTENSION_IDS;
  try {
    const map = Object.fromEntries(ids.map(id => [id, {[legacy]:email}]));
    map[PIXEL] = {[legacy]:'other@example.com'};
    process.env.EXTENSION_EMAIL_MAP_BLACK2026_4 = JSON.stringify(map);
    process.env.ALLOWED_EXTENSION_IDS = [oldAllowed,doug].join(',');
    const service = require('../lib/access-service');
    for (const id of [...ids, COMBO_BROWSER_READ, 'icbfelnhpolnnlcamcmkadkdkmngdepa']) {
      const recipient = service.listRecipientsForExtension(id).find(r=>r.key===legacy);
      assert.equal(recipient?.label, 'Adriel', id);
      assert.equal(service.resolveRecipientEmail({extensionId:id,recipientKey:legacy}), email, id);
    }
    assert.equal(core.listRecipientsForExtension(PIXEL).find(r=>r.key===legacy)?.label, legacy);
    const contents = content.getPublicAccessContents(CENTRAL);
    for (const item of contents) {
      const recipient = item.recipients.find(r=>r.key===legacy);
      if (['claude-code-architect','combo-vitalicio-leandro-ladeira','ai-coding','edu-led-growth','linguagem-secreta-rian-dutra-psicologia-design'].includes(item.key)) {
        assert.equal(recipient?.label,'Adriel', item.key);
        assert.equal(content.resolveContentRecipientKey({extensionId:CENTRAL,contentKey:item.key,recipientKey:legacy}),legacy);
      } else assert.ok(!item.recipients.some(r=>r.label==='Adriel'),item.key);
    }
    assert.equal(content.getPublicAccessContents(COMBO_BROWSER_READ).find(c=>c.key==='combo-vitalicio-leandro-ladeira')?.recipients.find(r=>r.key===legacy)?.label,'Adriel');
  } finally {
    if(oldBlack4===undefined) delete process.env.EXTENSION_EMAIL_MAP_BLACK2026_4; else process.env.EXTENSION_EMAIL_MAP_BLACK2026_4=oldBlack4;
    process.env.ALLOWED_EXTENSION_IDS=oldAllowed;
  }
});

test('Adriel additional requested courses keep prior routing and remain scoped', () => {
  const email = 'inovaprodutoss@gmail.com', legacy = 'Inova Produtos';
  const doug = 'jncbkkimmoapjemleedmklnlgiioiffj';
  const ids = [CENTRAL,PIXEL,doug,LINGUAGEM,BRANDSDECODED,FLOWGRAMMERS];
  const oldAdd3=process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3;
  const oldAllowed=process.env.ALLOWED_EXTENSION_IDS;
  try {
    const map=JSON.parse(oldAdd3 || '{}');
    for(const id of ids) map[id]={...map[id],[legacy]:email};
    process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3=JSON.stringify(map);
    process.env.ALLOWED_EXTENSION_IDS=[oldAllowed,doug].join(',');
    const service=require('../lib/access-service');
    for(const id of ids){
      assert.equal(service.listRecipientsForExtension(id).find(r=>r.key===legacy)?.label,'Adriel',id);
      assert.equal(service.resolveRecipientEmail({extensionId:id,recipientKey:legacy}),email,id);
    }
    for(const item of content.getPublicAccessContents(CENTRAL)){
      const allowed=['claude-code-architect','combo-vitalicio-leandro-ladeira','pixel-ai-hub','edu-led-growth','ai-coding','linguagem-secreta-rian-dutra-psicologia-design'].includes(item.key);
      const recipient=item.recipients.find(r=>r.key===legacy);
      assert.equal(recipient?.label,allowed?'Adriel':undefined,item.key);
      if(allowed) assert.equal(content.resolveContentRecipientKey({extensionId:CENTRAL,contentKey:item.key,recipientKey:legacy}),legacy);
    }
    for(const key of ['ai-coding','edu-led-growth']){
      assert.equal(content.getPublicAccessContents(COMBO_BROWSER_READ).find(c=>c.key===key)?.recipients.find(r=>r.key===legacy)?.label,'Adriel',key);
    }
    assert.equal(content.getPublicAccessContents(LINGUAGEM)[0]?.recipients.find(r=>r.key===legacy)?.label,'Adriel');
  } finally {
    process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3=oldAdd3;
    process.env.ALLOWED_EXTENSION_IDS=oldAllowed;
  }
});

test.after(()=>{
 if(OLD===undefined) delete process.env.EXTENSION_EMAIL_MAP; else process.env.EXTENSION_EMAIL_MAP=OLD;
 if(OLD_OVERRIDES===undefined) delete process.env.EXTENSION_EMAIL_MAP_OVERRIDES; else process.env.EXTENSION_EMAIL_MAP_OVERRIDES=OLD_OVERRIDES;
 if(OLD_BLACK===undefined) delete process.env.EXTENSION_EMAIL_MAP_BLACK2026; else process.env.EXTENSION_EMAIL_MAP_BLACK2026=OLD_BLACK;
 if(OLD_ADDITIONS===undefined) delete process.env.EXTENSION_EMAIL_MAP_ADDITIONS; else process.env.EXTENSION_EMAIL_MAP_ADDITIONS=OLD_ADDITIONS;
 if(OLD_ADDITIONS_2===undefined) delete process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2; else process.env.EXTENSION_EMAIL_MAP_ADDITIONS_2=OLD_ADDITIONS_2;
 if(OLD_ADDITIONS_3===undefined) delete process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3; else process.env.EXTENSION_EMAIL_MAP_ADDITIONS_3=OLD_ADDITIONS_3;
 if(OLD_ALLOWED===undefined) delete process.env.ALLOWED_EXTENSION_IDS; else process.env.ALLOWED_EXTENSION_IDS=OLD_ALLOWED;
 if(OLD_SIGNING_SECRET===undefined) delete process.env.SIGNING_SECRET; else process.env.SIGNING_SECRET=OLD_SIGNING_SECRET;
});
