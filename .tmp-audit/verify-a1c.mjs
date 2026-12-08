import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();

  // Mock featured empty to test A1 fallback
  await page.route('**/api/plants/featured?*', route => route.fulfill({
    status:200, contentType:'application/json',
    body: JSON.stringify({ data: [] })
  }));

  for(const [w,h] of viewports){
    await page.setViewportSize({width:w,height:h});
    await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(1500);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const section=[...document.querySelectorAll('section')].find(s=>s.textContent?.includes('Sadnice spremne za sadnju'));
      const grid=section?.querySelector('.grid');
      const cards=section?.querySelectorAll('article, a.group.relative');
      const fallback=section?.textContent?.includes('Pogledaj katalog');
      const hasEmptyGrid = grid && grid.children.length===0;
      return {ov, hasSection:!!section, gridChildren:grid?.children.length??null, cardCount:cards?.length??0, hasFallbackCTA:fallback, hasEmptyGrid};
    });
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }

  // Scrolled nav contrast at 1920
  await page.setViewportSize({width:1920,height:1080});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1000);
  await page.evaluate(()=>window.scrollTo(0, 600));
  await page.waitForTimeout(500);
  const nav = await page.evaluate(()=>{
    const link=document.querySelector('header nav a');
    const s=link?getComputedStyle(link):null;
    const header=document.querySelector('header > div:last-child') || document.querySelector('header div');
    return {color:s?.color, fontWeight:s?.fontWeight, bg:getComputedStyle(document.querySelector('header>div:nth-child(2), header>div:last-of-type')||document.body).backgroundColor};
  });
  console.log('nav', JSON.stringify(nav));

  await page.screenshot({path:'.tmp-audit/featured-fallback-1920.png',fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e); process.exit(1)});
