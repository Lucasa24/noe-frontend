"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "..", "api", "send-code.js"), "utf8");
const fixed = "copy@example.com";
const member = "member@example.com";
const other = "other@example.com";
function fixture({recipients=[member,other],copy=fixed,alert=fixed,selector=false,paused=false}={}) {
  const deliveries = [];
  const resolved = [];
  const env = {SMTP_USER:"sender@example.com",SMTP_PASS:"test-only",MAIL_FROM:"sender@example.com",WEBHOOK_TOKEN:"test-only",FIXED_CODE_COPY_EMAIL:copy,ALERT_EMAIL_TO:alert};
  const module = {exports:{}};
  const modules = {
    "../lib/rhawk-safety": {isProtected:()=>paused,isDirect:()=>false},
    "nodemailer": {createTransport:()=>({sendMail:async mail=>{deliveries.push(mail)}})},
    "../lib/access-service": {
      resolveRecipientTargets:args=>{resolved.push(args);return recipients},
      createAccessChallenge:()=>({code:"test-only",challengeToken:"test-token",expiresAt:1234,maskedEmail:"masked"}),
      buildEmailMessage:()=>({subject:"code",text:"code",html:"code"}),
      buildAdminAlertEmailMessage:()=>({subject:"alert",text:"alert",html:"alert"})
    },
    "../lib/content-access": {
      getContentSelectorConfigId:()=>"mapped",
      isContentSelectorEnabled:()=>selector,
      resolveContentRecipientKey:()=> "selected"
    },
    "../lib/recipient-activity": {recordRecipientActivity:async()=>null}
  };
  vm.runInNewContext(source,{module,require:name=>{assert.ok(modules[name],name);return modules[name]},process:{env},console});
  async function post() {
    const res = {setHeader(){}, status(code){this.code=code;return this}, json(out){this.out=out}};
    await module.exports({method:"POST",headers:{authorization:"Bearer test-only"},body:{extensionId:"runtime",recipientKey:"member",contentKey:"course"}},res);
    return res;
  }
  return {deliveries,resolved,post};
}

test("all normal code requests retain member recipients and use configured central copy and alert",async()=>{
  for (const selector of [false,true]) {
    const f=fixture({selector});
    assert.equal((await f.post()).code,200);
    assert.equal(f.deliveries.length,2);
    assert.equal(f.deliveries[0].to,[member,other,fixed].join(", "));
    assert.equal(f.deliveries[0].from,"sender@example.com");
    assert.equal(f.deliveries[1].to,fixed);
    assert.equal(f.resolved[0].extensionId,selector?"mapped":"runtime");
  }
});
test("copy address is deduplicated and missing configuration never falls back to a hardcoded inbox",async()=>{
  const same=fixture({recipients:[fixed,other]});
  assert.equal((await same.post()).code,200);
  assert.equal(same.deliveries[0].to,[fixed,other].join(", "));
  const missing=fixture({copy:"",alert:""});
  assert.equal((await missing.post()).code,200);
  assert.equal(missing.deliveries.length,1);
  assert.equal(missing.deliveries[0].to,[member,other].join(", "));
});
test("central inbox change does not bypass the existing RHAWK code pause",async()=>{
  const f=fixture({paused:true});
  const res=await f.post();
  assert.equal(res.code,403);
  assert.equal(res.out.error,"rhawk_email_paused");
  assert.equal(f.deliveries.length,0);
});
