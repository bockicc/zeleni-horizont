import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();

  // desktop
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  const before = await page.evaluate(()=>({ov:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth, t:getComputedStyle(document.querySelector('main section img')).transform}));
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(300);
  const after = await page.evaluate(()=>({t:getComputedStyle(document.querySelector('main section img')).transform}));
  await page.evaluate(()=>document.querySelector('.grow-line')?.scrollIntoView({block:'center'}));
  await page.waitForTimeout(500);
  const grow = await page.evaluate(()=>{const el=document.querySelector('.grow-line'); return {exists:!!el, reveal:el?.dataset.reveal, transform:getComputedStyle(el||document.body).transform};});
  console.log('desktop', JSON.stringify({before,after,grow}));

  // mobile
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(300);
  const mobile = await page.evaluate(()=>({ov:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth, t:getComputedStyle(document.querySelector('main section img')).transform}));
  console.log('mobile', JSON.stringify(mobile));

  // overflow sweep
  for(const [w,h] of [[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]]){
    await page.setViewportSize({width:w,height:h});
    await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(600);
    const ov=await page.evaluate(()=>Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth);
    if(ov>0) console.log('OV',w,h,ov);
  }
  console.log('overflow-ok');

  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
