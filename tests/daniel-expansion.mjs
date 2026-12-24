import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {danielExpansion} from '../scripts/completion/daniel-chapters.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const m=read('Daniel/data/manifest.json');
assert.deepEqual(m.acts.map(a=>a.id),['table','statue','furnace','proud_king','writing','den','four_beasts','ram_and_goat','seventy_weeks','final_vision']);
const precache=new Set(read('Daniel/precache-manifest.json').urls);
assert.ok(precache.has('js/chapter-migration.js'));
const inventory=read('__games/games/Daniel/current-games.json').chapters;
assert.equal(inventory.length,10);
assert.equal(inventory.filter(c=>c.status==='live-copy').length,2);
assert.equal(inventory.find(c=>c.id==='writing').file,'chapter-04.html');
assert.equal(read('Daniel/data/scenes/writing_wall.json').chapter,4);
assert.equal(read('Daniel/data/vision-scenes.json').find(c=>c.id==='writing_wall')?.chapter??read('Daniel/data/scenes/writing_wall.json').chapter,4);
let panels=0;
for(const ch of danielExpansion){
 const a=m.acts[ch.number-1];assert.equal(a.id,ch.id);assert.ok(a.expansion);
 const d=read('Daniel/data/'+a.file);assert.equal(d.lines.length,ch.pages.length);assert.equal(d.completionGame.mode,ch.mode);
 assert.ok(d.completionGame.theme.instruction);
 for(const line of d.lines){
  assert.match(line.cite,/^Daniel \d+:/);assert.equal(line.readAloud,true);
  assert.ok(line.items[0].text.split(/\s+/).length<=65);
  assert.ok(precache.has(line.audioSfx));
  for(const file of Object.values(line.sceneLayers)){assert.ok(precache.has(file));assert.ok(fs.existsSync('Daniel/'+file));}
  panels++;
 }
 assert.ok(precache.has('data/'+a.file));
}
assert.equal(panels,34);
const context={};context.window=context;vm.runInNewContext(fs.readFileSync('Daniel/js/chapter-migration.js','utf8'),context);
const oldSave={actIdx:3,lineIdx:2,hasChosen:true,state:JSON.stringify({log:[{chapter:3,key:'a'},{chapter:1,key:'b'}]}),decisions:JSON.stringify([{chapter:4,id:'c'}])};
const data=new Map([['bible-chapter:Daniel:1','complete'],['bible-chapter:Daniel:4','complete'],['bible-chapter:Daniel:5','complete'],['bible-game:Daniel:4','complete'],['bible-story:Daniel:complete','complete'],['daniel-comic-save',JSON.stringify(oldSave)]]);
const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
assert.ok(context.DanielChapterMigration.migrate(storage));
assert.equal(data.get('bible-chapter:Daniel:1'),'complete');assert.equal(data.has('bible-chapter:Daniel:4'),false);
assert.equal(data.get('bible-chapter:Daniel:5'),'complete');assert.equal(data.get('bible-chapter:Daniel:6'),'complete');
assert.equal(data.get('bible-game:Daniel:5'),'complete');assert.equal(data.has('bible-story:Daniel:complete'),false);
const migrated=JSON.parse(data.get('daniel-comic-save'));assert.equal(migrated.actIdx,4);assert.equal(migrated.lineIdx,2);
assert.equal(JSON.parse(migrated.state).log[0].chapter,4);assert.equal(JSON.parse(migrated.state).log[1].chapter,1);assert.equal(JSON.parse(migrated.decisions)[0].chapter,5);
data.set('bible-chapter:Daniel:4','complete');const before=JSON.stringify([...data]);assert.ok(context.DanielChapterMigration.migrate(storage));assert.equal(JSON.stringify([...data]),before);
console.log('Daniel: canonical chapter order, 34 new pages, native exports, five new mappings, offline paths and idempotent progress migration passed.');
