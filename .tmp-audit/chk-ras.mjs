import fs from 'fs';
const s=fs.readFileSync('client/src/pages/HomePage.tsx','utf8');
const i=s.indexOf('Rasadnik u praksi');
console.log(s.slice(i-400,i+900));
