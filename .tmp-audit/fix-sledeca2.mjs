import fs from 'fs';
const p = 'client/src/pages/CatalogPage.tsx';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(
  'className="min-h-[44px] cursor-pointer rounded-button border border-border bg-bg-surface/70 px-4 text-sm transition-colors hover:bg-bg-secondary disabled:cursor-not-allowed disabled:opacity-40">Sledeca</button>',
  'className="min-h-[44px] cursor-pointer rounded-button border border-border bg-bg-surface/70 px-4 text-sm transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40">Sledeća</button>'
);
fs.writeFileSync(p, s);
console.log('ok');