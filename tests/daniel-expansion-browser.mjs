// Run with local server at STORY_TEST_URL (default http://127.0.0.1:8123).
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {danielExpansion} from '../scripts/completion/daniel-chapters.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const base=process.env.STORY_TEST_URL||'http://127.0.0.1:8123';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try{
 for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
  const context=await browser.newContext({viewport,hasTouch:viewport.width<500,isMobile:viewport.width<500,serviceWorkers:'block'});
  try{
   for(const ch of danielExpansion){
    const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base+'/Daniel/index.html?chapter='+ch.id,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(id=>window.__comic?.currentAct?.()?.id===id,ch.id);
    assert.equal(await page.locator('#chapterSelect option').count(),10);
    const skip=page.locator('.comic-loader-skip');if(await skip.isVisible())await skip.click();
    await page.locator('#startBtn').click({timeout:15000});
    for(let i=0;i<ch.pages.length;i++){
     await page.waitForFunction(()=>document.querySelector('#graphicContainer #svgLayer svg')&&document.querySelector('#graphicContainer #midLayer svg')&&document.querySelector('#graphicContainer #fgLayer svg'));
     if(i<ch.pages.length-1){await page.locator('#nextLineBtn.show').click({timeout:12000});}
    }
    await page.locator('#nextBtn.show').click({timeout:12000});
    await page.locator('.story-challenge').waitFor({state:'visible'});
    assert.ok(await page.locator('.sc-board button').count()>0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.locator('.sc-skip').click();await page.locator('.story-challenge').waitFor({state:'hidden'});
    assert.notEqual(await page.evaluate(n=>localStorage.getItem('bible-game:Daniel:'+n),ch.number),'complete');
    assert.deepEqual(errors,[]);console.log('Passed '+viewport.width+'px: '+ch.name);await page.close();
   }
  }finally{await context.close();}
 }
}finally{await browser.close();}
