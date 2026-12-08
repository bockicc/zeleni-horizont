export function imageUrl(url?: string | null): string {
  if (!url) return '/images/placeholders/plant-placeholder.svg';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')) return url;
  return `/${url}`;
}
