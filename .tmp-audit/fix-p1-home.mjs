import fs from 'fs';
const p='client/src/pages/HomePage.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace('hover:-translate-y-1 hover:shadow-lift','hover:-translate-y-0.5 hover:shadow-lift');
s=s.replace('group-hover:scale-[1.03]','group-hover:scale-[1.015]');
fs.writeFileSync(p,s); console.log('ok');
