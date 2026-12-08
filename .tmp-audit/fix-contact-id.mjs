import fs from 'fs';
const p='client/src/pages/ContactPage.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace(
  '<div className="rounded-[2.25rem_0.75rem_2.25rem_0.75rem] border border-border bg-bg-surface/75 p-6 shadow-soft sm:p-8">',
  '<div id="contact-form" className="rounded-[2.25rem_0.75rem_2.25rem_0.75rem] border border-border bg-bg-surface/75 p-6 shadow-soft sm:p-8 scroll-mt-24">'
);
s=s.replace('Polja oznacena sa <span className="text-danger">*</span> su obavezna za obradu upita.', 'Polja označena sa <span className="text-danger">*</span> su obavezna za obradu upita.');
fs.writeFileSync(p,s);
console.log('ok');
