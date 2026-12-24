import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['scripts/story-completion-audit.mjs']);
const audit=JSON.parse(fs.readFileSync('__docs/story-qa/summary.json'));
assert.equal(audit.stories.length,24);
for(const story of audit.stories){
 const html=fs.readFileSync(path.join(story.story,'__docs/qa.html'),'utf8');
 assert.equal((html.match(/<article data-review=/g)||[]).length,story.panels);
 assert.equal((html.match(/<div class="composite">/g)||[]).length,story.panels);
 assert.equal((html.match(/<div class="layers">/g)||[]).length,story.panels);
 assert.match(html,/Review notes/);
}
const act=JSON.parse(fs.readFileSync('Abraham/data/act1_the_call.json'));
const cached=new Set(JSON.parse(fs.readFileSync('Abraham/precache-manifest.json')).urls);
const images=new Set();
for(const line of act.lines){
 assert.equal(line.readAloud,true);
 assert.ok(line.cite.startsWith('Genesis 12:'));
 for(const key of ['background','middleGround','foreground']){
  const asset=line.sceneLayers[key];
  assert.ok(asset&&!images.has(asset),'Expected unique '+key);
  images.add(asset);
  assert.ok(cached.has(asset));
  assert.match(fs.readFileSync(path.join('Abraham',asset),'utf8'),/viewBox="0 0 1920 1080"/);
 }
 assert.ok(fs.existsSync(path.join('Abraham',line.audioSfx)));
 assert.ok(cached.has(line.audioSfx));
 assert.ok(line.items[0].entryFx);
}
assert.equal(images.size,12);
console.log('Passed '+audit.stories.length+' QA pages and '+audit.totals.panels+' panel reviews; 12 distinct offline-cached pilot SVGs and four audio cues.');
