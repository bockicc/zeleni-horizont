export function isPlaceholder(value: string | undefined | null): boolean {
  return !value || /\[PLACEHOLDER[^\]]*\]/.test(value);
}

export function displayValue(value: string | undefined | null, fallback: string): string {
  return isPlaceholder(value) ? fallback : (value as string);
}

export function displayHref(value: string | undefined | null, prefix = ''): string | undefined {
  if (isPlaceholder(value)) return undefined;
  const v = value as string;
  return prefix ? `${prefix}${v}` : v;
}
