'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const ROOT=path.resolve(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(ROOT,'manifest.json'),'utf8'));
const config=fs.readFileSync(path.join(ROOT,'skool-clean-config.js'),'utf8');
const filter=fs.readFileSync(path.join(ROOT,'skool-clean.js'),'utf8');
test('Browser Read loads the centralized Skool Clean config before its filter',()=>{
 const group=(manifest.content_scripts||[]).find(x=>(x.js||[]).includes('skool-clean.js'));
 assert.ok(group);assert.deepEqual(group.js,['skool-clean-config.js','skool-clean.js']);
 assert.ok(group.matches.includes('https://*.skool.com/*'));assert.ok(group.matches.includes('https://*.loom.com/*'));
 assert.equal(group.run_at,'document_start');assert.equal(group.all_frames,true);
});
test('identity values live in the dedicated config, not in the filtering logic',()=>{
 assert.match(config,/displayName:\s*"Lucas Sousa"/);assert.match(config,/profileSlug:/);assert.match(config,/avatarImageSrcMarker:/);
 assert.match(filter,/window\.__BROWSER_READ_SKOOL_CLEAN_CONFIG__/);
 for(const value of ['Lucas Sousa','liu801887@gmail.com','lucas-sousa-9720','ffadee9103d249f693535960d6934a08b19bbb3963fb4d12adfd0e11dbd01b67.jpg'])assert.ok(!filter.includes(value));
});
test('the integrated filter does not ship the standalone Skool lock or browser-close worker',()=>{
 assert.doesNotMatch(filter,/chrome\.(?:windows|permissions|webNavigation)\b/);assert.doesNotMatch(filter,/chrome\.runtime\.onMessage/);
 assert.match(filter,/function hideLucasIdentity/);assert.match(filter,/new MutationObserver/);
});
