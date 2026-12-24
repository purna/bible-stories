import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
class AudioMock{constructor(src){this.src=src;this.volume=1;this.paused=true;this.currentTime=0;}addEventListener(){}play(){this.paused=false;return Promise.resolve();}pause(){this.paused=true;}}
let time=0,id=0;const timers=new Map();
const context={Audio:AudioMock,document:{querySelector:()=>null,head:{appendChild(){}},createElement:()=>({}),addEventListener(){}},localStorage:{getItem:()=>null},performance:{now:()=>time},setInterval:cb=>{timers.set(++id,cb);return id},clearInterval:i=>timers.delete(i),setTimeout:()=>0,clearTimeout(){}};context.window=context;
const source=fs.readFileSync('__template/js/audio-manager.js','utf8');vm.runInNewContext(source,context);
const audio=new context.AudioManager(),flush=()=>{time+=1000;for(const cb of [...timers.values()])cb();};
assert.equal(audio.bgm.volume,.3);audio.bgm.paused=false;audio.playSfx('effect.mp3');const cue=[...audio.activeSfx][0];assert.equal(cue.volume,.5);
audio.setNarrationFocus(true);flush();assert.equal(cue.volume,.18);assert.equal(audio.bgm.volume,.09);
audio.playSfx('second.mp3');assert.equal([...audio.activeSfx][1].volume,.18);
const quiet=audio.startSfxLoop('quiet.mp3',.08);assert.equal(quiet.volume,.08);
audio.setNarrationFocus(false);flush();assert.equal(cue.volume,.5);assert.equal(quiet.volume,.08);assert.equal(audio.bgm.volume,.3);
let completed=false;audio.fadeTo(0,()=>{completed=true});audio.setNarrationFocus(true);flush();assert.equal(completed,true);assert.equal(audio.bgm.volume,0);
audio.stopSfx();assert.equal(audio.activeSfx.size,0);assert.ok(cue.paused);
for(const dir of fs.readdirSync('.'))if(fs.existsSync(dir+'/js/audio-manager.js'))assert.equal(fs.readFileSync(dir+'/js/audio-manager.js','utf8'),source,dir+' diverged from the template');
const report=JSON.parse(fs.readFileSync('__docs/story-qa/audio-timing.json'));assert.equal(report.stats.pages,report.pages.length);assert.equal(report.stats.missing,0);assert.equal(report.stats.cues,report.cues.length);assert.ok(report.stats.knownDuration+report.stats.unknownDuration===report.stats.cues);for(const cue of report.cues)assert.ok(fs.existsSync(cue.file));
console.log('Narration mix: restores existing levels, preserves fade callbacks, quiet loops, mute-safe stop, all story copies and audio QA references passed.');
