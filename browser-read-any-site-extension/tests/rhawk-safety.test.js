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
  const data = {events:0, attempts:0};
  const storage = {getPool(){ data.events++; throw new Error("unexpected DB access"); }};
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
test("legacy signals are ignored without database writes or disclosure", async () => {
  const {post,data}=fixture();
  const result=await post("extension-config",{extensionId:clean,rhawkCheck:true,activeBrowserRead:true});
  assert.equal(result.out.status.blocked,true);
  assert.equal(result.out.status.recent,false);
  assert.equal(data.events,0);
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
function eventBus() {
  const handlers=new Set();
  return {
    addListener:fn=>handlers.add(fn), removeListener:fn=>handlers.delete(fn),
    fire: (...args)=>handlers.forEach(fn=>fn(...args)), size:()=>handlers.size
  };
}
function localProfile(tabs) {
  const ctx={URL,chrome:{
    tabs:{query:async filter=>{
      assert.deepEqual(Array.from(filter.url),["*://*.rhawk.pro/*"]);
      return tabs;
    },onCreated:eventBus(),onRemoved:eventBus(),onReplaced:eventBus(),onUpdated:eventBus()},
    permissions:{contains:async query=>Boolean(query.origins)}
  }};
  vm.runInNewContext(read("rhawk-tabs.js")+"; this.api=rhawkTabs",ctx);
  return ctx;
}
test("local check matches background, discarded and subdomain tabs without an unlocked session",async()=>{
  for(const url of ["https://rhawk.pro/dominio","https://www.rhawk.pro/","https://app.rhawk.pro/a","http://rhawk.pro/"]) {
    assert.equal(await localProfile([{url,active:false,discarded:true}]).api.read(),true);
  }
});
test("foreign domains, embedded links and incognito tabs are not a match",async()=>{
  for(const url of ["https://rhawk.pro.example.org/","https://fake-rhawk.pro/","https://example.org/?url=https://rhawk.pro/","file:///rhawk.pro"]) {
    assert.equal(await localProfile([{url}]).api.read(),false);
  }
  assert.equal(await localProfile([{url:"https://rhawk.pro/",incognito:true}]).api.read(),false);
});
test("missing URL, revoked permission or a query error means unknown",async()=>{
  const ctx=localProfile([{}]);
  assert.equal(await ctx.api.read(),null);
  ctx.chrome.tabs.query=async()=>{throw new Error("offline")};
  assert.equal(await ctx.api.read(),null);
  ctx.chrome.permissions.contains=async()=>false;
  ctx.chrome.tabs.query=async()=>[];
  assert.equal(await ctx.api.read(),null);
});
test("a late result cannot override the newest event, and closing the UI removes listeners",async()=>{
  const ctx=localProfile([]);
  const pending=[],states=[];
  ctx.chrome.tabs.query=()=>new Promise(resolve=>pending.push(resolve));
  const tick=()=>new Promise(resolve=>setImmediate(resolve));
  const stop=ctx.api.watch(x=>states.push(x)); await tick();
  ctx.chrome.tabs.onRemoved.fire(42); await tick();
  pending[1]([]); await tick();
  pending[0]([{url:"https://rhawk.pro/"}]); await tick();
  assert.deepEqual(states,[false]);
  ctx.chrome.tabs.onCreated.fire({}); await tick();
  pending[2]([{url:"https://rhawk.pro/"}]); await tick();
  assert.deepEqual(states,[false,true]);
  stop();
  assert.equal(ctx.chrome.tabs.onCreated.size(),0);
  assert.equal(ctx.chrome.tabs.onRemoved.size(),0);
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
  const tabs=[{url:"https://rhawk.pro/dominio"}];
  const profile=localProfile(tabs);
  const runtime={id:combo,sendMessage(message,cb){
    messages.push(message.type);
    if (message.type==="lock:getExtensionConfig") return cb({ok:true,config:{accessContents:[
      {key:contentKey,label:"RHAWK.pro",available:true,recipients:[{key:"hidden",label:"Hidden"}]},
      {key:"asimov",label:"ASIMOV",available:true,recipients:[]}
    ]}});
    if (message.type==="lock:getState") return cb({configured:true,sendStatus:"idle",extensionId:combo});

    cb({});
  }};
  const ctx={rhawkTabs:profile.api,HTMLElement:Element,HTMLButtonElement:Button,HTMLInputElement:Input,HTMLUListElement:List,
    chrome:{runtime,storage:{local:{get:async()=>({})},onChanged:{addListener(){}}}},
    document:new Element(),setTimeout,clearTimeout,console};
  vm.runInNewContext(read("blocked.js"),ctx);
  const tick=()=>new Promise(resolve=>setImmediate(resolve));
  await tick();
  const click=selector=>picker.listeners.click({target:new Button(selector)});
  assert.match(elements["#recipient-list"].innerHTML,/Consultar abas/);
  click("button[data-content-key]"); await tick();
  assert.match(elements["#rhawk-notice"].textContent,/aberto neste perfil/);
  assert.doesNotMatch(picker.innerHTML,/data-recipient-key/);
  click("#content-back"); await tick();
  assert.match(elements["#recipient-list"].innerHTML,/ASIMOV/);
  tabs.length=0;
  click("button[data-content-key]"); await tick();
  assert.match(elements["#rhawk-notice"].textContent,/Nenhuma aba/);
  assert.ok(!messages.includes("lock:sendCode"));
  assert.ok(!messages.includes("lock:rhawkSafety"));
});
