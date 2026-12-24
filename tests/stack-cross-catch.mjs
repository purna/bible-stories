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
let d=open('stack',{object:'Block'}),b=d.nodes['.sc-board'];
b.children.find(x=>x.attrs['aria-label']==='Block width 1').onclick();assert.equal(d.nodes['.sc-continue'].hidden,true);
for(let n=5;n>=1;n--)b.children.find(x=>x.attrs['aria-label']==='Block width '+n).onclick();
assert.equal(b.previous.children.length,5);assert.equal(d.nodes['.sc-continue'].hidden,false);d.nodes['.sc-continue'].onclick();assert.equal(advances,1);
for(let trial=0;trial<20;trial++){
 d=open('crossing',{traveller:'Traveller'});b=d.nodes['.sc-board'];
 for(let row=0;row<6;row++){
  const wrong=b.children.slice(row*3,row*3+3).find(x=>x.attrs['aria-label'].endsWith('blocked'));wrong.onclick();
  const good=b.children.slice(row*3,row*3+3).find(x=>x.attrs['aria-label'].endsWith('clear'));assert.equal(good.disabled,false);good.onclick();
 }
 assert.equal(d.nodes['.sc-continue'].hidden,false);d.nodes['.sc-continue'].onclick();
}
d=open('catch',{object:'Manna'});b=d.nodes['.sc-board'];
b.children.find(x=>x.attrs['aria-label'].endsWith('empty')).onclick();
for(let i=0;i<6;i++)b.children.find(x=>x.attrs['aria-label'].endsWith('— Manna')).onclick();
assert.equal(d.nodes['.sc-continue'].hidden,false);d.nodes['.sc-continue'].onclick();
assert.equal(advances,22);
stored.clear();d=open('catch',{object:'Manna'});d.nodes['.sc-board'].previous.children[0].onclick();d.nodes['.sc-skip'].onclick();assert.equal(stored.size,0);assert.equal(advances,23);
console.log('Stack, crossing (20 random paths), catching, incorrect actions, timed skip and win persistence passed.');
