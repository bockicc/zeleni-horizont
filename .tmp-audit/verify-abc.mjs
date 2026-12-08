import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
const pages=['/','/katalog','/usluge','/o-nama','/kontakt','/porudzbina'];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  const results=[];
  for(const pth of pages){
    for(const [w,h] of viewports){
      await page.setViewportSize({width:w,height:h});
      await page.goto(base+pth,{waitUntil:'domcontentloaded',timeout:30000});
      await page.waitForTimeout(900);
      const ov=await page.evaluate(()=>Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth);
      if(ov>0) results.push({pth,w,h,ov});
    }
  }
  console.log('overflowIssues', JSON.stringify(results));

  // sticky check on catalog desktop
  await page.setViewportSize({width:1440,height:900});
  await page.goto(base+'/katalog',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1200);
  await page.evaluate(()=>window.scrollTo(0, 700));
  await page.waitForTimeout(300);
  const sticky=await page.evaluate(()=>{
    const aside=document.querySelector('#catalog-filters');
    if(!aside) return null;
    const r=aside.getBoundingClientRect();
    return {top:r.top, pos:getComputedStyle(aside).position};
  });
  console.log('catalogSticky', JSON.stringify(sticky));

  // checkout sticky
  await page.goto(base+'/porudzbina',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1200);
  await page.evaluate(()=>window.scrollTo(0, 600));
  await page.waitForTimeout(300);
  const sticky2=await page.evaluate(()=>{
    const aside=document.querySelector('aside');
    if(!aside) return null;
    const r=aside.getBoundingClientRect();
    return {top:r.top, pos:getComputedStyle(aside).position};
  });
  console.log('checkoutSticky', JSON.stringify(sticky2));

  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
