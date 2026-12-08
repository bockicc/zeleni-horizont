import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  const overflows=[];
  for(const [w,h] of viewports){
    await page.setViewportSize({width:w,height:h});
    await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(800);
    const r=await page.evaluate(()=>{
      const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
      const hero=document.querySelector('main section');
      const heroRect=hero?.getBoundingClientRect();
      const panel=[...document.querySelectorAll('p')].find(p=>p.textContent?.includes('Zašto Zeleni Horizont'));
      const panelRect=panel?.closest('div.rounded-\\[2rem_0\\.75rem_2rem_0\\.75rem\\]')?.getBoundingClientRect() || panel?.parentElement?.parentElement?.getBoundingClientRect();
      const nav=document.querySelector('header nav');
      const navStyle=nav?getComputedStyle(nav):null;
      return {
        ov,
        heroH:heroRect?Math.round(heroRect.height):0,
        panelBottom: panelRect?Math.round(panelRect.bottom):null,
        heroBottom: heroRect?Math.round(heroRect.bottom):null,
        navBg: navStyle?.backgroundColor || null,
        navBackdrop: navStyle?.backdropFilter || null,
      };
    });
    if(r.ov>0) overflows.push({viewport:`${w}x${h}`,overflow:r.ov});
    console.log(JSON.stringify({viewport:`${w}x${h}`,...r}));
  }
  await browser.close();
})().catch(e=>{console.error(e); process.exit(1);});
