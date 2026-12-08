import fs from 'fs';
let p='client/src/pages/ContactPage.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace('Polja oznacena kao obavezna su potrebna za obradu upita.', 'Polja označena sa <span className="text-danger">*</span> su obavezna za obradu upita.');
fs.writeFileSync(p,s);
console.log(s.includes('su obavezna za obradu upita')?'ok':'no');
