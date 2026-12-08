import fs from 'fs';
const s=fs.readFileSync('client/src/pages/HomePage.tsx','utf8');
const needle='<p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Usluge</p>';
const i=s.indexOf(needle);
console.log(i);
console.log(s.slice(i-120,i+40));
