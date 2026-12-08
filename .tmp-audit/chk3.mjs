import fs from 'fs';
let s=fs.readFileSync('client/src/pages/PlantDetailPage.tsx','utf8');
let idx=s.indexOf('Nazad na katalog', s.indexOf('Nazad na katalog')+1);
console.log(s.slice(idx-100,idx+60));
console.log('---');
console.log(JSON.stringify(s.slice(idx-30,idx)));
