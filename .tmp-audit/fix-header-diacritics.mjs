import fs from 'fs';
let p='client/src/components/layout/Header.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace('Rasadnik &amp; pejzaz</span>', 'Rasadnik &amp; pejzaž</span>');
s=s.replace('Zakazi konsultacije', 'Zakaži konsultacije');
fs.writeFileSync(p,s);
console.log('ok');
