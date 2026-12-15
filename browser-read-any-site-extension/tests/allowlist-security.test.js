'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const {createAccessChallenge}=require('../lib/access-service-core');
const oldAllow=process.env.ALLOWED_EXTENSION_IDS, oldSecret=process.env.SIGNING_SECRET;
test.after(()=>{if(oldAllow===undefined)delete process.env.ALLOWED_EXTENSION_IDS;else process.env.ALLOWED_EXTENSION_IDS=oldAllow;if(oldSecret===undefined)delete process.env.SIGNING_SECRET;else process.env.SIGNING_SECRET=oldSecret;});
test('authorization fails closed when ALLOWED_EXTENSION_IDS is empty',()=>{
 delete process.env.ALLOWED_EXTENSION_IDS;process.env.SIGNING_SECRET='test-signing-secret';
 assert.throws(()=>createAccessChallenge({extensionId:'abcdefghijklmnopabcdefghijklmnop',recipientEmail:'member@example.test',reason:'test'}),(e)=>e.statusCode===503&&e.message==='extension_allowlist_not_configured');
});
test('authorization accepts only IDs explicitly present in ALLOWED_EXTENSION_IDS',()=>{
 const id='abcdefghijklmnopabcdefghijklmnop';process.env.ALLOWED_EXTENSION_IDS=id;process.env.SIGNING_SECRET='test-signing-secret';
 assert.doesNotThrow(()=>createAccessChallenge({extensionId:id,recipientEmail:'member@example.test',reason:'test'}));
 assert.throws(()=>createAccessChallenge({extensionId:'ponmlkjihgfedcbaponmlkjihgfedcba',recipientEmail:'member@example.test',reason:'test'}),(e)=>e.statusCode===403&&e.message==='extension_not_allowed');
});
