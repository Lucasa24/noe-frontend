"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const {createRequire} = require("node:module");
const path = require("node:path");
const [direct, clean, combo] = ["ebfndfgcpnomfmbnpfhnghbemgogoehl", "icbfelnhpolnnlcamcmkadkdkmngdepa", "miipjameglmiodjjgghegcidmkiefmlg"];
const contentKey = "rhawk-pro";
const env = { WEBHOOK_TOKEN: "demo", SIGNING_SECRET: "test-only-not-real".repeat(2) };
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
function fixture() {
  const data = { recent: false, error: false, events: 0, attempts: 0 };
  const storage = {
    isBillingStorageAvailable: () => true,
    getPool: () => ({ async query(sql) {
      if (data.error) throw new Error("offline");
      if (sql.startsWith("INSERT")) { data.recent = true; data.events++; }
      return {rows: [{recent: data.recent, present: true}]};
    } })
  };
  function load(file) {
    const module = {exports:{}};
    const importer = createRequire(path.join(__dirname, "..", file));
    const requireFake = name => {
      if (name.endsWith("billing-state")) return storage;
      if (name.endsWith("rhawk-safety")) return guard;
      if (name === "nodemailer") return {createTransport() { data.attempts++; throw new Error("SMTP forbidden"); }};
      if (name === "./_extension-config-core") return {};
      return importer(name);
    };
    vm.runInNewContext(read(file), {module, require:requireFake, Buffer, process:{env}, console}, {filename:file});
    return module.exports;
  }
  const guard = load("lib/rhawk-safety.js");
  async function post(route, body, auth = "demo") {
    const res = { setHeader(){}, status(code){this.code = code; return this;}, json(out){this.out=out;} };
    await load("api/"+route+".js")({method:"POST", body, headers:{authorization:"Bearer "+auth}},res);
    return res;
  }
  return {post, guard, data};
}
test("parallel direct, clean and combo requests never issue a code", async () => {
  const {post,data} = fixture();
  const results = await Promise.all([direct,clean,combo,combo].map(extensionId =>
    post("send-code", {extensionId, contentKey:extensionId === combo ? contentKey : ""})));
  for (const result of results) {
    assert.equal(result.code,403);
    assert.equal(result.out.error,"rhawk_email_paused");
  }
  assert.equal(data.attempts,0);
});
test("paused verification, administrative routes and directory", async () => {
  const {post,data} = fixture();
  for (const extensionId of [direct,clean]) {
    const r = await post("recipients",{extensionId});
    assert.equal(r.out.recipients.length,0);
    for (const route of ["maintenance-code","rhawk-maintenance-code"]) {
      for (const action of ["request","verify"]) {
        const result = await post(route,{extensionId,action});
        assert.equal(result.out.error,"rhawk_email_paused");
      }
    }
  }
  for (const extensionId of [direct,clean,combo]) {
    const result = await post("verify-code",{extensionId,contentKey:extensionId===combo?contentKey:""});
    assert.equal(result.out.error,"rhawk_email_paused");
  }
  assert.equal(data.attempts,0);
});
test("reject unauthenticated and out-of-scope reports", async () => {
  const {post,data}=fixture();
  const body={extensionId:combo,rhawkCheck:true,activeBrowserRead:true};
  assert.equal((await post("extension-config",body,"wrong")).code,401);
  assert.equal((await post("extension-config",{...body,extensionId:"other"})).code,403);
  assert.equal(data.events,0);
});
test("only a recent signal results in the activity message, never in authorization", async () => {
  const {post,guard,data} = fixture();
  assert.equal((await guard.notice(combo)).recent,false);
  const result=await post("extension-config",{extensionId:clean,rhawkCheck:true,activeBrowserRead:true});
  assert.equal(result.out.status.blocked,true);
  assert.equal(data.events,1);
  assert.equal((await guard.notice(combo)).recent,true);
  data.recent=false;
  assert.equal((await guard.notice(combo)).blocked,true);
  data.error=true;
  assert.equal((await guard.notice(direct)).recent,false);
  assert.equal((await guard.notice(direct)).blocked,true);
});
test("public configuration suppresses only the paused directory and retains unrelated options", async () => {
  const {guard}=fixture();
  const other={key:"asimov",available:true,recipients:[{key:"sample"}]};
  const config={accessContents:[{key:contentKey,available:true,recipients:[{}]},other]};
  const output=await guard.protectConfig(combo,config);
  assert.equal(output.accessContents[0].available,false);
  assert.equal(output.accessContents[0].recipients.length,0);
  assert.equal(output.accessContents[1],other);
  assert.equal(await guard.protectConfig("other",config),config);
  assert.equal(config.accessContents[0].available,true);
});
test("a local report requires both a current unlocked RHAWK session and a live tab", async () => {
  const calls=[];
  const state={extensionId:combo,unlocked:true,contentKey,sessionId:"old"};
  let discarded=false;
  const ctx={
    chrome:{runtime:{id:combo},storage:{session:{get:async()=>({sid:"now"})}},tabs:{query:async()=>[{discarded}]}},
    getLockState:async()=>state, SESSION_KEY:"sid", DEFAULT_WEBHOOK_URL:"test",
    getAuthConfig:async()=>({webhookUrl:"test",webhookToken:"demo"}), buildSiblingApiUrl:()=>"/extension-config",
    postJson:async (url,body)=>{calls.push(body);return {ok:true,status:{recent:false}};}
  };
  const src=read("sw.js");
  vm.runInNewContext(src.slice(src.indexOf("const RHAWK_DIRECT_IDS"),src.indexOf("chrome.runtime.onInstalled.addListener")),ctx);
  await ctx.rhawkSafetyStatus(true);
  state.sessionId="now"; discarded=true;
  await ctx.rhawkSafetyStatus(true);
  discarded=false; state.contentKey="asimov";
  await ctx.rhawkSafetyStatus(true);
  assert.equal(calls.length,0);
  state.contentKey=contentKey;
  const result=await ctx.rhawkSafetyStatus(true);
  assert.equal(result.blocked,true);
  assert.equal(result.recent,true);
  assert.deepEqual(Object.keys(calls[0]).sort(),["activeBrowserRead","extensionId","rhawkCheck"]);
  ctx.postJson=async()=>{throw new Error("offline");};
  state.unlocked=false;
  assert.equal((await ctx.rhawkSafetyStatus()).blocked,true);
});
test("click and back in the selector never send a code, including when an older config is cached", async () => {
  class Element {
    constructor(){this.style={};this.listeners={};this.isConnected=true;}
    addEventListener(name,fn){this.listeners[name]=fn;}
    contains(){return true;}
    querySelector(key){return elements[key] || null;}
  }
  class Button extends Element {
    constructor(selector){super(); this.selector=selector;}
    closest(selector){return selector===this.selector?this:null;}
    getAttribute(){return contentKey;}
  }
  class Input extends Element {}
  class List extends Element {}
  const elements={"#recipient-picker":new Element(),"#recipient-list":new List(),"#recipient-empty":new Element(),
    "#rhawk-notice":new Element(),"#status":new Element()};
  const picker=elements["#recipient-picker"];
  const messages=[];
  let recent=true;
  const runtime={id:combo,sendMessage(message,cb){
    messages.push(message.type);
    if (message.type==="lock:getExtensionConfig") return cb({ok:true,config:{accessContents:[
      {key:contentKey,label:"RHAWK.pro",available:true,recipients:[{key:"hidden",label:"Hidden"}]},
      {key:"asimov",label:"ASIMOV",available:true,recipients:[]}
    ]}});
    if (message.type==="lock:getState") return cb({configured:true,sendStatus:"idle",extensionId:combo});
    if (message.type==="lock:rhawkSafety") return cb(recent ? {blocked:true,recent:true,error:"Atividade recente"} : null);
    cb({});
  }};
  const ctx={HTMLElement:Element,HTMLButtonElement:Button,HTMLInputElement:Input,HTMLUListElement:List,
    chrome:{runtime,storage:{local:{get:async()=>({})},onChanged:{addListener(){}}}},
    document:new Element(),setTimeout,clearTimeout,console};
  vm.runInNewContext(read("blocked.js"),ctx);
  const tick=()=>new Promise(resolve=>setImmediate(resolve));
  await tick();
  const click=selector=>picker.listeners.click({target:new Button(selector)});
  assert.match(elements["#recipient-list"].innerHTML,/Ver aviso/);
  click("button[data-content-key]"); await tick();
  assert.match(elements["#rhawk-notice"].textContent,/Atividade recente/);
  assert.doesNotMatch(picker.innerHTML,/data-recipient-key/);
  click("#content-back"); await tick();
  assert.match(elements["#recipient-list"].innerHTML,/ASIMOV/);
  recent=false;
  click("button[data-content-key]"); await tick();
  assert.match(elements["#rhawk-notice"].textContent,/pausado/);
  assert.ok(!messages.includes("lock:sendCode"));
});
