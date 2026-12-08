import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const pages=['/','/katalog?page=1','/kontakt','/porudzbina','/katalog/mini-ruza-bela-mini-white-mini','/ne-postoji'];
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900]];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  const overflows=[];
  for(const pth of pages){
    for(const [w,h] of viewports){
      await page.setViewportSize({width:w,height:h});
      await page.goto(base+pth,{waitUntil:'domcontentloaded',timeout:30000});
      await page.waitForTimeout(700);
      const ov=await page.evaluate(()=>{const de=document.documentElement;const b=document.body;return Math.max(de.scrollWidth,b.scrollWidth)-window.innerWidth;});
      if(ov>0) overflows.push({page:pth,viewport:`${w}x${h}`,overflow:ov});
    }
  }
  // M2 checks
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/katalog?page=1',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  const m2 = await page.evaluate(()=>{
    const btn=[...document.querySelectorAll('button')].find(b=>b.textContent?.includes('Filteri'));
    const helper=document.body.innerText.includes('Unesite iznos u dinarima (RSD).');
    return {filterBtn:!!btn, helper};
  });
  await page.click('button[aria-controls="catalog-filters"]');
  await page.waitForTimeout(400);
  const m2open = await page.evaluate(()=>{
    const aside=document.getElementById('catalog-filters');
    const num=document.querySelector('input[inputmode="numeric"]');
    return {asideVisible:!!aside && getComputedStyle(aside).display!=='none', numeric:!!num};
  });

  // M4 contact fallback
  await page.goto(base+'/kontakt',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  const m4 = await page.evaluate(()=>{
    const text=document.body.innerText;
    return {hasFakePhone:text.includes('+381 64 123 4567'), hasFakeEmail:text.includes('kontakt@zelenihorizont.rs'), hasConfirm:text.includes('potvrđuju')};
  });

  console.log(JSON.stringify({overflows,m2,m2open,m4}));
  await browser.close();
})().catch(e=>{console.error(e); process.exit(1);});
