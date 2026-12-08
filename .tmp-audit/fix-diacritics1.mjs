import fs from 'fs';
function rep(p, pairs){
  let s=fs.readFileSync(p,'utf8'); let n=0;
  for(const [a,b] of pairs){ if(s.includes(a)){ s=s.split(a).join(b); n++; } }
  fs.writeFileSync(p,s); console.log(p, n);
}
rep('client/src/components/layout/Header.tsx', [['Rasadnik &amp; pejzaz','Rasadnik &amp; pejzaž']]);
rep('client/src/components/layout/Footer.tsx', [
  ['Rasadnik &amp; pejzazna arhitektura','Rasadnik &amp; pejzažna arhitektura'],
  ['c {new Date().getFullYear()} Zeleni Horizont. Sva prava zadrzana.','© {new Date().getFullYear()} Zeleni Horizont. Sva prava zadržana.'],
  ['Uslovi koriscenja','Uslovi korišćenja'],
  ['Rasadnik &amp; pejzazna arhitektura','Rasadnik &amp; pejzažna arhitektura'],
]);
rep('client/src/components/layout/SiteLayout.tsx', []);
