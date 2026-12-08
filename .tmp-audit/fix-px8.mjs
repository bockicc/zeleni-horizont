import fs from 'fs';
import path from 'path';
function walk(d){let r=[]; for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name); if(f.isDirectory())r.push(...walk(p)); else if(p.endsWith('.tsx'))r.push(p);} return r;}
const root='client/src';
let changed=0;
for(const f of walk(root)){
  let s=fs.readFileSync(f,'utf8');
  const before=s;
  s=s.replace(/max-w-\[1440px\] px-4 sm:px-6(?! lg:px-8)/g,'max-w-[1440px] px-4 sm:px-6 lg:px-8');
  if(s!==before){fs.writeFileSync(f,s); console.log('updated',f); changed++;}
}
console.log('files',changed);
