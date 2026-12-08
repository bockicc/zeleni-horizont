import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PLANT_CATEGORIES, PLANT_GROUPS, LIGHT_REQUIREMENTS } from '@zeleni-horizont/shared';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { ProductCard } from '../components/catalog/ProductCard';
import { Skeleton } from '../components/ui/Skeleton';
import { Reveal } from '../components/ui/Reveal';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { FilterChip } from '../components/ui/FilterChip';
import { api } from '../lib/api';

type PlantListItem = any;

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState<PlantListItem[]>([]);
  const [meta, setMeta] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qInput, setQInput] = useState(params.get('q') ?? '');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtersRef = useRef<HTMLElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const prevPageRef = useRef<string | null>(null);

  useEffect(() => {
    if (!filtersOpen) return;
    const el = filtersRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>('input, select, button');
    first?.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [filtersOpen]);

  const query = useMemo(() => {
    const p = new URLSearchParams();
    ['q', 'category', 'group', 'light', 'minPrice', 'maxPrice', 'inStock', 'sort', 'page'].forEach((k) => { const v = params.get(k); if (v) p.set(k, v); });
    if (!p.get('sort')) p.set('sort', 'newest');
    if (!p.get('page')) p.set('page', '1');
    return p;
  }, [params]);

  useEffect(() => { setQInput(params.get('q') ?? ''); }, [params]);

  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(params);
      if (qInput) next.set('q', qInput); else next.delete('q');
      next.set('page', '1');
      setParams(next, { replace: true });
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qInput]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true); setError('');
    api<any>(`/plants?${query.toString()}`)
      .then((res) => { if (cancelled) return; setData(res.data ?? []); setMeta(res.meta ?? null); })
      .catch((e) => { if (!cancelled) setError(e.message || 'Greška pri učitavanju.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [query.toString()]);

  useEffect(() => {
    const page = params.get('page') ?? '1';
    if (prevPageRef.current === null) { prevPageRef.current = page; return; }
    if (prevPageRef.current !== page) {
      prevPageRef.current = page;
      scrollToResults();
    }
  }, [params]);

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key === 'category') next.delete('group');
    if (key === 'group') next.delete('category');
    if (key !== 'page') next.set('page', '1');
    setParams(next);
  }

  function scrollToResults() {
    const el = resultsRef.current;
    if (!el) return;
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }

  function removeFilter(key: string) {
    if (key === 'q') setQInput('');
    setParam(key, '');
  }

  function clearFilters() { setParams({ sort: 'newest', page: '1' }); setQInput(''); }

  const activeGroup = PLANT_GROUPS.find((g) => g.key === (params.get('group') ?? ''));
  const visibleCategories = activeGroup ? PLANT_CATEGORIES.filter((c) => (activeGroup.slugs as readonly string[]).includes(c.key)) : PLANT_CATEGORIES;
  const activeFilterKeys = ['q', 'category', 'group', 'light', 'minPrice', 'maxPrice', 'inStock'].filter((k) => params.get(k));
  const activeFilters = activeFilterKeys.length;
  const minPrice = params.get('minPrice') ?? '';
  const maxPrice = params.get('maxPrice') ?? '';
  const priceInvalid = minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice);

  const totalResults = meta?.total ?? data.length;
  const currentPage = meta?.page ?? Number(params.get('page') ?? '1');
  const pageSize = meta?.pageSize ?? (data.length || 12);
  const rangeStart = totalResults === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = totalResults === 0 ? 0 : Math.min((currentPage - 1) * pageSize + data.length, totalResults);

  const activeChips = activeFilterKeys.map((key) => {
    const value = params.get(key) ?? '';
    let label = value;
    if (key === 'q') label = `Pretraga: ${value}`;
    if (key === 'category') label = PLANT_CATEGORIES.find((c) => c.key === value)?.label ?? value;
    if (key === 'group') label = PLANT_GROUPS.find((g) => g.key === value)?.label ?? value;
    if (key === 'light') label = LIGHT_REQUIREMENTS.find((l) => l.key === value)?.label ?? value;
    if (key === 'minPrice') label = `Cena od: ${value} RSD`;
    if (key === 'maxPrice') label = `Cena do: ${value} RSD`;
    if (key === 'inStock') label = 'Samo na stanju';
    return { key, label };
  });

  return (
    <>
      <Seo title="Katalog" description="Pregled sadnica i opreme iz rasadnika Zeleni Horizont." path="/katalog" />

      <PageHero image="/images/categories/vocne-sadnice-main.webp" imageAlt="Sadnice u rasadniku" size="default" imagePosition="center 45%" imgClassName="brightness-[0.72] contrast-[1.08] saturate-[0.88]">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]">Katalog</p>
          <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea] [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">Sadnice za voćnjak, vinograd i baštu</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#f0e8da] [text-shadow:0_1px_12px_rgba(0,0,0,0.3)] sm:text-lg">Pregledajte kompletan izbor voćnih sadnica, loznih kalemova i ruža. Pretražujte po nazivu, kategoriji i dostupnosti, i lako pronađite sadnicu koja odgovara vašem prostoru.</p>
          <div className="mt-6 inline-flex items-center rounded-[1rem_0.4rem_1rem_0.4rem] border border-white/20 bg-[#141f18]/45 px-4 py-3 text-sm text-[#f0e8da] shadow-soft backdrop-blur-md">
            <span className="font-semibold text-[#f7f3ea]">{meta?.total ?? data.length}</span>&nbsp;rezultata u ponudi
          </div>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="mb-4 lg:hidden">
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-button border border-border bg-bg-surface/90 px-4 text-sm font-medium text-text-primary shadow-soft transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            aria-expanded={filtersOpen}
            aria-controls="catalog-filters"
            aria-label={activeFilters > 0 ? `Filteri (${activeFilters} aktivna). ${filtersOpen ? 'Sakrij filtere' : 'Prikaži filtere'}` : (filtersOpen ? 'Sakrij filtere' : 'Prikaži filtere')}
          >
            <span className="inline-flex items-center gap-2">
              <span>Filteri</span>
              {activeFilters > 0 && <span className="inline-flex min-w-[1.5rem] items-center justify-center rounded-full bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">{activeFilters}</span>}
            </span>
            <span className="text-text-secondary">{filtersOpen ? 'Sakrij' : 'Prikaži'}</span>
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
          <aside ref={filtersRef} id="catalog-filters" tabIndex={-1} className={`${filtersOpen ? 'block' : 'hidden'} h-fit scroll-mt-24 rounded-[1.75rem_0.75rem_1.75rem_0.75rem] border border-border bg-bg-surface/75 p-5 shadow-soft sm:p-6 lg:sticky lg:top-[8rem] lg:block`}>
            <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-4">
              <div>
                <h2 className="font-heading text-2xl text-text-primary">Suži izbor</h2>
                <p className="mt-1 text-xs text-text-secondary">{activeFilters ? `Aktivno filtera: ${activeFilters}` : 'Podesite kategoriju, cenu i dostupnost'}</p>
              </div>
              <button onClick={clearFilters} className="inline-flex min-h-[44px] cursor-pointer items-center rounded-button border border-border px-3 text-sm text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Resetuj</button>
            </div>

            <div className="mt-5 space-y-5">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-text-primary">Pretraga</span>
                <div className="relative">
                  <input value={qInput} onChange={(e) => setQInput(e.target.value)} placeholder="Srpski ili latinski naziv" className={`ui-control ${qInput ? 'pr-12' : ''}`} />
                  {qInput && (
                    <button
                      type="button"
                      onClick={() => setQInput('')}
                      className="absolute right-1 top-1/2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      aria-label="Obriši pretragu"
                    >
                      <span aria-hidden="true">×</span>
                    </button>
                  )}
                </div>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-text-primary">Grupa</span>
                <select value={params.get('group') ?? ''} onChange={(e) => setParam('group', e.target.value)} className="ui-control">
                  <option value="">Sve grupe</option>
                  {PLANT_GROUPS.map((g) => <option key={g.key} value={g.key}>{g.label}</option>)}
                </select>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-text-primary">Kategorija</span>
                <select value={params.get('category') ?? ''} onChange={(e) => setParam('category', e.target.value)} className="ui-control">
                  <option value="">{activeGroup ? `Sve u grupi: ${activeGroup.label}` : 'Sve kategorije'}</option>
                  {visibleCategories.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-text-primary">Svetlost</span>
                <select value={params.get('light') ?? ''} onChange={(e) => setParam('light', e.target.value)} className="ui-control">
                  <option value="">Sve</option>
                  {LIGHT_REQUIREMENTS.map((l) => <option key={l.key} value={l.key}>{l.label}</option>)}
                </select>
              </label>

              <div>
                <p className="mb-1.5 text-sm font-medium text-text-primary">Raspon cene (RSD)</p>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-sm"><span className="sr-only">Cena od</span><input type="number" min="0" inputMode="numeric" value={minPrice} onChange={(e) => setParam('minPrice', e.target.value)} placeholder="Od" className={`ui-control ${priceInvalid ? 'ui-control-error' : ''}`} /></label>
                  <label className="block text-sm"><span className="sr-only">Cena do</span><input type="number" min="0" inputMode="numeric" value={maxPrice} onChange={(e) => setParam('maxPrice', e.target.value)} placeholder="Do" className={`ui-control ${priceInvalid ? 'ui-control-error' : ''}`} /></label>
                </div>
                <p className="mt-2 text-xs text-text-secondary">Unesite iznos u dinarima (RSD).</p>
                {priceInvalid && <p className="mt-1 text-xs text-danger">Minimalna cena ne može biti veća od maksimalne.</p>}
              </div>

              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-input border border-border/80 bg-bg-secondary/25 px-3 text-sm text-text-primary transition-colors hover:bg-bg-secondary/45">
                <input type="checkbox" checked={params.get('inStock') === 'true'} onChange={(e) => setParam('inStock', e.target.checked ? 'true' : '')} className="h-4 w-4 accent-[#2F5B3A]" />
                Samo na stanju
              </label>
            </div>
          </aside>

          <div className="min-w-0" ref={resultsRef}>
            <div className="mb-6 rounded-[1.25rem_0.5rem_1.25rem_0.5rem] border border-border bg-bg-surface/65 px-4 py-4 shadow-soft sm:px-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-text-secondary" aria-live="polite">
                  {loading ? 'Učitavanje kataloga...' : (
                    <>
                      Prikazano <span className="font-semibold text-text-primary">{rangeStart}-{rangeEnd}</span> od <span className="font-semibold text-text-primary">{totalResults}</span> rezultata
                    </>
                  )}
                </p>
                <label className="flex items-center gap-3 text-sm">
                  <span className="text-text-secondary">Sortiranje</span>
                  <select value={params.get('sort') ?? 'newest'} onChange={(e) => setParam('sort', e.target.value)} className="ui-control w-auto min-w-[11rem] py-2.5">
                    <option value="newest">Najnovije</option>
                    <option value="price_asc">Cena rastuće</option>
                    <option value="price_desc">Cena opadajuće</option>
                    <option value="name_asc">Po nazivu</option>
                  </select>
                </label>
              </div>

              {activeChips.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
                  {activeChips.map((chip) => (
                    <FilterChip key={chip.key} label={chip.label} onRemove={() => removeFilter(chip.key)} />
                  ))}
                  <button type="button" onClick={clearFilters} className="ml-1 inline-flex min-h-[44px] cursor-pointer items-center rounded-button px-2 text-xs font-medium text-brand transition-colors hover:bg-brand/5 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Ukloni sve</button>
                </div>
              )}
            </div>

            {error ? (
              <ErrorState description={error} onRetry={() => setParam('page', params.get('page') ?? '1')} />
            ) : loading ? (
              <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr))]">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-[28rem] rounded-[1.75rem_0.75rem_1.75rem_0.75rem]" />)}</div>
            ) : data.length === 0 ? (
              <EmptyState title="Nema rezultata" description="Pokušajte sa drugim filterima ili pretragom." actionLabel="Resetuj filtere" onAction={clearFilters} />
            ) : (
              <>
                <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr))]">
                  {data.map((p: any, i: number) => (
                    <Reveal key={p.id} delay={(i % 6) * 60}>
                      <ProductCard
                        slug={p.slug}
                        nameSr={p.nameSr}
                        latinName={p.latinName}
                        image={p.images?.[0]?.url}
                        minPriceRsd={p.minPriceRsd}
                        totalStock={p.totalStock ?? 0}
                        categoryName={p.category?.nameSr}
                        lightRequirement={p.lightRequirement}
                      />
                    </Reveal>
                  ))}
                </div>
                {meta && meta.totalPages > 1 && (
                  <div className="mt-10 flex flex-col items-center gap-3">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button disabled={meta.page <= 1} onClick={() => setParam('page', String(meta.page - 1))} className="min-h-[44px] cursor-pointer rounded-button border border-border bg-bg-surface/70 px-4 text-sm font-medium transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40">Prethodna</button>
                      {Array.from({ length: meta.totalPages }, (_, i) => i + 1)
                        .filter((n) => meta.totalPages <= 7 || n === 1 || n === meta.totalPages || Math.abs(n - meta.page) <= 1)
                        .reduce<(number | string)[]>((acc, n, idx, arr) => {
                          if (idx > 0 && n - (arr[idx - 1] as number) > 1) acc.push('...');
                          acc.push(n);
                          return acc;
                        }, [])
                        .map((n, idx) => n === '...' ? (
                          <span key={`dots-${idx}`} className="hidden px-1 text-sm text-text-secondary sm:inline" aria-hidden="true">…</span>
                        ) : (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setParam('page', String(n))}
                            aria-label={`Strana ${n}`}
                            aria-current={meta.page === n ? 'page' : undefined}
                            className={`hidden min-h-[44px] min-w-[44px] cursor-pointer rounded-button border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:inline-flex sm:items-center sm:justify-center ${meta.page === n ? 'border-brand bg-brand text-white' : 'border-border bg-bg-surface/70 text-text-primary hover:bg-bg-secondary'}`}
                          >
                            {n}
                          </button>
                        ))}
                      <button disabled={meta.page >= meta.totalPages} onClick={() => setParam('page', String(meta.page + 1))} className="min-h-[44px] cursor-pointer rounded-button border border-border bg-bg-surface/70 px-4 text-sm font-medium transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40">Sledeća</button>
                    </div>
                    <p className="text-sm text-text-secondary">Strana {meta.page} od {meta.totalPages}</p>
                  </div>
                )}

                <div className="mt-10 rounded-[1.25rem_0.5rem_1.25rem_0.5rem] border border-border/80 bg-bg-secondary/25 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-4">
                  <div>
                    <p className="font-heading text-xl text-text-primary">Ne nalazite ono što tražite?</p>
                    <p className="mt-1 text-sm text-text-secondary">Pošaljite nam upit i pomoći ćemo vam da pronađete sadnicu za vaš prostor.</p>
                  </div>
                  <Link to="/kontakt" className="mt-4 inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-button border border-brand/30 bg-bg-surface px-5 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:mt-0 sm:shrink-0">Pošaljite upit</Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
