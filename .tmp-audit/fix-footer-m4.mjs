import fs from 'fs';
let p='client/src/components/layout/Footer.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace(
  'Kontakt informacije uskoro. Za sva pitanja, pisite nam ili nas pozovite putem kontakt stranice.',
  'Kontakt podaci se trenutno potvrđuju. Za sva pitanja, pošaljite nam upit i odgovorićemo vam u najkraćem roku.'
);
fs.writeFileSync(p,s);
console.log(s.includes('trenutno potvrđuju')?'ok':'no');
