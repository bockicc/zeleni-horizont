import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  await page.goto('http://localhost:5173/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(2000);
  const r=await page.evaluate(()=>{
    const text=document.body.innerText;
    return {hasKako:text.includes('Kako sarađujemo'), hasKako2:text.includes('Kako saradjujemo'), hasTri:text.includes('Tri koraka do uređenog zelenog prostora'), idx:text.indexOf('Više od rasadnika'), snippet:text.slice(text.indexOf('Više od rasadnika'), text.indexOf('Više od rasadnika')+500)};
  });
  console.log(JSON.stringify(r));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
