import fs from 'fs';
let s=fs.readFileSync('client/src/pages/TermsPage.tsx','utf8');
const r=[
  ['Osnovna pravila za koriscenje sajta, porudzbine, cene, dostavu i reklamacije.','Osnovna pravila za korišćenje sajta, porudžbine, cene, dostavu i reklamacije.'],
  ['Poslednje azuriranje: bice objavljeno pre zvanicnog lansiranja.','Poslednje ažuriranje: biće objavljeno pre zvaničnog lansiranja.'],
  ['Azuriranje','Ažuriranje'],
  ['Informacije na ovoj stranici su informativne i bice dopunjene pre zvanicnog lansiranja.','Informacije na ovoj stranici su informativne i biće dopunjene pre zvaničnog lansiranja.'],
  ['Porudzbine i dostupnost','Porudžbine i dostupnost'],
  ['Porudzbina se smatra prihvacenom nakon potvrde od strane Zeleni Horizont tima. Dostupnost sadnica zavisi od stanja zaliha i sezone.','Porudžbina se smatra prihvaćenom nakon potvrde od strane Zeleni Horizont tima. Dostupnost sadnica zavisi od stanja zaliha i sezone.'],
  ['Cene su izrazene u RSD. Cena dostave se potvrduje pre slanja zbog gabarita i tezine sadnica.','Cene su izražene u RSD. Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica.'],
  ['Za informacije o reklamacijama i povracaju, kontaktirajte nas pre ili nakon porudzbine putem kontakt stranice.','Za informacije o reklamacijama i povraćaju, kontaktirajte nas pre ili nakon porudžbine putem kontakt stranice.'],
  ['Sazetak','Sažetak'],
  ['Porudzbina se potvrduje nakon provere dostupnosti.','Porudžbina se potvrđuje nakon provere dostupnosti.'],
  ['Cena dostave se potvrduje pre slanja.','Cena dostave se potvrđuje pre slanja.'],
];
let n=0; for(const [a,b] of r){ if(s.includes(a)){s=s.split(a).join(b); n++;} }
fs.writeFileSync('client/src/pages/TermsPage.tsx',s); console.log(n);
