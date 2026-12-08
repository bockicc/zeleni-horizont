import { chromium } from 'playwright-core';
const brave='C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base='http://localhost:5173';
const viewports=[[320,720],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
const pages=['/','/katalog','/usluge','/o-nama','/kontakt','/porudzbina'];
(async()=>{
  const browser=await chromium.launch({executablePath:brave,headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  const issues=[];
  for(const pth of pages){
    for(const [w,h] of viewports){
      await page.setViewportSize({width:w,height:h});
      await page.goto(base+pth,{waitUntil:'domcontentloaded',timeout:30000});
      await page.waitForTimeout(900);
      const r=await page.evaluate(()=>{
        const docW=document.documentElement.scrollWidth;
        const vp=window.innerWidth;
        const ov=docW-vp;
        // find overflowing elements
        const offenders=[];
        document.querySelectorAll('body *').forEach(el=>{
          const rect=el.getBoundingClientRect();
          if(rect.right > vp + 1 || rect.left < -1){
            const s=getComputedStyle(el);
            offenders.push({tag:el.tagName.toLowerCase(), cls:(el.className?.toString()||'').slice(0,80), right:Math.round(rect.right), left:Math.round(rect.left), w:Math.round(rect.width)});
          }
        });
        return {ov, offenders:offenders.slice(0,5)};
      });
      if(r.ov>0 || r.offenders.length) issues.push({page:pth,viewport:`${w}x${h}`,...r});
    }
  }
  console.log(JSON.stringify(issues,null,2));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
