import fs from 'fs'; import path from 'path';
function walk(d){let r=[]; for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name); if(f.isDirectory())r.push(...walk(p)); else if(p.endsWith('.tsx'))r.push(p);} return r;}
for(const f of walk('client/src')){
  const lines=fs.readFileSync(f,'utf8').split(/\r?\n/);
  lines.forEach((l,i)=>{ if(l.includes('max-w-[1440px]') && l.includes('px-4') && l.includes('sm:px-6') && !l.includes('lg:px-8')) console.log(`${f}:${i+1}: ${l.trim().slice(0,160)}`); });
}
