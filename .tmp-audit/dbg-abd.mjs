import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  await page.goto('http://localhost:5173/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1500);
  const r=await page.evaluate(()=>{
    const t=document.body.innerText;
    return {B:t.includes('po uslovima'), A:t.includes('projekata'), D:t.includes('Rasadnik u praksi'), Kako:t.includes('Kako sara'), FAQ:t.includes('Često postavljana')};
  });
  console.log(JSON.stringify(r));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
