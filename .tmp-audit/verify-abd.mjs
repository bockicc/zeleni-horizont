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
    await page.waitForTimeout(1400);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const text=document.body.innerText;
      return {
        ov,
        hasB: text.includes('Pronađite po uslovima'),
        hasA: text.includes('Iz naših projekata'),
        hasD: text.includes('Rasadnik u praksi'),
        hasKako: text.includes('Kako sarađujemo'),
        hasFAQ: text.includes('Često postavljana pitanja'),
      };
    });
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }
  // check B links
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1500);
  const hrefs = await page.evaluate(()=>Array.from(document.querySelectorAll('a[href*="light="], a[href*="inStock=true"], a[href="/usluge"], a[href="/o-nama"]')).slice(0,20).map(a=>a.getAttribute('href')));
  console.log('hrefs', JSON.stringify(hrefs));
  await page.screenshot({path:'.tmp-audit/home-abd-1920.png',fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
