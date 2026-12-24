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
let d=open('craft',{recipes:[{result:'Hull',ingredients:['Wood','Tools'],hint:'Build'},{result:'Seal',ingredients:['Pitch','Planks'],hint:'Seal'}],extras:['Wool']});
let b=d.nodes['.sc-board'],combine=b.previous.children[0];
function pick(...items){for(const item of items)b.children.find(x=>x.textContent===item).onclick();}
pick('Wood','Wool');combine.onclick();assert.equal(d.nodes['.sc-continue'].hidden,true);
pick('Wool','Tools');combine.onclick();assert.equal(d.nodes['.sc-continue'].hidden,true);
pick('Pitch','Planks');combine.onclick();assert.equal(d.nodes['.sc-continue'].hidden,false);
d.nodes['.sc-continue'].onclick();assert.equal(advances,1);stored.clear();
d=open('packing',{labels:['A','B','C','D']});b=d.nodes['.sc-board'];
const opts=b.previous.children;
opts[4].onclick();opts[4].onclick();opts[4].onclick();opts[4].onclick();
b.children[3].onclick();assert.ok(b.children.every(x=>x.attrs['data-piece']===-1),'Invalid placement changed the grid');
// Place and remove A; then use all four pieces.
b.children[0].onclick();assert.equal(b.children[0].attrs['data-piece'],0);
b.children[0].onclick();assert.ok(b.children.every(x=>x.attrs['data-piece']===-1));
b.children[0].onclick();opts[1].onclick();b.children[2].onclick();opts[2].onclick();b.children[5].onclick();opts[3].onclick();b.children[6].onclick();
assert.equal(d.nodes['.sc-continue'].hidden,false);
assert.ok(b.children.every(x=>x.attrs['data-piece']>=0));d.nodes['.sc-continue'].onclick();assert.equal(advances,2);
stored.clear();d=open('packing',{labels:['A','B','C','D']});d.nodes['.sc-skip'].onclick();assert.equal(advances,3);assert.equal(stored.size,0);
console.log('Crafting and packing passed: invalid moves, correct recipes, rotation, removal, success and skip.');
