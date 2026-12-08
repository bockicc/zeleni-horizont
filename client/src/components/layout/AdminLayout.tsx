import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { adminNav } from '../../data/navigation';
import { useAuth } from '../../features/auth/AuthContext';
import { AdminIcon } from '../admin/AdminUi';

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-6 pb-5">
        <p className="font-heading text-2xl tracking-tight text-brand">Zeleni Horizont</p>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-text-secondary">Admin panel</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1.5 px-3" aria-label="Admin navigacija">
        {adminNav.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === '/admin'}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-[0.9rem] px-3.5 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand text-white shadow-[0_10px_24px_-16px_rgba(45,90,39,0.7)]'
                  : 'text-text-secondary hover:bg-white hover:text-text-primary'
              }`
            }
          >
            <AdminIcon name={item.icon} className="shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 border-t border-border px-4 py-4">
        <p className="truncate text-xs text-text-secondary" title={user?.email}>{user?.email}</p>
        <div className="mt-3 flex flex-col gap-2">
          <NavLink to="/" className="inline-flex min-h-[42px] items-center gap-2 rounded-button border border-border bg-white/70 px-3 text-sm text-text-primary hover:bg-white">
            <AdminIcon name="back" className="shrink-0" />
            Nazad na sajt
          </NavLink>
          <button
            onClick={() => { logout(); navigate('/admin/login'); }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-button border border-border bg-white/70 px-3 text-sm text-text-primary hover:bg-white"
          >
            <AdminIcon name="logout" className="shrink-0" />
            Odjava
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f1ea] lg:grid lg:grid-cols-[270px_1fr]">
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-[#F9F8F6]/95 px-4 py-3 backdrop-blur lg:hidden">
        <div>
          <p className="font-heading text-xl text-brand">Zeleni Horizont</p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-secondary">Admin panel</p>
        </div>
        <button onClick={() => setMobileOpen(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-border bg-white text-text-primary" aria-label="Otvori admin meni">
          <AdminIcon name="menu" />
        </button>
      </div>

      <aside className="hidden border-r border-border bg-[#efece4]/55 lg:sticky lg:top-0 lg:block lg:h-screen">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin meni">
          <div className="absolute inset-0 bg-[#1c241b]/35" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-[min(20rem,calc(100vw-1.5rem))] border-r border-border bg-[#f5f2eb] shadow-xl">
            <button onClick={() => setMobileOpen(false)} className="absolute right-3 top-4 inline-flex h-10 w-10 items-center justify-center rounded-button border border-border bg-white text-text-primary" aria-label="Zatvori meni">
              <AdminIcon name="close" />
            </button>
            {navContent}
          </aside>
        </div>
      )}

      <div className="min-w-0 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </div>
    </div>
  );
}