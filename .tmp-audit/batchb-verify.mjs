import { chromium } from 'playwright-core';
const brave = 'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const base = 'http://localhost:5173';
function smallTargetsReport(targets) {
  return targets.slice(0,12).map(t => `${t.tag}:${t.text}:${t.w}x${t.h}`).join(' | ');
}
(async () => {
  const browser = await chromium.launch({ executablePath: brave, headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const results = {};

  for (const [w,h] of [[1440,900],[768,1024],[390,844],[320,720]]) {
    await page.setViewportSize({width:w,height:h});
    await page.goto(base+'/', {waitUntil:'domcontentloaded', timeout:30000});
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => {
      const els = [...document.querySelectorAll('a,button,input,select,textarea,[role="button"]')];
      const small = els.filter(el => {
        const r = el.getBoundingClientRect(); const s=getComputedStyle(el);
        if (s.display==='none'||s.visibility==='hidden'||r.width===0||r.height===0) return false;
        return (r.width < 44 || r.height < 44);
      }).map(el => ({tag:el.tagName,text:(el.innerText||el.getAttribute('aria-label')||'').trim().slice(0,30),w:Math.round(el.getBoundingClientRect().width),h:Math.round(el.getBoundingClientRect().height)}));
      return {count: small.length, small};
    });
    results[`home-${w}`]=r;
  }

  // keyboard focus check
  await page.setViewportSize({width:1280,height:800});
  await page.goto(base+'/', {waitUntil:'domcontentloaded', timeout:30000});
  await page.waitForTimeout(800);
  await page.keyboard.press('Tab'); // skip link
  await page.keyboard.press('Tab'); // logo
  await page.keyboard.press('Tab'); // nav item
  const focus1 = await page.evaluate(() => { const el=document.activeElement; const s=el?getComputedStyle(el):null; return {tag:el?.tagName,text:(el?.innerText||'').slice(0,30),outline:s?.outlineStyle,ring:getComputedStyle(el).boxShadow}; });
  // overlay header focus
  results.focusDesktop = focus1;

  // catalog
  await page.goto(base+'/katalog?page=1',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(1000);
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  results.focusCatalog = await page.evaluate(() => { const el=document.activeElement; return {tag:el?.tagName,text:(el?.innerText||el?.getAttribute('aria-label')||'').slice(0,30),outline:getComputedStyle(el).outlineStyle,boxShadow:getComputedStyle(el).boxShadow}; });

  // contact form validation
  await page.goto(base+'/kontakt',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(500);
  results.contactErrors = await page.evaluate(() => {
    const alert = document.querySelector('[role="alert"]');
    const requiredNote = document.body.innerText.includes('Polja označena sa');
    return {alert: !!alert, alertText: alert?.textContent?.slice(0,80)||null, requiredNote};
  });

  // checkout validation
  await page.goto(base+'/porudzbina',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(500);
  results.checkoutErrors = await page.evaluate(() => {
    const alerts = [...document.querySelectorAll('[role="alert"]')].map(e=>e.textContent?.slice(0,60));
    const requiredNote = document.body.innerText.includes('Polja označena sa');
    return {alerts, requiredNote};
  });

  // mobile menu keyboard
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(800);
  await page.click('button[aria-controls="mobile-menu"]');
  await page.waitForTimeout(300);
  await page.keyboard.press('Tab');
  results.mobileMenuFocus = await page.evaluate(() => { const el=document.activeElement; return {tag:el?.tagName,text:(el?.innerText||el?.getAttribute('aria-label')||'').slice(0,30),boxShadow:getComputedStyle(el).boxShadow}; });

  for (const [k,v] of Object.entries(results)) {
    if (v.small) { console.log(k, 'smallCount=', v.count, 'sample=', smallTargetsReport(v.small)); }
    else console.log(k, JSON.stringify(v));
  }
  await browser.close();
})().catch(e=>{ console.error(e); process.exit(1); });
