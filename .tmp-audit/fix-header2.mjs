import fs from 'fs';
const p='client/src/components/layout/Header.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace('Zakazi konsultacije','Zakaži konsultacije');
s=s.replace('hidden text-[11px] tracking-[0.04em] transition-colors duration-300 lg:block ${overlay ? \'border-b border-transparent bg-transparent text-white/75\'','hidden text-[11px] tracking-[0.04em] transition-colors duration-300 lg:block ${overlay ? \'border-b border-white/10 bg-[#141f18]/30 text-white/85\'');
fs.writeFileSync(p,s);
console.log(s.includes('Zakaži konsultacije'));
