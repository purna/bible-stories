import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
// DOM contract for actual shared runtime; not a browser rendering test.
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.attrs={};this.hidden=false;this.disabled=false;this.classList={add(){},toggle(){}}}
 set innerHTML(_){this.nodes={};for(const k of ['h2','.sc-skip','.sc-instruction','.sc-board','.sc-feedback','.sc-continue'])this.nodes[k]=new Element('node');this.nodes['.sc-continue'].hidden=true}
 querySelector(k){return this.nodes[k]}
 querySelectorAll(){return this.children.filter(x=>x.tag==='button')}
 append(...items){this.children.push(...items)}
 before(el){this.previous=el}
 setAttribute(k,v){this.attrs[k]=v}
 focus(){} close(){} show(){} remove(){} addEventListener(){}
}
const body=new Element('body'),stored=new Map();
const context={document:{createElement:t=>new Element(t),body,baseURI:'https://example.org/Gideon/'},localStorage:{setItem:(k,v)=>stored.set(k,v)},URL,Math,setTimeout,clearTimeout};
context.window=context;context.StoryRuntime={setMode(){}};context.StoryProgress={id:'Gideon'};context.addEventListener=()=>{};context.removeEventListener=()=>{};
vm.runInNewContext(fs.readFileSync('shared-tools/story-challenge.js','utf8'),context);
let advances=0;const scenes=[0,1,2].map(i=>({art:['art'+i+'.svg'],caption:'Moment '+i}));
const open=(mode,theme={})=>{assert.ok(context.StoryChapterGames.open({completionGame:{mode,chapterTitle:'Test',scenes,theme}},0,()=>advances++));return body.children.at(-1)};
for(let t=0;t<12;t++){
 const d=open('lights',{object:'Torch',plural:'torches'}), b=d.nodes['.sc-board'],[hint,reset]=b.previous.children;
 const original=b.children.map(x=>x.attrs['aria-pressed']);
 b.children[0].onclick();reset.onclick();assert.deepEqual(b.children.map(x=>x.attrs['aria-pressed']),original);
 for(let steps=0;steps<9&&d.nodes['.sc-continue'].hidden;steps++){
  hint.onclick();const clue=d.nodes['.sc-feedback'].textContent.match(/torch (\d+)/);assert.ok(clue,'hint must identify a valid move');b.children[Number(clue[1])-1].onclick();
 }
 assert.equal(d.nodes['.sc-continue'].hidden,false);assert.ok(b.children.every(x=>x.attrs['aria-pressed']==='true'));assert.equal(stored.get('bible-game:Gideon:1'),'complete');d.nodes['.sc-continue'].onclick();stored.clear();
}
const d=open('signals',{labels:['Stones','Wood','Water']}),b=d.nodes['.sc-board'],[prompt,ready]=b.previous.children;
for(let length=2;length<=4;length++){
 const expected=prompt.textContent.replace('Remember: ','').split(' → ');
 assert.equal(expected.length,length);assert.ok(b.children.every(x=>x.disabled));
 ready.onclick();assert.equal(prompt.textContent,'Your turn!');
 // Show again, then test the wrong-signal path; the round is retained.
 ready.onclick();assert.equal(prompt.textContent,'Remember: '+expected.join(' → '));ready.onclick();
 b.children.find(x=>x.attrs['aria-label']!==expected[0]).onclick();
 assert.match(d.nodes['.sc-feedback'].textContent,/Try the pattern again/);
 for(const label of expected)b.children.find(x=>x.attrs['aria-label']===label).onclick();
}
assert.equal(d.nodes['.sc-continue'].hidden,false);assert.equal(stored.get('bible-game:Gideon:1'),'complete');d.nodes['.sc-continue'].onclick();stored.clear();
const skip=open('lights');skip.nodes['.sc-skip'].onclick();assert.equal(stored.size,0);assert.equal(advances,14);
console.log('Passed 12 randomized torch puzzles, hints, resets, three pattern rounds, replay, incorrect input, completion persistence and skip.');
// Confirm the themed modes are in the live act files, not just prototypes.
for(const [story,id,mode] of [['David','court','signals'],['Noah','door','signals'],['Elijah','carmel','signals'],['Gideon','the_sign','signals'],['Gideon','the_battle','lights'],['Moses','mount_nebo','lights']]){
 const manifest=JSON.parse(fs.readFileSync(story+'/data/manifest.json'));
 const act=JSON.parse(fs.readFileSync(story+'/data/'+manifest.acts.find(a=>a.id===id).file));
 assert.equal(act.completionGame.mode,mode,story+': '+id);
 assert.ok(act.completionGame.theme.title&&act.completionGame.theme.instruction);
 const entry=JSON.parse(fs.readFileSync('__games/games/'+story+'/current-games.json')).chapters.find(c=>c.id===id);
 assert.equal(entry.runtimeMode,mode);
}
console.log('Verified all six live specialised configurations and game-inventory mappings.');
