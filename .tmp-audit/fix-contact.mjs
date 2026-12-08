import fs from 'fs';
const p='client/src/components/forms/ContactForm.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace(
  'role="status"><h3 className="font-heading text-2xl text-text-primary">Poruka je poslata</h3><p className="mt-2 text-sm leading-relaxed text-text-secondary">Hvala na upitu. Javicemo vam se sa odgovorom i predlogom sledecih koraka.</p></div>',
  'role="status" aria-live="polite"><h3 className="font-heading text-2xl text-text-primary">Poruka je poslata</h3><p className="mt-2 text-sm leading-relaxed text-text-secondary">Hvala na upitu. Javićemo vam se sa odgovorom i predlogom sledećih koraka.</p></div>'
);
s=s.replace(
  '  return (\n    <form onSubmit={onSubmit} className="space-y-4" noValidate>',
  '  const hasFieldErrors = Object.keys(errors).length > 0;\n\n  return (\n    <form onSubmit={onSubmit} className="space-y-4" noValidate>\n      <p className="text-xs text-text-secondary">Polja označena sa <span className="text-danger">*</span> su obavezna.</p>\n      {hasFieldErrors && <p className="rounded-input border border-[#f3cccc] bg-[#fdebea] px-4 py-3 text-sm text-danger" role="alert">Proverite označena polja i pokušajte ponovo.</p>}'
);
fs.writeFileSync(p,s);
console.log(s.includes('hasFieldErrors')?'ok':'no');
