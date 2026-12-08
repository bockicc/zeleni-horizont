import fs from 'fs';
const s=fs.readFileSync('client/src/pages/HomePage.tsx','utf8');
const idx=s.indexOf('<section className="border-y border-border/70 bg-bg-secondary/30 py-20 sm:py-28">');
console.log(idx);
console.log(s.slice(idx-80,idx+120));
