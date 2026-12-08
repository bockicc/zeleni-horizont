import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('http://localhost:5173/', {waitUntil:'domcontentloaded', timeout:30000});
await page.waitForTimeout(1000);
const r = await page.evaluate(() => {
  const els=[...document.querySelectorAll('a,button,input,select,textarea,[role="button"]')];
  return els.filter(el=>{const r=el.getBoundingClientRect(); const s=getComputedStyle(el); if(s.display==='none'||s.visibility==='hidden'||r.width===0||r.height===0) return false; return (r.width<44||r.height<44);}).map(el=>({tag:el.tagName,text:(el.innerText||el.getAttribute('aria-label')||'').trim().slice(0,30),w:Math.round(el.getBoundingClientRect().width),h:Math.round(el.getBoundingClientRect().height)}));
});
console.log(JSON.stringify(r));
await browser.close();
