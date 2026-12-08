import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();

  // Normal pass - check overflow, POTVRDITI, sections exist
  for(const [w,h] of viewports){
    await page.setViewportSize({width:w,height:h});
    await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(1200);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const text=document.body.innerText;
      const hasPotvrdi = text.includes('POTVRDITI') || text.includes('[PLACEHOLDER');
      const hasKako = text.includes('Kako sarađujemo');
      const hasUsluge = text.includes('Više od rasadnika');
      return {ov, hasPotvrdi, hasKako, hasUsluge};
    });
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }

  // Empty featured fallback check
  await page.route('**/api/plants/featured?*', route => route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({data:[]})}));
  await page.route('**/api/plants?*', route => route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({data:[],meta:{page:1,total:0,totalPages:1}})}));
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1500);
  const fb=await page.evaluate(()=>{
    const section=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Sadnice spremne za sadnju'));
    const hasCats = section?.textContent?.includes('Istražite naše kategorije');
    const catLinks = [...(section?.querySelectorAll('a[href*="/katalog?group="]')||[])].length;
    const hasCTA = [...(section?.querySelectorAll('a')||[])].some(a=>a.textContent?.includes('Pogledaj katalog'));
    const hasEmptyGrid = !!section?.querySelector('.grid:empty');
    return {hasCats, catLinks, hasCTA, hasEmptyGrid};
  });
  console.log('fallback', JSON.stringify(fb));

  await page.screenshot({path:'.tmp-audit/home-1920-final.png',fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
