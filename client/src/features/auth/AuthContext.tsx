import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AdminUser } from '@zeleni-horizont/shared';
import { api, unwrap } from '../../lib/api';
import { clearToken, getToken, setToken } from './authStorage';

type AuthContextValue = {
  user: AdminUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) { setLoading(false); return; }
    api<{ data: AdminUser }>('/auth/me')
      .then((r) => setUser(unwrap(r)))
      .catch(() => { clearToken(); setUser(null); })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user, loading,
    async login(email, password) {
      const r = await api<{ data: { token: string; user: AdminUser } }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      const data = unwrap(r);
      setToken(data.token);
      setUser(data.user);
    },
    logout() { clearToken(); setUser(null); },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
