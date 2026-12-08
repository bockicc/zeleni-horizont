import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';
import { formatRsd } from '../../lib/formatters';
import { imageUrl } from '../../lib/media';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, subtotal, updateQty, removeItem } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  useScrollLock(open);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Korpa">
      <div className="absolute inset-0 bg-[#1c2a21]/40 backdrop-blur-[2px]" onClick={onClose} />
      <aside ref={ref} className="absolute right-0 top-0 flex h-full w-[min(30rem,100vw)] flex-col border-l border-border bg-bg-primary shadow-overlay">
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">Vaša korpa</p>
            <h2 className="mt-1 font-heading text-3xl text-text-primary">Pregled korpe</h2>
            <p className="mt-1 text-xs text-text-secondary">{items.length ? `${items.length} ${items.length === 1 ? 'stavka' : 'stavki'}` : 'Prazna korpa'}</p>
          </div>
          <button onClick={onClose} className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-button border border-border bg-bg-surface px-3 text-sm text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2" aria-label="Zatvori korpu">Zatvori</button>
        </div>

        <div className="flex-1 overflow-auto px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-[1.5rem_0.75rem_1.5rem_0.75rem] border border-dashed border-border bg-bg-surface/50 px-6 py-12 text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-[1.25rem_0.5rem_1.25rem_0.5rem] border border-border bg-bg-secondary text-brand">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.2 10.5a2 2 0 0 0 2 1.5h7.9a2 2 0 0 0 2-1.6L20 7H6"/></svg>
              </div>
              <p className="mt-5 font-heading text-2xl text-text-primary">Korpa je prazna</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-text-secondary">Istražite katalog i dodajte sadnice koje odgovaraju vašem prostoru.</p>
              <Link to="/katalog" onClick={onClose} className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center rounded-button bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover">Idi na katalog</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const max = item.stockQty > 0 ? item.stockQty : 9999;
                const atMax = item.quantity >= max;
                const lineTotal = item.unitPriceRsd * item.quantity;
                return (
                  <article key={item.variantId} className="grid grid-cols-[88px_1fr] gap-4 rounded-[1.25rem_0.5rem_1.25rem_0.5rem] border border-border bg-bg-surface/65 p-3 sm:p-4">
                    <Link to={`/katalog/${item.slug}`} onClick={onClose} className="block cursor-pointer self-start">
                      <img src={imageUrl(item.imageUrl)} alt={item.nameSr} width="88" height="88" className="h-[88px] w-[88px] rounded-[1rem_0.4rem_1rem_0.4rem] bg-bg-secondary object-cover" loading="lazy" decoding="async" />
                    </Link>
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link to={`/katalog/${item.slug}`} onClick={onClose} className="block cursor-pointer font-heading text-xl leading-snug text-text-primary hover:text-brand">{item.nameSr}</Link>
                          <p className="text-xs italic text-text-secondary">{item.latinName}</p>
                        </div>
                        <button onClick={() => removeItem(item.variantId)} className="min-h-[44px] shrink-0 cursor-pointer rounded-button px-2 text-sm text-text-secondary transition-colors hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Ukloni</button>
                      </div>
                      <p className="mt-1 text-xs text-text-secondary">{item.variantLabel}</p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-button border border-border bg-bg-surface">
                          <button type="button" onClick={() => updateQty(item.variantId, item.quantity - 1)} disabled={item.quantity <= 1} className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-40" aria-label={`Smanji količinu za ${item.nameSr}`}>−</button>
                          <label className="sr-only" htmlFor={`qty-${item.variantId}`}>Količina</label>
                          <input
                            id={`qty-${item.variantId}`}
                            type="number"
                            min={1}
                            max={max}
                            value={item.quantity}
                            onChange={(e) => {
                              const n = Math.floor(Number(e.target.value));
                              if (Number.isFinite(n)) updateQty(item.variantId, n);
                            }}
                            className="h-11 w-14 border-x border-border bg-transparent px-1 text-center text-sm [appearance:textfield] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                          <button type="button" onClick={() => updateQty(item.variantId, item.quantity + 1)} disabled={atMax} className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-40" aria-label={`Povećaj količinu za ${item.nameSr}`}>+</button>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-text-secondary">{formatRsd(item.unitPriceRsd)} / kom</p>
                          <p className="font-semibold text-text-primary">{formatRsd(lineTotal)}</p>
                        </div>
                      </div>

                      {item.stockQty > 0 && (
                        <p className={`mt-2 text-xs ${atMax ? 'text-warning' : 'text-text-secondary'}`}>
                          {atMax ? `Dostignuta je dostupna količina (${item.stockQty} kom).` : `Dostupno: ${item.stockQty} kom.`}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-t border-border bg-bg-surface/60 px-5 py-5 sm:px-6">
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Međuzbir</span>
              <span className="font-medium text-text-primary">{formatRsd(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-text-secondary">
              <span>Dostava</span>
              <span>Potvrđuje se pre slanja</span>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-text-secondary">Cena dostave zavisi od gabarita i težine sadnica.</p>
          <div className="mt-4 grid gap-2">
            <Link to="/porudzbina" onClick={onClose} className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-button px-4 text-sm font-medium transition-colors ${items.length ? 'bg-accent text-white hover:bg-accent-hover' : 'pointer-events-none bg-border text-text-secondary'}`}>
              Nastavi na porudžbinu
            </Link>
            {items.length > 0 && (
              <Link to="/katalog" onClick={onClose} className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-button border border-border bg-bg-surface px-4 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary">
                Nastavi kupovinu
              </Link>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
