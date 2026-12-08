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
    await page.waitForTimeout(900);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const cta=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Spremni da zasadite nešto lepo?'));
      const btns=cta? [...cta.querySelectorAll('a')].map(a=>({t:a.textContent?.trim(), bg:getComputedStyle(a).backgroundColor, color:getComputedStyle(a).color, bw:getComputedStyle(a).borderWidth})): [];
      return {ov, btns};
    });
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1200);
  await page.evaluate(()=>{const cta=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Spremni da zasadite nešto lepo?')); cta?.scrollIntoView({block:'center'});});
  await page.waitForTimeout(500);
  await page.screenshot({path:'.tmp-audit/cta-punch-1920.png',fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
