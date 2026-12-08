import fs from 'fs';
const p='client/src/components/layout/MobileMenu.tsx';
let s=fs.readFileSync(p,'utf8');
s=s.replace(
  'className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-button bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover">Zakazi konsultacije</NavLink>',
  'className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-button bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Zakaži konsultacije</NavLink>'
);
fs.writeFileSync(p,s);
console.log(s.includes('Zakaži konsultacije</NavLink>')?'ok':'no');
