import fs from 'fs'; import path from 'path';
function walk(d){let r=[]; for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name); if(f.isDirectory())r.push(...walk(p)); else if(p.endsWith('.tsx'))r.push(p);} return r;}
let changed=0;
for(const f of walk('client/src')){
  let lines=fs.readFileSync(f,'utf8').split(/\r?\n/);
  let mod=false;
  lines=lines.map(l=>{
    if(l.includes('max-w-[1440px]') && l.includes('px-4') && l.includes('sm:px-6') && !l.includes('lg:px-8')){
      mod=true;
      return l.replace('sm:px-6','sm:px-6 lg:px-8');
    }
    return l;
  });
  if(mod){fs.writeFileSync(f,lines.join('\n')); console.log('updated',f); changed++;}
}
console.log('files',changed);
