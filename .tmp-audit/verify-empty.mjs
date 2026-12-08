import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.route('**/api/plants/featured?*', route => route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({data:[]})}));
  await page.route('**/api/plants?*', route => route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({data:[],meta:{page:1,total:0,totalPages:1}})}));
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1500);
  const r=await page.evaluate(()=>{
    const section=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Sadnice spremne za sadnju'));
    const hasEmptyGrid = !!section?.querySelector('.grid:empty');
    const hasCTA = section?.textContent?.includes('Pogledaj katalog');
    const hasFallbackMsg = section?.textContent?.includes('Trenutno pripremamo novu selekciju');
    return {hasEmptyGrid, hasCTA, hasFallbackMsg, text: section?.innerText.slice(0,200)};
  });
  console.log(JSON.stringify(r));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
