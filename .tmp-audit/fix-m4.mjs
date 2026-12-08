import fs from 'fs';
let p='client/src/components/layout/Footer.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace(
  'Kontakt informacije uskoro. Za sva pitanja, pišite nam ili nas pozovite putem kontakt stranice.',
  'Kontakt podaci se trenutno potvrđuju. Za sva pitanja, pošaljite nam upit i odgovorićemo vam u najkraćem roku.'
);
fs.writeFileSync(p,s);
console.log('footer', s.includes('trenutno potvrđuju'));

p='client/src/pages/ContactPage.tsx';
s=fs.readFileSync(p,'utf8');
const old = `  const phone = displayValue(siteConfig.phone, '+381 64 123 4567');
  const email = displayValue(siteConfig.email, 'kontakt@zelenihorizont.rs');
  const address = displayValue(siteConfig.address, 'Ulica zelenila 12');
  const city = displayValue(siteConfig.city, 'Beograd');
  const hours = displayValue(siteConfig.hours, 'Pon-Pet: 08:00-17:00 � Sub: 08:00-14:00');
  const phoneHref = isPlaceholder(siteConfig.phone) ? 'tel:+381641234567' : siteConfig.phoneHref;
  const emailHref = isPlaceholder(siteConfig.email) ? 'mailto:kontakt@zelenihorizont.rs' : siteConfig.emailHref;`;
const neu = `  const phone = displayValue(siteConfig.phone, '');
  const email = displayValue(siteConfig.email, '');
  const address = displayValue(siteConfig.address, '');
  const city = displayValue(siteConfig.city, '');
  const hours = displayValue(siteConfig.hours, '');
  const phoneHref = !isPlaceholder(siteConfig.phone) ? siteConfig.phoneHref : '';
  const emailHref = !isPlaceholder(siteConfig.email) ? siteConfig.emailHref : '';
  const location = [address, city].filter(Boolean).join(', ');
  const hasContact = Boolean(phone || email || location || hours);`;
if(s.includes(old)){ s=s.replace(old,neu); fs.writeFileSync(p,s); console.log('contact ok'); }
else console.log('contact no');
