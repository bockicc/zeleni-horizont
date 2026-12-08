import fs from 'fs';
let p='client/src/pages/ContactPage.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace(
  'Polja označena kao obavezna su potrebna za obradu upita.',
  'Polja označena sa <span className="text-danger">*</span> su obavezna za obradu upita.'
);
fs.writeFileSync(p,s);

p='client/src/pages/CheckoutPage.tsx';
s=fs.readFileSync(p,'utf8');
s=s.replace(
  '          <form onSubmit={onSubmit} className="space-y-6" noValidate>',
  `          <form onSubmit={onSubmit} className="space-y-6" noValidate>
            <p className="text-xs text-text-secondary">Polja označena sa <span className="text-danger">*</span> su obavezna.</p>
            {Object.keys(errors).length > 0 && (
              <p className="rounded-input border border-[#f3cccc] bg-[#fdebea] px-4 py-3 text-sm text-danger" role="alert">
                Proverite označena polja i pokušajte ponovo.
              </p>
            )}`
);
fs.writeFileSync(p,s);
console.log('ok');
