import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
let mapped=0,native=0;
const modes={};
for(const s of read('__shared/chapter-games/story-game-plan.json').stories){
 const story=s.storyId==='Babel'?'Abraham/Babel':s.storyId,owner=s.storyId==='Babel'?'Abraham':story;
 const inv=read('__games/games/'+s.storyId+'/current-games.json'),cache=new Set(read(owner+'/precache-manifest.json').urls);
 const manifest=read(story+'/data/manifest.json'),html=fs.readFileSync(story+'/index.html','utf8');
 for(const entry of inv.chapters){
  const a=manifest.acts.find(a=>a.id===entry.id);assert.ok(a);
  const act=read(story+'/data/'+a.file),g=act.completionGame;
  if(entry.status==='live-copy'){assert.ok(!g,'Native game overwritten');native++;continue;}
  assert.ok(g,story+': '+entry.id);mapped++;modes[g.mode]=(modes[g.mode]||0)+1;
  assert.match(html,/story-challenge\.js\?v=(?:completion\d+|daniel21)/);
  assert.ok(cache.has('../shared-tools/story-challenge.js'));
  const player=html.includes('shared-tools/story-player.js')?'shared-tools/story-player.js':story+'/'+html.match(/src="(js\/[^"]+(?:-story|-comic)\.js)\?v=(?:completion\d+|daniel21)"/)[1];
  assert.match(fs.readFileSync(player,'utf8'),/StoryChapterGames\?\.open/);
  assert.ok(g.scenes.length>0);
  if(g.mode==='sequence')assert.ok(g.scenes.length>=3&&g.scenes.length<=4);
  for(const scene of g.scenes){
   assert.ok(scene.caption&&scene.art.length);
   for(const a of scene.art){assert.ok(fs.existsSync(path.join(story,a)),a);assert.ok(cache.has(path.relative(owner,path.join(story,a))),a);}
  }
 }
}
assert.equal(mapped,188);assert.equal(native,26);
console.log('All 188 shared game configurations and 26 untouched native games verified; offline art and launch paths exist.',modes);
// Execute the runtime against a minimal DOM contract to test the three actual game loops.
// This is a logic test, not a browser rendering or device test.
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.attrs={};this.hidden=false;this.disabled=false;this.classList={add(){},toggle(){}}}
 set innerHTML(_){this.nodes={};for(const k of ['h2','.sc-skip','.sc-instruction','.sc-board','.sc-feedback','.sc-continue'])this.nodes[k]=new Element('node');this.nodes['.sc-continue'].hidden=true;}
 querySelector(k){return this.nodes[k]}
 querySelectorAll(){return this.children.filter(x=>x.tag==='button')}
 append(...items){this.children.push(...items)}
 before(el){this.previous=el;}
 setAttribute(k,v){this.attrs[k]=v}
 focus(){}
 close(){}
 show(){}
 remove(){}
 addEventListener(){}
}
const body=new Element('body'),stored=new Map(),context={document:{createElement:t=>new Element(t),body,baseURI:'https://example.org/Story/'},location:{pathname:'/Story/'},localStorage:{setItem:(k,v)=>stored.set(k,v)},URL,Math,setTimeout,clearTimeout};
context.window=context;context.StoryRuntime={setMode(){}};context.StoryProgress={id:'Story'};context.addEventListener=()=>{};context.removeEventListener=()=>{};
vm.runInNewContext(fs.readFileSync('shared-tools/story-challenge.js','utf8'),context);
let advances=0;const scenes=[0,1,2].map(i=>({art:['art'+i+'.svg'],caption:'Moment '+i}));
const open=mode=>{assert.equal(context.StoryChapterGames.open({id:mode,completionGame:{mode,chapterTitle:'Test',scenes}},0,()=>advances++),true);return body.children.at(-1)};
let d=open('sequence'),board=d.nodes['.sc-board'];for(const s of scenes)board.children.find(b=>b.attrs['aria-label']===s.caption).onclick();
assert.equal(d.nodes['.sc-continue'].hidden,false);assert.equal(stored.get('bible-game:Story:1'),'complete');d.nodes['.sc-continue'].onclick();assert.equal(advances,1);
stored.clear();
d=open('picture');board=d.nodes['.sc-board'];for(let i=0;i<9;i++){const p=board.children.findIndex(b=>b.attrs['aria-label'].endsWith('piece '+(i+1)));if(p!==i){board.children[i].onclick();board.children[p].onclick();}}
assert.equal(d.nodes['.sc-continue'].hidden,false);d.nodes['.sc-continue'].onclick();assert.equal(advances,2);stored.clear();
// Memory: reveal then wait out mismatches, comparing cards in play; no internal state used.
d=open('memory');board=d.nodes['.sc-board'];for(let i=0;i<board.children.length;i++){const a=board.children[i];if(a.disabled)continue;a.onclick();for(let j=i+1;j<board.children.length;j++){const b=board.children[j];if(b.disabled)continue;b.onclick();if(a.disabled)break;await new Promise(r=>setTimeout(r,760));a.onclick();}}
assert.equal(d.nodes['.sc-continue'].hidden,false);d.nodes['.sc-continue'].onclick();assert.equal(advances,3);stored.clear();
d=open('picture');d.nodes['.sc-skip'].onclick();assert.equal(advances,4);assert.equal(stored.size,0);
console.log('Passed sequence, picture swap, memory match and skip logic (simulated DOM).');

stored.clear();d=open('route');board=d.nodes['.sc-board'];
const seen=new Set([0]),queue=[[0]],walls=new Set(board.children.flatMap((b,i)=>b.attrs['aria-label'].includes('blocked')?[i]:[]));let route;
while(queue.length){const p=queue.shift(),i=p.at(-1);if(i===24){route=p;break;}for(const j of [i-5,i+5,i-1,i+1])if(j>=0&&j<25&&!walls.has(j)&&!seen.has(j)&&Math.abs(Math.floor(i/5)-Math.floor(j/5))+Math.abs(i%5-j%5)===1){seen.add(j);queue.push([...p,j]);}}
assert.ok(route);for(const i of route.slice(1))board.children[i].onclick();assert.equal(d.nodes['.sc-continue'].hidden,false);d.nodes['.sc-continue'].onclick();assert.equal(advances,5);
stored.clear();d=open('search');board=d.nodes['.sc-board'];for(let i=0;i<3;i++){const p=board.previous;board.children.find(b=>!b.disabled&&b.style.backgroundPosition===p.style.backgroundPosition).onclick();}
assert.equal(d.nodes['.sc-continue'].hidden,false);d.nodes['.sc-continue'].onclick();assert.equal(advances,6);
console.log('Passed route navigation and picture-detail search logic.');
