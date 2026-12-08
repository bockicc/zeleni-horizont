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
    await page.waitForTimeout(1000);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const img=document.querySelector('main section img');
      return {ov, src:img?.getAttribute('src'), complete:img?.complete, natW:img?.naturalWidth, natH:img?.naturalHeight, filter:getComputedStyle(img).filter};
    });
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }
  await browser.close();
})().catch(e=>{console.error(e); process.exit(1);});
