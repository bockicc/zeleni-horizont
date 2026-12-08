import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';

type Props = { open: boolean; onClose: () => void; links: { label: string; href: string }[] };

export function MobileMenu({ open, onClose, links }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  useScrollLock(open);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Meni">
      <div className="absolute inset-0 bg-[#1e2b22]/40 backdrop-blur-[2px]" onClick={onClose} />
      <div ref={ref} className="absolute right-0 top-0 flex h-full w-[min(22rem,calc(100vw-1rem))] flex-col border-l border-border bg-bg-primary px-5 pb-6 pt-[calc(env(safe-area-inset-top,0px)+1.25rem)] shadow-overlay">
        <div className="flex items-center justify-between gap-4 border-b border-border/80 pb-4">
          <div>
            <span className="font-heading text-2xl text-text-primary">Meni</span>
            <p className="text-[11px] uppercase tracking-[0.18em] text-text-secondary">Zeleni Horizont</p>
          </div>
          <button onClick={onClose} className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-button border border-border bg-bg-surface text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2" aria-label="Zatvori meni" title="Zatvori meni">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
          </button>
        </div>
        <nav className="mt-6 flex flex-1 flex-col gap-1.5" aria-label="Mobilna navigacija">
          {links.map((l) => (
            <NavLink key={l.href} to={l.href} onClick={onClose} className={({ isActive }) => `flex min-h-[44px] cursor-pointer items-center gap-3 rounded-button px-4 py-3.5 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${isActive ? 'bg-bg-secondary text-brand font-medium' : 'text-text-primary hover:bg-bg-secondary/70'}`}>
              {({ isActive }) => (
                <>
                  <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-accent' : 'bg-transparent'}`} aria-hidden="true" />
                  {l.label}
                </>
              )}
            </NavLink>
          ))}
          <div className="mt-auto pt-6">
            <NavLink to="/kontakt" onClick={onClose} className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-button bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover">Zakaži konsultacije</NavLink>
          </div>
        </nav>
      </div>
    </div>
  );
}
