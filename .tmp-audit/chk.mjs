import fs from 'fs';
for(const f of ['client/src/pages/PlantDetailPage.tsx','client/src/pages/CheckoutPage.tsx','client/src/components/cart/CartDrawer.tsx']){
  const s=fs.readFileSync(f,'utf8');
  console.log(f, s.includes('Greska'), s.includes('Greška'), s.includes('Porudzbina'), s.includes('Porudžbina'), s.includes('Vasa korpa'), s.includes('Vaša korpa'));
}
