import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { LIGHT_REQUIREMENTS, getStockLabel } from '@zeleni-horizont/shared';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { StockBadge } from '../components/catalog/StockBadge';
import { ProductCard } from '../components/catalog/ProductCard';
import { Lightbox } from '../components/ui/Lightbox';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/ErrorState';
import { Reveal } from '../components/ui/Reveal';
import { Toast, type ToastState } from '../components/ui/Toast';
import { api, unwrap, ApiError } from '../lib/api';
import { formatRsd } from '../lib/formatters';
import { imageUrl } from '../lib/media';
import { useCart } from '../features/cart/CartContext';

export function PlantDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [plant, setPlant] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [qtyInput, setQtyInput] = useState('1');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setError('');
    setNotFound(false);
    setPlant(null);
    api<any>(`/plants/slug/${slug}`)
      .then((res) => {
        if (cancelled) return;
        const p = unwrap(res);
        setPlant(p);
        setSelectedVariantId(p.variants?.[0]?.id ?? null);
      })
      .catch((e) => {
        if (cancelled) return;
        if (e instanceof ApiError && e.status === 404) {
          setNotFound(true);
          setError('Proizvod koji tražite nije pronađen ili više nije dostupan.');
          return;
        }
        setError(e?.message || 'Došlo je do greške pri učitavanju proizvoda.');
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => { setQtyInput(String(qty)); }, [qty]);
  useEffect(() => { if (!justAdded) return; const t = setTimeout(() => setJustAdded(false), 5000); return () => clearTimeout(t); }, [justAdded]);

  function handleAdd() {
    if (!plant || !selectedVariantId) return;
    const variant = plant.variants.find((v: any) => v.id === selectedVariantId);
    if (!variant) return;
    const available = Number(variant.stockQty);
    if (available < 1) {
      setToast({ tone: 'error', message: 'Ova varijanta trenutno nije dostupna.' });
      return;
    }
    const safeQty = Math.max(1, Math.min(available, Math.floor(qty)));
    setQty(safeQty);
    setQtyInput(String(safeQty));
    addItem({
      plantId: plant.id,
      variantId: variant.id,
      slug: plant.slug,
      nameSr: plant.nameSr,
      latinName: plant.latinName,
      variantLabel: variant.label,
      sku: variant.sku,
      unitPriceRsd: variant.priceRsd,
      imageUrl: plant.images?.[0]?.url ?? null,
      stockQty: available,
    }, safeQty);
    setJustAdded(true);
    setToast({ tone: 'success', message: `${plant.nameSr} (${variant.label}) dodat u korpu.` });
  }

  if (loading) {
    return (
      <>
        <Seo title="Učitavanje" description="Učitavanje proizvoda." path={slug ? `/katalog/${slug}` : '/katalog'} noindex />
        <PageHero image="/images/hero/nursery-hero.webp" imageAlt="Rasadnik" size="compact">
          <div className="hero-enter">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Katalog</p>
            <h1 className="mt-5 font-heading text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95] text-[#f7f3ea]">Učitavanje sadnice</h1>
          </div>
        </PageHero>
        <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <Skeleton className="aspect-[4/3] rounded-[2rem_0.75rem_2rem_0.75rem]" />
            <div className="space-y-4"><Skeleton className="h-10 w-2/3" /><Skeleton className="h-5 w-1/2" /><Skeleton className="h-32 w-full" /></div>
          </div>
        </section>
      </>
    );
  }

  if (error || !plant) {
    const title = notFound ? 'Proizvod nije pronađen' : 'Greška pri učitavanju proizvoda';
    const description = error || 'Proizvod nije dostupan ili je došlo do greške.';
    return (
      <>
        <Seo title={title} description={description} path={slug ? `/katalog/${slug}` : '/katalog'} noindex />
        <PageHero image="/images/projects/projekat-dvoriste-2.webp" imageAlt="Zeleni prostor" size="compact">
          <div className="hero-enter">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Katalog</p>
            <h1 className="mt-5 font-heading text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95] text-[#f7f3ea]">{title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88">{description}</p>
          </div>
        </PageHero>
        <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
          <ErrorState
            title={title}
            description={description}
            onRetry={notFound ? undefined : () => window.location.reload()}
            retryLabel="Pokušaj ponovo"
            secondaryAction={{ label: 'Nazad na katalog', href: '/katalog' }}
            tertiaryAction={{ label: 'Kontaktirajte nas', href: '/kontakt' }}
          />
        </section>
      </>
    );
  }

  const selected = plant.variants?.find((v: any) => v.id === selectedVariantId) ?? plant.variants?.[0];
  const outOfStock = !selected || selected.stockQty < 1;
  const images = (plant.images ?? []).map((img: any) => ({ ...img, url: imageUrl(img.url) }));
  const lightLabel = LIGHT_REQUIREMENTS.find((l) => l.key === plant.lightRequirement)?.label;
  const shortDesc = (plant.shortDescription ?? '').trim();
  const fullDesc = (plant.description ?? '').trim();
  const showLead = Boolean(shortDesc && fullDesc && shortDesc !== fullDesc);
  const mainDescription = fullDesc || shortDesc;
  const categoryName = plant.category?.nameSr;
  const contactHref = `/kontakt?item=${encodeURIComponent(plant.slug)}${selected?.sku ? `&variant=${encodeURIComponent(selected.sku)}` : ''}`;
  const careRows = [
    ['Svetlost', lightLabel],
    ['Zalivanje', plant.watering],
    ['Otpornost na mraz', plant.frostResistance],
    ['Maks. visina', plant.maxHeight],
    ['Maks. širina', plant.maxWidth],
  ].filter(([, v]) => Boolean(v)) as [string, string][];
  const heroImage = images[0]?.url || '/images/hero/nursery-hero.webp';

  return (
    <>
      <Seo title={plant.nameSr} description={plant.shortDescription ?? plant.description ?? `${plant.nameSr} - Zeleni Horizont`} path={`/katalog/${plant.slug}`} image={plant.images?.[0]?.url} type="product" />

      <PageHero image={heroImage} imageAlt={plant.nameSr} size="compact" imagePosition="center 45%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">{categoryName || 'Katalog'}</p>
          <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">{plant.nameSr}</h1>
          <p className="mt-3 text-lg italic text-[#efe6d6]/85">{plant.latinName}</p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 sm:py-14 lg:py-16">
        <button
          type="button"
          onClick={() => { if (window.history.length > 1) navigate(-1); else navigate('/katalog'); }}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-brand"
        >
          <span aria-hidden="true">←</span> Nazad na katalog
        </button>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div>
            <div className="overflow-hidden rounded-[2.25rem_0.75rem_2.25rem_0.75rem] border border-border bg-bg-surface shadow-soft">
              <button type="button" onClick={() => setLightboxIndex(0)} className="group relative block w-full cursor-zoom-in" aria-label="Otvori sliku u punoj veličini">
                <img src={images[0]?.url} alt={images[0]?.alt ?? plant.nameSr} width="960" height="720" fetchPriority="high" decoding="async" className="aspect-[4/3] w-full bg-bg-secondary object-cover transition-transform duration-700 group-hover:scale-[1.015]" />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1c2a21]/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M11 8v6M8 11h6"/></svg>
                  Uvećaj
                </span>
              </button>
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {images.map((img: any, i: number) => (
                  <button key={img.url} type="button" onClick={() => setLightboxIndex(i)} className={`cursor-pointer overflow-hidden rounded-[0.9rem_0.35rem_0.9rem_0.35rem] border transition-all ${i === 0 ? 'border-brand/40 ring-1 ring-brand/20' : 'border-border hover:border-brand/30'}`} aria-label={`Prikaži sliku ${i + 1}`}>
                    <img src={img.url} alt="" width="160" height="160" loading="lazy" decoding="async" className="aspect-square w-full bg-bg-secondary object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:py-1">
            <div className="rounded-[2rem_0.75rem_2rem_0.75rem] border border-border bg-bg-surface/70 p-6 shadow-soft sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                {categoryName && <span className="inline-flex items-center rounded-full border border-border bg-bg-secondary/55 px-3 py-1 text-xs font-medium text-text-secondary">{categoryName}</span>}
                {lightLabel && <span className="inline-flex items-center rounded-full border border-border bg-bg-primary/70 px-3 py-1 text-xs font-medium text-text-secondary">{lightLabel}</span>}
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-y border-border/80 py-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-secondary/80">Cena</p>
                  <p className="mt-1 font-heading text-4xl leading-none text-text-primary">{selected ? formatRsd(selected.priceRsd) : 'Na upit'}</p>
                </div>
                {selected && <StockBadge stockQty={selected.stockQty} />}
              </div>

              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-text-primary">Varijanta</p>
                <div className="flex flex-wrap gap-2">
                  {plant.variants.map((v: any) => {
                    const active = v.id === selected?.id;
                    return (
                      <button key={v.id} type="button" onClick={() => { setSelectedVariantId(v.id); setQty(1); setQtyInput('1'); setJustAdded(false); }} className={`min-h-[44px] cursor-pointer rounded-button border px-4 py-2 text-left text-sm transition-all ${active ? 'border-brand bg-brand text-white shadow-soft' : 'border-border bg-bg-surface text-text-primary hover:border-brand/30 hover:bg-bg-secondary'}`}>
                        <span className="block font-medium">{v.label}</span>
                        <span className={`block text-xs ${active ? 'text-white/75' : 'text-text-secondary'}`}>{v.heightRange}</span>
                      </button>
                    );
                  })}
                </div>
                {selected && <p className="mt-2 text-xs text-text-secondary">SKU: {selected.sku} · {getStockLabel(selected.stockQty)}</p>}
              </div>

              <div className="mt-8 rounded-[1.25rem_0.5rem_1.25rem_0.5rem] border border-border bg-bg-primary/55 p-4 sm:p-5">
                <div className="flex flex-wrap items-end gap-3">
                  <label className="text-sm">
                    <span className="mb-1.5 block font-medium text-text-primary">Količina</span>
                    <input
                      type="number"
                      min={1}
                      max={selected?.stockQty > 0 ? selected.stockQty : undefined}
                      value={qtyInput}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setQtyInput(raw);
                        if (raw === '') return;
                        const n = Math.floor(Number(raw));
                        if (!Number.isFinite(n)) return;
                        const maxStock = selected?.stockQty > 0 ? Number(selected.stockQty) : 9999;
                        setQty(Math.min(maxStock, Math.max(1, n)));
                      }}
                      onBlur={() => {
                        const n = Math.floor(Number(qtyInput));
                        const maxStock = selected?.stockQty > 0 ? Number(selected.stockQty) : 9999;
                        const safe = Number.isFinite(n) ? Math.min(maxStock, Math.max(1, n)) : 1;
                        setQty(safe);
                        setQtyInput(String(safe));
                      }}
                      className="h-12 w-24 rounded-input border border-border bg-bg-surface px-3 text-sm text-text-primary focus:border-brand focus:outline-none"
                      disabled={outOfStock}
                    />
                  </label>
                  {!outOfStock ? (
                    <Button onClick={handleAdd} className="h-12 px-7">Dodaj u korpu</Button>
                  ) : (
                    <Link to={`/kontakt?item=${encodeURIComponent(plant.slug)}&variant=${encodeURIComponent(selected?.sku ?? '')}`} className="inline-flex h-12 cursor-pointer items-center rounded-button border border-brand/35 bg-bg-surface px-6 text-sm font-medium text-brand transition-colors hover:bg-bg-secondary">Pošalji upit</Link>
                  )}
                </div>
                {!outOfStock && selected && <p className="mt-2 text-xs text-text-secondary">Dostupno: {Number(selected.stockQty)} kom. Za veće količine, možete uneti željeni broj pre dodavanja u korpu.</p>}
                {justAdded && !outOfStock && (
                  <div className="mt-3 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-input border border-[#cfe3cf] bg-[#f3f8f1] px-4 py-3 text-sm text-text-primary">
                    <span>Stavka je dodata u korpu.</span>
                    <Link to="/porudzbina" className="cursor-pointer font-medium text-brand hover:underline">Idi na porudžbinu</Link>
                    <Link to="/katalog" className="cursor-pointer font-medium text-text-secondary hover:text-brand hover:underline">Nastavi kupovinu</Link>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-border pt-6">
                {showLead && <p className="text-base leading-relaxed text-text-primary">{shortDesc}</p>}
                <div className={`text-sm leading-relaxed text-text-secondary ${showLead ? 'mt-3' : ''} whitespace-pre-line`}>{mainDescription}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <div className="rounded-[1.75rem_0.75rem_1.75rem_0.75rem] border border-border bg-bg-surface/65 p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-3xl text-text-primary">Šta ovoj biljci odgovara</h2>
                  <p className="mt-2 text-sm text-text-secondary">Kratak pregled osnovnih uslova za ovu sadnicu.</p>
                </div>
                <Link to={contactHref} className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-button border border-border bg-bg-surface px-4 text-sm font-medium text-brand transition-colors hover:bg-bg-secondary">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  Pitajte za ovu biljku
                </Link>
              </div>
              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {careRows.map(([k, v]) => (
                  <div key={k} className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/60 px-4 py-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-secondary/80">{k}</dt>
                    <dd className="mt-1.5 text-sm font-medium leading-relaxed text-text-primary">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="rounded-[0.75rem_1.75rem_0.75rem_1.75rem] border border-border bg-bg-secondary/45 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Savet pri izboru</p>
              <h2 className="mt-3 font-heading text-3xl text-text-primary">Prava sadnica za vaše uslove</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">Informacije o nezi su opšta smernica za sadnju i održavanje. Za preporuku prilagođenu vašem prostoru, zemljištu i klimatskim uslovima, naš tim vam može pomoći pri izboru.</p>
              <Link to={contactHref} className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-button border border-brand/30 bg-bg-surface/70 px-5 text-sm font-medium text-brand transition-colors hover:bg-bg-surface">Pošaljite upit</Link>
            </div>
          </Reveal>
        </div>

        {plant.relatedPlants?.length > 0 && (
          <div className="mt-16 border-t border-border pt-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-heading text-3xl text-text-primary md:text-4xl">Slične biljke</h2>
              </div>
              <Link to="/katalog" className="cursor-pointer text-sm font-medium text-brand hover:underline">Svi proizvodi</Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {plant.relatedPlants.map((p: any, i: number) => (
                <Reveal key={p.id} delay={i * 70}>
                  <ProductCard slug={p.slug} nameSr={p.nameSr} latinName={p.latinName} image={p.images?.[0]?.url} minPriceRsd={p.minPriceRsd} totalStock={p.totalStock ?? 0} categoryName={p.category?.nameSr} lightRequirement={p.lightRequirement} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      <Lightbox
        open={lightboxIndex !== null}
        images={images}
        index={lightboxIndex ?? 0}
        onIndexChange={(i) => setLightboxIndex(i)}
        onClose={() => setLightboxIndex(null)}
        title={plant.nameSr}
      />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
