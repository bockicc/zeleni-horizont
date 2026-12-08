import fs from 'fs';
let p='client/src/pages/CheckoutPage.tsx'; let s=fs.readFileSync(p,'utf8');
s=s.replace('title="Porudzbina" description="Zavrsite porudzbinu sadnica."', 'title="Porudžbina" description="Završite porudžbinu sadnica."');
fs.writeFileSync(p,s); console.log('ok');
