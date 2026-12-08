export function slugify(input: string): string {
  const map: Record<string, string> = {
    č: 'c', ć: 'c', đ: 'dj', š: 's', ž: 'z',
    Č: 'c', Ć: 'c', Đ: 'dj', Š: 's', Ž: 'z',
  };
  return input
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}
