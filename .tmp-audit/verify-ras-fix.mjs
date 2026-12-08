import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  await page.goto('http://localhost:5173/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1500);
  const r=await page.evaluate(()=>{
    const sec=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Rasadnik u praksi'));
    const p=[...sec.querySelectorAll('p')].find(x=>x.textContent?.includes('Bilo da birate sadnice'));
    const h2=sec.querySelector('h2');
    return {ov:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth, pColor:getComputedStyle(p).color, h2Color:getComputedStyle(h2).color};
  });
  console.log(JSON.stringify(r));
  await page.evaluate(()=>{const sec=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Rasadnik u praksi')); sec?.scrollIntoView({block:'center'});});
  await page.waitForTimeout(400);
  await page.screenshot({path:'.tmp-audit/rasadnik-contrast-fixed-1920.png',fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
