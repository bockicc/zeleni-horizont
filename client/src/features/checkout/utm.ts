const KEY = 'zh_utm_v1';
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const existing = JSON.parse(sessionStorage.getItem(KEY) || '{}');
    let changed = false;
    for (const k of KEYS) {
      const v = params.get(k);
      if (v) { existing[k] = v; changed = true; }
    }
    if (changed) sessionStorage.setItem(KEY, JSON.stringify(existing));
  } catch {}
}

export function getUtm() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || '{}') as Record<string, string>; }
  catch { return {}; }
}
