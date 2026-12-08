import fs from 'fs';
import path from 'path';
function walk(d){let r=[]; for(const f of fs.readdirSync(d)){const p=path.join(d,f); const s=fs.statSync(p); if(s.isDirectory())r.push(...walk(p)); else if(/\.(tsx|ts|css)$/.test(f))r.push(p);} return r}
const root='client/src';
let n=0;
for(const f of walk(root)){
  let s=fs.readFileSync(f,'utf8');
  if(s.includes('max-w-[1320px]')){
    fs.writeFileSync(f,s.split('max-w-[1320px]').join('max-w-[1440px]'));
    n++;
  }
}
console.log(n);
