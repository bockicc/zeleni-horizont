import { useEffect, useRef } from 'react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';

type LightboxImage = { src: string; alt: string; caption?: string };

type Props = {
  open: boolean;
  src?: string;
  alt?: string;
  caption?: string;
  title?: string;
  images?: LightboxImage[];
  index?: number;
  onIndexChange?: (index: number) => void;
  onClose: () => void;
};

export function Lightbox({ open, src, alt = '', caption, title, images, index = 0, onIndexChange, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  useScrollLock(open);

  const items: LightboxImage[] = images && images.length > 0 ? images : src ? [{ src, alt, caption }] : [];
  const safeIndex = items.length ? Math.min(Math.max(index, 0), items.length - 1) : 0;
  const current = items[safeIndex];
  const canNav = items.length > 1;

  const go = (next: number) => {
    if (!canNav) return;
    const wrapped = (next + items.length) % items.length;
    onIndexChange?.(wrapped);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(safeIndex + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(safeIndex - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, safeIndex, canNav, items.length]);

  if (!open || !current) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1e2b22]/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title ? `Pregled slike: ${title}` : 'Pregled slike'}
      onClick={onClose}
    >
      <div
        ref={ref}
        className="relative w-full max-w-6xl overflow-hidden rounded-[1.75rem_0.75rem_1.75rem_0.75rem] border border-white/10 bg-[#1a251d]/80 shadow-overlay backdrop-blur-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            {title && <p className="font-heading text-xl text-white sm:text-2xl">{title}</p>}
            <p className="mt-1 text-sm text-white/70">
              {current.caption || current.alt || 'Pregled fotografije'}
              {canNav && <span className="ml-2 text-white/50">{safeIndex + 1} / {items.length}</span>}
            </p>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/10"
            aria-label="Zatvori pregled"
            title="Zatvori"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
          </button>
        </div>

        <div className="relative flex min-h-[50vh] items-center justify-center px-4 py-4 sm:px-16 sm:py-6">
          {canNav && (
            <button
              onClick={() => go(safeIndex - 1)}
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#1e2b22]/55 text-white backdrop-blur transition-colors hover:bg-white/10 sm:left-4"
              aria-label="Prethodna slika"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
          )}

          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[65vh] w-auto max-w-full rounded-[1rem_0.4rem_1rem_0.4rem] object-contain"
          />

          {canNav && (
            <button
              onClick={() => go(safeIndex + 1)}
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#1e2b22]/55 text-white backdrop-blur transition-colors hover:bg-white/10 sm:right-4"
              aria-label="Sledeća slika"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          )}
        </div>

        {canNav && (
          <div className="flex items-center justify-center gap-2 border-t border-white/10 px-4 py-4">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${i === safeIndex ? 'w-7 bg-accent' : 'w-2.5 bg-white/35 hover:bg-white/60'}`}
                aria-label={`Idi na sliku ${i + 1}`}
                aria-current={i === safeIndex ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
