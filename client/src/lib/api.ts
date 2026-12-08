const rawApiBase = (import.meta.env.VITE_API_BASE_URL ?? '/api').trim().replace(/\/+$/, '');
const API_BASE = rawApiBase.endsWith('/api') ? rawApiBase : `${rawApiBase}/api`;

export class ApiError extends Error {
  status: number;
  code?: string;
  details?: unknown;
  constructor(status: number, message: string, code?: string, details?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function getAuthToken(): string | null {
  try { return localStorage.getItem('zh_admin_token'); } catch { return null; }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const msg = data?.error?.message ?? 'Došlo je do greške.';
    throw new ApiError(res.status, msg, data?.error?.code, data?.error?.details);
  }
  return data as T;
}

export function unwrap<T>(response: { data: T } | T): T {
  if (response && typeof response === 'object' && 'data' in response) return (response as any).data as T;
  return response as T;
}
