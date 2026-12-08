export const publicNav = [
  { label: 'Početna', href: '/' },
  { label: 'Katalog', href: '/katalog' },
  { label: 'Usluge', href: '/usluge' },
  { label: 'O nama', href: '/o-nama' },
  { label: 'Kontakt', href: '/kontakt' },
];

export const adminNav = [
  { label: 'Pregled', href: '/admin', icon: 'dashboard' },
  { label: 'Kategorije', href: '/admin/kategorije', icon: 'categories' },
  { label: 'Biljke', href: '/admin/biljke', icon: 'plants' },
  { label: 'Porudžbine', href: '/admin/porudzbine', icon: 'orders' },
  { label: 'Upiti', href: '/admin/upiti', icon: 'inquiries' },
] as const;
