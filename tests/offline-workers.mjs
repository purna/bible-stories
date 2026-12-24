import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const base='https://example.test/bible-stories/';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const summaries=read('__docs/story-qa/summary.json').stories;
const stories=summaries.map(s=>s.story);
const database=new Map();
const key=x=>typeof x==='string'?x:x.href||x.url;
const file=x=>decodeURIComponent(new URL(key(x)).pathname.slice('/bible-stories/'.length));
const cacheMatch=(map,req,{ignoreSearch=false}={})=>{
 const url=key(req);if(map.has(url))return map.get(url);
 if(ignoreSearch){const p=new URL(url).pathname;for(const [u,r] of map)if(new URL(u).pathname===p)return r;}
};
const caches={
 open:async name=>{if(!database.has(name))database.set(name,new Map());const map=database.get(name);return {put:async(req,res)=>map.set(key(req),res),match:async(req,opts)=>cacheMatch(map,req,opts),addAll:async urls=>{for(const u of urls)map.set(key(u),response(u));}};},
 keys:async()=>[...database.keys()], delete:async n=>database.delete(n),
 match:async(req,opts)=>{for(const map of database.values()){const r=cacheMatch(map,req,opts);if(r)return r;}}
};
function response(u){const f=file(u);return {ok:true,status:200,path:f,clone(){return this},json:async()=>read(f)};}
function worker(owner){
 const location=new URL((owner?owner+'/':'')+'sw.js',base);let online=true;const events={};
 const ctx={URL,caches,console:{warn(){}},Response:{error:()=>({ok:false})},self:{location,addEventListener:(n,cb)=>events[n]=cb,skipWaiting:()=>{},clients:{claim:()=>Promise.resolve()}}};
 // Workers resolve relative fetches against their own origin/scope.
 ctx.fetch=async req=>{if(!online)throw Error('Offline');const u=new URL(key(req),location),f=file(u);if(!fs.existsSync(f)||!fs.statSync(f).isFile())return {ok:false,status:404};return response(u);};
 vm.runInNewContext(fs.readFileSync((owner?owner+'/':'')+'sw.js','utf8'),ctx);
 const lifecycle=async n=>{let p;events[n]({waitUntil:v=>p=v});await p;};
 const get=async (p,mode='same-origin')=>{let result;const url=new URL(p,base).href;events.fetch({request:{url,method:'GET',mode,destination:mode==='navigate'?'document':''},respondWith:p=>result=p,waitUntil:()=>{}});assert.ok(result,'No worker response for '+p);const res=await result;assert.equal(res?.path,p.split('?')[0],p+' unavailable offline');};
 return {install:()=>lifecycle('install'),activate:()=>lifecycle('activate'),offline:()=>online=false,get};
}
let checks=0;
for(const owner of stories.filter(s=>s!=='Abraham/Babel')){
 database.clear();
 const w=worker(owner);await w.install();await w.activate();w.offline();
 const working=owner==='Abraham'?[owner,'Abraham/Babel']:[owner];
 for(const s of working){
  await w.get(s+'/index.html','navigate');await w.get(s+'/data/manifest.json?version=74');
  for(const a of read(s+'/data/manifest.json').acts){
   await w.get(s+'/data/'+a.file+'?version=74');
   const l=read(s+'/data/'+a.file).lines[0];await w.get(s+'/'+l.sceneLayers.background);
   checks++;
  }
 }
 if(summaries.some(s=>working.includes(s.story)&&s.gameMapped))await w.get('shared-tools/story-challenge.js?completion74');
}
database.clear();
const w=worker('');await w.install();
database.set('Adam-comic-test-existing',new Map());database.set('bible-stories-cache-old',new Map());
await w.activate();assert.ok(database.has('Adam-comic-test-existing'));assert.ok(!database.has('bible-stories-cache-old'));
w.offline();
for(const s of stories){await w.get(s+'/index.html','navigate');await w.get(s+'/data/manifest.json');}
console.log('Mock service-worker installs and offline fetches passed: '+checks+' live chapter JSON files plus representative art, all 24 story entry points and manifests, shared game JS, root cache cleanup. No physical browser/network test.');
