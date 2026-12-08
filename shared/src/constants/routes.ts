export const PUBLIC_ROUTES = {
  home: '/',
  catalog: '/katalog',
  catalogDetail: '/katalog/:slug',
  services: '/usluge',
  about: '/o-nama',
  contact: '/kontakt',
  checkout: '/porudzbina',
  thankYou: '/hvala',
  privacy: '/politika-privatnosti',
  terms: '/uslovi-koriscenja',
  notFound: '*',
} as const;

export const ADMIN_ROUTES = {
  login: '/admin/login',
  dashboard: '/admin',
  categories: '/admin/kategorije',
  plants: '/admin/biljke',
  orders: '/admin/porudzbine',
  inquiries: '/admin/upiti',
} as const;

export const API_ROUTES = {
  health: '/api/health',
  auth: '/api/auth',
  categories: '/api/categories',
  plants: '/api/plants',
  orders: '/api/orders',
  inquiries: '/api/inquiries',
  dashboard: '/api/dashboard',
  uploads: '/api/uploads',
} as const;
