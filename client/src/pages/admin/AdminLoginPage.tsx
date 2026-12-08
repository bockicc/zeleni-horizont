import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../features/auth/AuthContext';

export function AdminLoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as any;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/admin" replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(email, password);
      navigate(location.state?.from?.pathname || '/admin', { replace: true });
    } catch (err: any) {
      setError(err?.message || 'Prijava nije uspela.');
    } finally { setLoading(false); }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg-primary px-4 py-12">
      <Seo title="Admin prijava" noindex path="/admin/login" />
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-card border border-border bg-white/60 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Zeleni Horizont</p>
        <h1 className="mt-3 text-3xl text-text-primary">Admin prijava</h1>
        <div className="mt-6 space-y-4">
          <Input label="Email" type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Lozinka" type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-sm text-danger" role="alert">{error}</p>}
          <Button type="submit" disabled={loading} className="w-full">{loading ? 'Prijava...' : 'Prijavi se'}</Button>
        </div>
      </form>
    </main>
  );
}
