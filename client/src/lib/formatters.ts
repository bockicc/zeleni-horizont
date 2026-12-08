export function formatRsd(value: number): string {
  return new Intl.NumberFormat('sr-Latn-RS').format(value) + ' RSD';
}

export function formatDate(value: string | Date): string {
  const d = typeof value === 'string' ? new Date(value) : value;
  return new Intl.DateTimeFormat('sr-Latn-RS', { dateStyle: 'medium' }).format(d);
}
