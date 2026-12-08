import fs from 'fs';
const p='client/src/pages/CatalogPage.tsx';
let s=fs.readFileSync(p,'utf8');
const old='disabled:cursor-not-allowed disabled:opacity-40">Sledeca</button>';
const neu='focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40">Sledeća</button>';
if(!s.includes(old)){console.log('no')} else {fs.writeFileSync(p,s.replace(old,neu)); console.log('ok')}
