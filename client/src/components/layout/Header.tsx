import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { publicNav } from '../../data/navigation';
import { siteConfig } from '../../data/site';
import { useCart } from '../../features/cart/CartContext';
import { displayValue, isPlaceholder } from '../../lib/display';
import { MobileMenu } from './MobileMenu';

function CartIcon({ className = '' }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" />
      <path d="M3 4h2l2.2 10.5a2 2 0 0 0 2 1.5h7.9a2 2 0 0 0 2-1.6L20 7H6" />
    </svg>
  );
}

export function Header({ onCartOpen }: { onCartOpen: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const location = useLocation();
  const isPublicPage = !location.pathname.startsWith('/admin');
  const overlay = isPublicPage && !scrolled;
  const focusRing = overlay
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep/30'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const phone = displayValue(siteConfig.phone, '');
  const city = displayValue(siteConfig.city, '');
  const hours = displayValue(siteConfig.hours, '');
  const hasTopBar = Boolean(phone || city || hours);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 w-full">
        {hasTopBar && (
          <div className={`hidden text-[11px] tracking-[0.04em] transition-colors duration-300 lg:block ${overlay ? 'border-b border-white/10 bg-[#141f18]/30 text-white/85' : 'border-b border-border/70 bg-bg-secondary/55 text-text-secondary'}`}>
            <div className="flex w-full items-center justify-between px-6 py-2 lg:px-10">
              <div className="flex items-center gap-5">
                {phone && <a href={isPlaceholder(siteConfig.phone) ? undefined : siteConfig.phoneHref} className={`cursor-pointer transition-colors ${overlay ? 'hover:text-white' : 'hover:text-brand'}`}>{phone}</a>}
                {city && <span className="cursor-default">{city}</span>}
              </div>
              {hours && <span className="cursor-default">{hours}</span>}
            </div>
          </div>
        )}

        <div className={`transition-all duration-300 ${scrolled ? 'border-b border-border/80 bg-bg-primary/97 shadow-[0_1px_0_rgba(221,213,200,0.8)] backdrop-blur-md' : overlay ? 'border-b border-white/10 bg-[#141f18]/45 backdrop-blur-md' : 'border-b border-border/60 bg-bg-primary'}`}>
          <div className="flex w-full items-center justify-between gap-3 px-6 py-3 sm:gap-4 sm:py-4 lg:px-10">
            <Link to="/" className={`group inline-flex min-h-[44px] min-w-0 cursor-pointer items-center gap-3 rounded-button ${focusRing}`}>
              <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem_0.35rem_0.9rem_0.35rem] border transition-colors ${overlay ? 'border-white/20 bg-brand/80 text-white shadow-[0_4px_16px_rgba(0,0,0,0.18)] group-hover:bg-brand/90' : 'border-brand/20 bg-brand/10 text-brand group-hover:bg-brand/15'}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V8"/><path d="M12 10c-2.5-1.5-4.5-4-4.5-6.5 2.5.3 4.5 1.8 5.8 3.5"/><path d="M12 12c2.8-1 5-3.5 5.5-7-3 .2-5.5 1.8-6.8 4"/></svg>
              </span>
              <span className="min-w-0">
                <span className={`block truncate font-heading text-[1.5rem] leading-none tracking-tight sm:text-[1.75rem] ${overlay ? 'text-[#f7f1e6] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]' : 'text-text-primary'}`}>Zeleni Horizont</span>
                <span className={`mt-0.5 hidden text-[10px] uppercase tracking-[0.22em] sm:block ${overlay ? 'text-[#dce8cf]/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.3)]' : 'text-text-secondary'}`}>Rasadnik &amp; pejzaž</span>
              </span>
            </Link>

            <nav className={`hidden items-center gap-1 md:flex ${overlay ? 'rounded-full border border-white/15 bg-[#141f18]/55 px-2 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-md' : ''}`} aria-label="Glavna navigacija">
              {publicNav.map((l) => (
                <NavLink
                  key={l.href}
                  to={l.href}
                  end={l.href === '/'}
                  className={({ isActive }) =>
                    `relative inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors ${focusRing} ${
                      overlay
                        ? isActive ? 'bg-white/14 text-[#f7f1e6]' : 'text-[#efe6d6]/90 hover:bg-white/10 hover:text-[#f7f1e6]'
                        : isActive ? 'bg-bg-secondary text-brand shadow-[inset_0_0_0_1px_rgba(47,92,57,0.08)]' : 'text-text-primary hover:bg-bg-secondary hover:text-brand'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && <span className={`absolute inset-x-3 bottom-1 h-px ${overlay ? 'bg-white/45' : 'bg-brand/60'}`} aria-hidden="true" />}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2.5 md:gap-2">
              <Link
                to="/kontakt"
                className={`hidden min-h-[44px] cursor-pointer items-center rounded-button bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover lg:inline-flex ${focusRing}`}
              >
                Zakaži konsultacije
              </Link>

              <button
                onClick={onCartOpen}
                className={`relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-button border transition-colors sm:min-w-[44px] ${focusRing} ${overlay ? 'border-white/20 bg-white/10 text-white hover:bg-white/15' : 'border-border bg-bg-surface/80 text-text-primary hover:bg-bg-secondary'}`}
                aria-label={`Otvori korpu, stavki: ${count}`}
                title="Korpa"
              >
                <CartIcon />
                {count > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-brand px-1 py-0.5 text-[11px] font-semibold leading-none text-white">
                    {count}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMenuOpen((v) => !v)}
                className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-button border transition-colors md:hidden ${focusRing} ${overlay ? 'border-white/20 bg-white/10 text-white hover:bg-white/15' : 'border-border bg-bg-surface/80 text-text-primary hover:bg-bg-secondary'}`}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? 'Zatvori meni' : 'Otvori meni'}
                title={menuOpen ? 'Zatvori meni' : 'Otvori meni'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={publicNav} />
    </>
  );
}
