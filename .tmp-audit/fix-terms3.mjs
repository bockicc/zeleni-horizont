import fs from 'fs';
function rep(p,pairs){let s=fs.readFileSync(p,'utf8'),n=0;for(const [a,b] of pairs){if(s.includes(a)){s=s.split(a).join(b);n++}}fs.writeFileSync(p,s);console.log(p,n)}
rep('client/src/pages/TermsPage.tsx',[
['Uslovi koriscenja','Uslovi korišćenja'],
['koriscenje sajta, porudzbine, cene, dostavu i reklamacije.','korišćenje sajta, porudžbine, cene, dostavu i reklamacije.'],
['Azuriranje','Ažuriranje'],
['Poslednje azuriranje: bice objavljeno pre zvanicnog lansiranja.','Poslednje ažuriranje: biće objavljeno pre zvaničnog lansiranja.'],
['Informacije na ovoj stranici su informativne i bice dopunjene pre zvanicnog lansiranja.','Informacije na ovoj stranici su informativne i biće dopunjene pre zvaničnog lansiranja.'],
['Porudzbine i dostupnost','Porudžbine i dostupnost'],
['Porudzbina se smatra prihvacenom nakon potvrde od strane Zeleni Horizont tima. Dostupnost sadnica zavisi od stanja zaliha i sezone.','Porudžbina se smatra prihvaćenom nakon potvrde od strane Zeleni Horizont tima. Dostupnost sadnica zavisi od stanja zaliha i sezone.'],
['Cene i dostava','Cene i dostava'],
['Cene su izrazene u RSD. Cena dostave se potvrduje pre slanja zbog gabarita i tezine sadnica.','Cene su izražene u RSD. Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica.'],
['povracaju, kontaktirajte nas pre ili nakon porudzbine putem kontakt stranice.','povraćaju, kontaktirajte nas pre ili nakon porudžbine putem kontakt stranice.'],
['Sazetak','Sažetak'],
['Porudzbina se potvrduje nakon provere dostupnosti.','Porudžbina se potvrđuje nakon provere dostupnosti.'],
['Cena dostave se potvrduje pre slanja.','Cena dostave se potvrđuje pre slanja.'],
]);
rep('client/src/pages/PrivacyPolicyPage.tsx',[
['Politika privatnosti','Politika privatnosti'],
['privatnosti','privatnosti'],
]);
