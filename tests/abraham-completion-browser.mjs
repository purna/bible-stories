import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const page=await context.newPage();const failures=[];
 page.on('pageerror',e=>failures.push(e.message));
 page.on('response',r=>{if(r.url().includes('/page_0')&&!r.ok())failures.push(r.status()+' '+r.url());});
 await page.addInitScript(()=>{
  // Deterministic on-device TTS contract check; does not assume host voices.
  window.__readAloud=[];
  const voice={localService:true,lang:'en-GB'};
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[voice],speak:utterance=>window.__readAloud.push(utterance.text),cancel:()=>window.__readAloud.push('CANCEL')}});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}}});
 });
 const base=process.env.STORY_TEST_URL||'http://127.0.0.1:8123';
 await page.goto(base+'/Abraham/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.StoryPlayer?.chapters.length===10);
 await page.locator('#startBtn').tap();
 for(let i=0;i<4;i++){
  const expected=['Haran at sunrise','God calls Abram','The journey to Canaan','Abram builds an altar'][i];
  await page.waitForFunction(label=>document.querySelector('#svgLayer svg')?.getAttribute('aria-label')===label+' — background',expected);
  assert.equal(await page.locator('#svgLayer svg,#midLayer svg,#fgLayer svg').count(),3);
  await page.waitForFunction(()=>document.querySelector('.content-overlay .caption,.content-overlay .bubble'));
  const said=await page.evaluate(()=>window.__readAloud.filter(t=>t!=='CANCEL'));
  assert.equal(said.length,i+1);
  const visible=await page.locator('.content-overlay .caption,.content-overlay .bubble').first().textContent();
  assert.equal(visible.trim().replace(/\s+/g,' '),said[i]);
  if(i===0)await page.screenshot({path:'/tmp/abraham-completion-mobile.png'});
  if(i<3){await page.locator('#nextLineBtn.show').tap();}
 }
 await page.locator('#nextBtn.show').tap();
 await page.locator('#abrahamGame:not([hidden]) .chapter-game').waitFor();
 for(const cell of [15,16,11,6,7,8,3,4])await page.locator('[data-cell="'+cell+'"]').tap();
 await page.getByText('Well done!',{exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>localStorage.getItem('bible-game:Abraham:1')),'complete');
 assert.deepEqual(failures,[]);
 await page.goto(base+'/Abraham/__docs/qa.html');
 assert.equal(await page.locator('article').count(),40);
 await page.locator('article textarea').first().fill('QA test note');
 await page.reload();
 assert.equal(await page.locator('article textarea').first().inputValue(),'QA test note');
 await context.close();
 console.log('Passed four mobile pilot panels, local voice interface, chapter game, progress and persistent QA notes.');
}finally{await browser.close();}
