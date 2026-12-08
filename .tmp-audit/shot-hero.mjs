import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  await page.goto('http://localhost:5173/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1200);
  await page.screenshot({path:'.tmp-audit/hero-1920-current.png',fullPage:false});
  await browser.close();
  console.log('ok');
})().catch(e=>{console.error(e);process.exit(1)});
