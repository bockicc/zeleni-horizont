import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const pages=['/','/katalog','/usluge','/o-nama','/kontakt','/porudzbina','/hvala?order=ZH-TEST','/politika-privatnosti','/uslovi-koriscenja','/ne-postoji','/katalog/mini-ruza-bela-mini-white-mini'];
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  const overflows=[];
  const heroIssues=[];
  const d1920=[];
  for(const pth of pages){
    for(const [w,h] of viewports){
      await page.setViewportSize({width:w,height:h});
      await page.goto(base+pth,{waitUntil:'domcontentloaded',timeout:30000});
      await page.waitForTimeout(700);
      const r=await page.evaluate(()=>{
        const ov=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-window.innerWidth;
        const hero=document.querySelector('main section');
        const img=hero?.querySelector('img');
        const hasHeroImg=!!img && (img.getAttribute('src')||'').length>0;
        const rect=hero?.getBoundingClientRect();
        const isFullBleed=!!rect && Math.abs(rect.width-window.innerWidth)<2;
        return {ov,hasHeroImg,isFullBleed,heroH:rect?Math.round(rect.height):0,heroW:rect?Math.round(rect.width):0};
      });
      if(r.ov>0) overflows.push({page:pth,viewport:`${w}x${h}`,overflow:r.ov});
      if((w===1440) && (!r.hasHeroImg || !r.isFullBleed)) heroIssues.push({page:pth,hasHeroImg:r.hasHeroImg,isFullBleed:r.isFullBleed});
      if(w===1920 && h===1080) d1920.push({page:pth,heroH:r.heroH,heroW:r.heroW,hasHeroImg:r.hasHeroImg,fullBleed:r.isFullBleed});
    }
  }
  console.log(JSON.stringify({overflows,heroIssues,d1920}));
  await browser.close();
})().catch(e=>{console.error(e); process.exit(1);});
