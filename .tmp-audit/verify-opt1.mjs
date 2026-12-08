import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.route('**/api/plants/featured?*', route => route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({data:[]})}));
  await page.route('**/api/plants?*', route => route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({data:[],meta:{page:1,total:0,totalPages:1}})}));
  for(const [w,h] of viewports){
    await page.setViewportSize({width:w,height:h});
    await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(1500);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const section=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Sadnice spremne za sadnju'));
      const hasBrzi=section?.textContent?.includes('Brzi putevi do kataloga');
      const hasCats=section?.textContent?.includes('Istražite naše kategorije');
      const links=[...(section?.querySelectorAll('a')||[])].map(a=>({t:a.textContent?.trim().replace(/\s+/g,' '), h:a.getAttribute('href')}));
      return {ov, hasBrzi, hasCats, links};
    });
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{const s=[...document.querySelectorAll('section')].find(x=>x.textContent?.includes('Sadnice spremne za sadnju')); s?.scrollIntoView({block:'center'});});
  await page.waitForTimeout(500);
  await page.screenshot({path:'.tmp-audit/izdvojeno-option1-1920.png',fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
