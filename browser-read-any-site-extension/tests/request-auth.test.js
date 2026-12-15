'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const {assertWebhookAuthorized}=require('../lib/request-auth');
const oldToken=process.env.WEBHOOK_TOKEN;
test.after(()=>{if(oldToken===undefined)delete process.env.WEBHOOK_TOKEN;else process.env.WEBHOOK_TOKEN=oldToken;});
test('rejects requests when WEBHOOK_TOKEN is not configured on the server',()=>{
 delete process.env.WEBHOOK_TOKEN;
 assert.throws(()=>assertWebhookAuthorized({headers:{}}),(e)=>e.statusCode===503&&e.message==='webhook_auth_not_configured');
});
test('rejects missing and incorrect bearer tokens',()=>{
 process.env.WEBHOOK_TOKEN='test-webhook-secret';
 assert.throws(()=>assertWebhookAuthorized({headers:{}}),(e)=>e.statusCode===401&&e.message==='unauthorized');
 assert.throws(()=>assertWebhookAuthorized({headers:{authorization:'Bearer wrong-token'}}),(e)=>e.statusCode===401&&e.message==='unauthorized');
});
test('accepts the exact configured bearer token',()=>{
 process.env.WEBHOOK_TOKEN='test-webhook-secret';
 assert.doesNotThrow(()=>assertWebhookAuthorized({headers:{authorization:'Bearer test-webhook-secret'}}));
});
