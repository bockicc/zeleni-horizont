import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const pages=['/','/katalog?page=1','/usluge','/o-nama','/kontakt','/porudzbina','/politika-privatnosti','/uslovi-koriscenja'];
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
      await page.waitForTimeout(600);
      const ov=await page.evaluate(()=>Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth);
      if(ov>0) overflows.push({page:pth,viewport:`${w}x${h}`,overflow:ov});
    }
  }
  // sanity check why-us section exists
  await page.setViewportSize({width:1280,height:800});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  const whyUs = await page.evaluate(()=> {
    const h = [...document.querySelectorAll('h2')].find(x=>x.textContent?.includes('Pouzdan partner'));
    const nums = [...document.querySelectorAll('p')].filter(p=>/^0[1-4]$/.test(p.textContent?.trim()||'')).length;
    return {found:!!h, nums};
  });
  console.log(JSON.stringify({overflows,whyUs}));
  await browser.close();
})().catch(e=>{console.error(e); process.exit(1);});
