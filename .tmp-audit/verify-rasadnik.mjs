import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  for(const [w,h] of viewports){
    await page.setViewportSize({width:w,height:h});
    await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(1200);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const sec=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Rasadnik u praksi'));
      const img=sec?.querySelector('img');
      return {ov, src:img?.getAttribute('src'), filter:getComputedStyle(img||document.body).filter};
    });
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1200);
  await page.evaluate(()=>{const sec=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Rasadnik u praksi')); sec?.scrollIntoView({block:'center'});});
  await page.waitForTimeout(400);
  await page.screenshot({path:'.tmp-audit/rasadnik-u-praksi-1920.png',fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
