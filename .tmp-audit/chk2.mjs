import fs from 'fs';
let s=fs.readFileSync('client/src/pages/PlantDetailPage.tsx','utf8');
let i=s.indexOf('Nazad na katalog');
console.log(s.slice(i-60,i+80));
