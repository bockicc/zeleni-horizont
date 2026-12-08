import { isPlaceholder } from './display';

export const SITE_NAME = 'Zeleni Horizont';
export const DEFAULT_DESCRIPTION = 'Rasadnik sadnica i studio za pejzažnu arhitekturu i uređenje dvorišta.';

const envSiteUrl = import.meta.env.VITE_SITE_URL as string | undefined;
export const SITE_URL = envSiteUrl && !isPlaceholder(envSiteUrl) ? envSiteUrl.replace(/\/$/, '') : '';

export function getSiteUrl(): string {
  if (SITE_URL) return SITE_URL;
  if (typeof window !== 'undefined' && window.location.origin) return window.location.origin;
  return '';
}

export function pageTitle(title?: string): string {
  return title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Rasadnik i pejzažna arhitektura`;
}

export function canonicalUrl(path: string): string {
  const base = getSiteUrl();
  const p = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${p}` : p;
}
