import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PLANT_GROUPS } from '@zeleni-horizont/shared';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { GrowLine } from '../components/ui/GrowLine';
import { ProductCard } from '../components/catalog/ProductCard';
import { Skeleton } from '../components/ui/Skeleton';
import { api } from '../lib/api';
import { faqItems } from '../data/faq';
import { services } from '../data/services';

const homeGroups = [
  {
    ...PLANT_GROUPS.find((g) => g.key === 'vocne-sadnice')!,
    note: 'Jabuke, šljive, trešnje i još mnogo toga za voćnjak pun ploda.',
    image: '/images/categories/vocne-sadnice-main.webp',
  },
  {
    ...PLANT_GROUPS.find((g) => g.key === 'sadnice-ruza')!,
    note: 'Čajevke, puzavice i stablašice za baštu koja cveta.',
    image: '/images/categories/sadnice-ruza-main.webp',
  },
  {
    ...PLANT_GROUPS.find((g) => g.key === 'lozni-kalem')!,
    note: 'Proverene vinske i stone sorte za vinograd i dvorište.',
    image: '/images/categories/lozni-kalem-main.webp',
  },
];

const whyUs = [
  { title: 'Odabir za naše uslove', description: 'Sadnice biramo prema klimi, zemljištu i realnim uslovima u kojima će rasti i razvijati se.' },
  { title: 'Stručno vođenje', description: 'Preporuka sadnje i nege prilagođena je vašem prostoru, iskustvu i cilju koji želite da postignete.' },
  { title: 'Zdrave i negovane sadnice', description: 'Biljke su pažljivo odabrane i pripremljene za sadnju, sa jasnim poreklom i kvalitetom.' },
  { title: 'Podrška posle sadnje', description: 'Tu smo i nakon kupovine - za pitanja, savete o nezi i plan sledećih koraka u dvorištu.' },
];

export function HomePage() {
  const [featured, setFeatured] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api<any>('/plants/featured?limit=4');
        let items = res.data ?? [];
        if (items.length === 0) {
          const fallback = await api<any>('/plants?page=1&limit=4&sort=newest&inStock=true');
          items = fallback.data ?? [];
        }
        if (items.length === 0) {
          const fallbackAny = await api<any>('/plants?page=1&limit=4&sort=newest');
          items = fallbackAny.data ?? [];
        }
        if (!cancelled) setFeatured(items);
      } catch {
        if (!cancelled) setFeatured([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <Seo title="Početna" description="Zeleni Horizont - rasadnik sadnica i studio za pejzažnu arhitekturu. Kvalitetne sadnice voća, ruža i loznih kalemova." path="/" />

      <PageHero image="/images/hero/Willow-Creek-Container-Nursery.jpg" imageAlt="Rasadnik sadnica" size="home" imagePosition="center 55%" wide imgClassName="brightness-[0.84] contrast-[1.08] saturate-[0.9]" parallax>
        <div className="hero-enter flex w-full flex-col justify-end gap-12 lg:gap-16">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#dce8cf]/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.25)]">Rasadnik &amp; pejzažna arhitektura</p>
            <h1 className="mt-6 max-w-[12ch] font-heading text-[clamp(3.4rem,8.5vw,8rem)] leading-[0.88] tracking-[-0.04em] text-[#f7f3ea] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]">
              Zasadi <span className="text-[#c9dba8]">budućnost.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#efe6d6]/92 sm:text-xl [text-shadow:0_1px_14px_rgba(0,0,0,0.24)]">
              Kvalitetne sadnice voća, ruža i loznih kalemova za baštu, dvorište i vinograd. Stručno vođenje od izbora do prve berbe.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 sm:gap-5">
              <Link to="/katalog" className="inline-flex min-h-[56px] cursor-pointer items-center rounded-button bg-accent px-9 text-sm font-semibold tracking-wide text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c2a21]">
                Pogledaj katalog
              </Link>
              <Link to="/kontakt" className="inline-flex min-h-[56px] cursor-pointer items-center rounded-button border border-white/40 bg-[#141f18]/35 px-9 text-sm font-semibold tracking-wide text-[#f7f3ea] shadow-[0_4px_24px_rgba(0,0,0,0.12)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#141f18]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c2a21]">
                Zakaži konsultacije
              </Link>
            </div>
          </div>

          <div className="w-full rounded-[2rem_0.75rem_2rem_0.75rem] border border-white/18 bg-[#141f18]/62 p-6 shadow-[0_20px_56px_rgba(0,0,0,0.24)] backdrop-blur-md sm:p-8 lg:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#dce8cf]/90">Zašto Zeleni Horizont</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8 lg:gap-10">
              {[
                { value: 'Voćnjak', label: 'Sortimenti prilagođeni našem podneblju.' },
                { value: 'Bašta', label: 'Ruže, ukrasno bilje i kompozicije.' },
                { value: 'Vinograd', label: 'Provereni lozni kalemovi i savet.' },
              ].map((item, i) => (
                <div key={item.value} className="flex gap-4 border-t border-white/14 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0 first:border-0 first:pl-0 first:pt-0">
                  <span className="font-heading text-3xl leading-none text-[#c9dba8] sm:text-4xl">0{i + 1}</span>
                  <div>
                    <p className="text-base font-medium text-[#f7f3ea]">{item.value}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#efe6d6]/82">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageHero>

      <section className="border-b border-border/70 bg-bg-surface/40">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <GrowLine className="mb-10 sm:mb-12" />
          <div className="grid gap-12 lg:grid-cols-[0.3fr_0.7fr] lg:gap-16">
            <Reveal delay={120}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">O nama u kratko</p>
                <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Pouzdan partner za vaš zeleni prostor</h2>
                <p className="mt-5 text-base leading-relaxed text-text-secondary">Spoj znanja o biljkama, razumevanja prostora i posvećenosti svakom klijentu.</p>
              </div>
            </Reveal>
            <div className="grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border sm:grid-cols-2">
              {whyUs.map((item, i) => (
                <Reveal key={item.title} delay={180 + i * 80}>
                  <div className="h-full bg-bg-surface/90 p-8">
                    <span className="text-xs font-semibold tracking-[0.2em] text-brand/70">0{i + 1}</span>
                    <h3 className="mt-4 font-heading text-2xl text-text-primary">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Kategorije</p>
              <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Tri pravca, jedan standard</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Link to="/katalog" className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover">
              Ceo katalog <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {homeGroups.map((group, i) => (
            <Reveal key={group.key} delay={i * 100}>
              <Link
                to={`/katalog?group=${group.key}`}
                className="group relative flex min-h-[420px] cursor-pointer flex-col justify-end overflow-hidden rounded-[2rem] border border-border/40 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift lg:min-h-[520px]"
              >
                <img src={group.image} alt={group.label} width="800" height="1067" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141f18]/90 via-[#141f18]/25 to-transparent" aria-hidden="true" />
                <div className="relative p-8 sm:p-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#dce8cf]/80">Kolekcija</p>
                  <h3 className="mt-4 font-heading text-4xl leading-[1.05] text-[#f7f3ea] sm:text-5xl">{group.label}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#efe6d6]/85">{group.note}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#dce8cf]">
                    Istraži <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-bg-surface/35 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Pronađite po uslovima</p>
              <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Izbor sadnica prema prostoru i potrebama</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary">
                Krenite od uslova koje imate u dvorištu ili od načina kupovine koji vam odgovara. Filteri kataloga pomoći će vam da brže suzite izbor.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: 'Za sunčane položaje',
                description: 'Sadnice koje dobro podnose više svetlosti tokom dana.',
                href: '/katalog?light=full_sun',
                meta: 'Filter: puno sunce',
              },
              {
                title: 'Za delimičnu senku',
                description: 'Biljke pogodne za prostore sa blažom svetlošću.',
                href: '/katalog?light=partial_shade',
                meta: 'Filter: delimična senka',
              },
              {
                title: 'Dostupno sada',
                description: 'Pregled sadnica koje su trenutno na stanju u katalogu.',
                href: '/katalog?inStock=true&sort=newest',
                meta: 'Filter: na stanju',
              },
              {
                title: 'Najnovije u ponudi',
                description: 'Brz pregled najskorije dodatih sadnica u katalogu.',
                href: '/katalog?sort=newest',
                meta: 'Sortiranje: najnovije',
              },
            ].map((item, i) => (
              <Reveal key={item.href} delay={i * 70}>
                <Link
                  to={item.href}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-border bg-bg-surface/80 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transform-none"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand/90">{item.meta}</p>
                  <h3 className="mt-4 font-heading text-3xl leading-tight text-text-primary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{item.description}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Otvori katalog
                    <span className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-bg-secondary/30 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Izdvojeno</p>
                <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Sadnice spremne za sadnju</h2>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Link to="/katalog" className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover">
                Svi proizvodi <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
          {loading ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-[28rem] rounded-[1.5rem]" />)}</div>
          ) : featured.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <ProductCard slug={p.slug} nameSr={p.nameSr} latinName={p.latinName} image={p.images?.[0]?.url} minPriceRsd={p.minPriceRsd} totalStock={p.totalStock ?? 0} categoryName={p.category?.nameSr} lightRequirement={p.lightRequirement} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-12">
              <Reveal>
                <div className="rounded-[2rem] border border-border bg-bg-surface/70 p-6 shadow-soft sm:p-8 lg:p-10">
                  <div className="max-w-3xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Brzi putevi do kataloga</p>
                    <h3 className="mt-3 font-heading text-3xl text-text-primary sm:text-4xl">Pronađite sadnicu na svoj način</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                      Trenutno nema izdvojenih sadnica za prikaz, ali katalog je uvek dostupan. Izaberite pregled koji vam najviše odgovara ili nam pošaljite upit za preporuku.
                    </p>
                  </div>

                  <div className="mt-8 grid gap-4 md:grid-cols-3">
                    {[
                      {
                        title: 'Dostupno sada',
                        description: 'Pogledajte sadnice koje su trenutno na stanju i spremne za porudžbinu.',
                        href: '/katalog?inStock=true&sort=newest',
                        cta: 'Prikaži dostupno',
                      },
                      {
                        title: 'Najnovije sadnice',
                        description: 'Pregledajte najskorije dodate biljke u ponudi i otkrijte nove opcije za vaš prostor.',
                        href: '/katalog?sort=newest',
                        cta: 'Pogledaj najnovije',
                      },
                      {
                        title: 'Pregled po ceni',
                        description: 'Upoznajte ponudu kroz pregled po ceni i lakše uporedite sadnice koje razmatrate.',
                        href: '/katalog?sort=price_asc',
                        cta: 'Sortiraj po ceni',
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="group flex h-full flex-col rounded-[1.5rem] border border-border bg-bg-primary/55 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:bg-bg-surface hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        <p className="font-heading text-2xl text-text-primary">{item.title}</p>
                        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{item.description}</p>
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                          {item.cta}
                          <span className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true">→</span>
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border/70 pt-6">
                    <Link to="/kontakt" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transform-none">
                      Zatraži preporuku
                    </Link>
                    <Link to="/katalog" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-border bg-bg-surface px-7 text-sm font-semibold text-text-primary transition-all duration-300 hover:border-brand/30 hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                      Otvori ceo katalog
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      <section className="bg-bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.34fr_0.66fr] lg:items-end">
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Iz naših projekata</p>
                <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Zeleni prostori u praksi</h2>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <p className="max-w-2xl text-base leading-relaxed text-text-secondary">
                Od sadnje i travnjaka do navodnjavanja, svaki projekat je prilika da prostor dobije prave biljke i uredan, dugotrajan raspored. Pogledajte deo radova iz naše prakse.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <Link to="/usluge" className="group relative block min-h-[360px] overflow-hidden rounded-[2rem] border border-border/60 shadow-soft sm:min-h-[460px] lg:min-h-[560px]">
                <img src="/images/projects/projekat-dvoriste.webp" alt="Uređeno dvorište sa zelenim površinama" width="1600" height="1067" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141f18]/78 via-[#141f18]/18 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dce8cf]/90">Dvorište i sadnja</p>
                  <p className="mt-3 max-w-xl font-heading text-3xl leading-tight text-[#f7f3ea] sm:text-4xl">Prostor oblikovan prema načinu korišćenja i biljkama koje mu odgovaraju.</p>
                </div>
              </Link>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {[
                { src: '/images/projects/projekat-travnjak.webp', alt: 'Postavljen travnjak u zelenom prostoru', label: 'Travnjaci', text: 'Priprema terena i postavljanje travnjaka.' },
                { src: '/images/projects/projekat-navodnjavanje.webp', alt: 'Sistem za navodnjavanje zelenih površina', label: 'Navodnjavanje', text: 'Rešenja za redovno i efikasno zalivanje.' },
              ].map((item, i) => (
                <Reveal key={item.src} delay={i * 90}>
                  <Link to="/usluge" className="group relative block min-h-[240px] overflow-hidden rounded-[1.75rem] border border-border/60 shadow-soft sm:min-h-[260px] lg:min-h-[270px]">
                    <img src={item.src} alt={item.alt} width="1200" height="800" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141f18]/75 via-[#141f18]/15 to-transparent" aria-hidden="true" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#dce8cf]/90">{item.label}</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#efe6d6]/90">{item.text}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/usluge" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-border bg-bg-surface px-7 text-sm font-semibold text-text-primary transition-all duration-300 hover:border-brand/30 hover:bg-bg-secondary">
                Pogledajte usluge
              </Link>
              <Link to="/kontakt" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transform-none">
                Razgovarajmo o projektu
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.38fr_0.62fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Usluge</p>
              <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Više od rasadnika</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">Od ideje i plana do sadnje i održavanja - pomažemo vam da prostor dobije prave biljke, dobar raspored i negu koja traje.</p>
              <div className="mt-8 rounded-[1.5rem] border border-brand/15 bg-bg-secondary/40 p-5">
                <p className="text-sm font-medium text-text-primary">Treba vam smernica pre sadnje?</p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">Pošaljite upit i zajedno ćemo odabrati rešenje prilagođeno vašem prostoru.</p>
              </div>
              <Link to="/usluge" className="mt-8 inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-border bg-bg-surface px-7 text-sm font-semibold text-text-primary transition-all duration-300 hover:border-brand/30 hover:bg-bg-secondary">
                Sve usluge
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.key} delay={i * 80}>
                <article className="group flex h-full flex-col rounded-[2rem] border border-border bg-bg-surface/70 p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:bg-bg-surface hover:shadow-soft">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-bg-secondary font-heading text-lg text-brand">{i + 1}</span>
                  <h3 className="mt-5 font-heading text-2xl leading-tight text-text-primary">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{s.description}</p>
                  <div className="mt-5 border-t border-border/70 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand/90">Obuhvata</p>
                    <ul className="mt-3 space-y-2">
                      {s.includes.slice(0, 2).map((inc) => (
                        <li key={inc} className="flex gap-2.5 text-sm leading-relaxed text-text-secondary">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-bg-secondary/25 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Kako sarađujemo</p>
              <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Tri koraka do uređenog zelenog prostora</h2>
              <p className="mt-5 text-base leading-relaxed text-text-secondary">Jednostavan proces, od prvog razgovora do sadnica koje se dobro uklapaju u vaš prostor.</p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              { title: 'Razgovor i izbor', description: 'Slušamo vaše potrebe, gledamo uslove prostora i pomažemo vam da odaberete sadnice ili uslugu koja vam najviše odgovara.' },
              { title: 'Plan i priprema', description: 'Pripremamo predlog, plan sadnje ili smernice za realizaciju, prilagođene terenu, osvetljenju i načinu održavanja.' },
              { title: 'Sadnja i podrška', description: 'Nakon izbora ili realizacije, dobijate jasne smernice za negu i podršku za naredne korake u dvorištu.' },
            ].map((step, i) => (
              <Reveal key={step.title} delay={i * 90}>
                <article className="relative h-full rounded-[2rem] border border-border bg-bg-surface/75 p-8 shadow-soft">
                  <span className="font-heading text-5xl leading-none text-brand/20">0{i + 1}</span>
                  <h3 className="mt-5 font-heading text-2xl text-text-primary">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <img src="/images/about/dvoriste-zelenilo.webp" alt="Zeleno dvorište sa pažljivo uređenim biljkama" width="1600" height="1067" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[center_45%] brightness-[0.42] contrast-[1.1] saturate-[0.8]" />
        <div className="absolute inset-0 bg-[#141f18]/48" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141f18]/96 via-[#141f18]/78 to-[#141f18]/28" aria-hidden="true" />
        <div className="absolute inset-y-0 left-0 w-full max-w-5xl bg-gradient-to-r from-[#141f18]/40 via-[#141f18]/12 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141f18]/44 via-transparent to-[#141f18]/24" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]">Rasadnik u praksi</p>
              <h2 className="mt-5 font-heading text-4xl leading-[1.02] tracking-[-0.02em] text-[#f7f3ea] [text-shadow:0_2px_24px_rgba(0,0,0,0.4)] sm:text-5xl lg:text-6xl">Od prve sadnice do prostora koji raste uz vas</h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#f7f3ea] [text-shadow:0_1px_14px_rgba(0,0,0,0.35)] sm:text-lg">
                Bilo da birate sadnice za baštu, voćnjak ili vinograd, važno nam je da dobijete biljku koja odgovara vašem prostoru i jasne smernice za dalju negu.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/o-nama" className="inline-flex min-h-[52px] cursor-pointer items-center rounded-button border border-white/35 bg-white/10 px-7 text-sm font-semibold text-[#f7f3ea] backdrop-blur-sm transition-all duration-300 hover:bg-white/16 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c2a21]">
                  Upoznajte nas
                </Link>
                <Link to="/kontakt" className="inline-flex min-h-[52px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c2a21] motion-reduce:transform-none">
                  Pošaljite upit
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border/70 bg-bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.35fr_0.65fr]">
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/90">Pitanja</p>
                <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Često postavljana pitanja</h2>
              </div>
            </Reveal>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <Reveal key={item.question} delay={i * 60}>
                  <details className="group rounded-[1.5rem] border border-border bg-bg-surface/80 shadow-soft open:border-brand/30">
                    <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-heading text-xl text-text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-bg-secondary text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="px-6 pb-6 text-sm leading-relaxed text-text-secondary">{item.answer}</div>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src="/images/projects/projekat-dvoriste.webp" alt="" aria-hidden="true" width="1600" height="1067" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover brightness-[0.52] contrast-[1.1] saturate-[0.84]" />
        <div className="absolute inset-0 bg-[#141f18]/58" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141f18]/98 via-[#141f18]/78 to-[#141f18]/30" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141f18]/62 via-transparent to-[#141f18]/32" aria-hidden="true" />
        <div className="absolute inset-y-0 left-0 w-full max-w-4xl bg-gradient-to-r from-[#141f18]/55 via-[#141f18]/20 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8 sm:py-32 lg:py-40">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#dce8cf] [text-shadow:0_1px_14px_rgba(0,0,0,0.4)]">Sledeći korak</p>
              <h2 className="mt-6 max-w-[14ch] font-heading text-4xl leading-[0.92] tracking-[-0.02em] text-[#fdfbf7] [text-shadow:0_4px_30px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl xl:text-7xl">Spremni da zasadite nešto lepo?</h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-[#f0e8da] [text-shadow:0_2px_12px_rgba(0,0,0,0.35)] sm:text-lg">Pregledajte katalog ili nam pošaljite upit. Rado ćemo vam pomoći da izaberete prave sadnice za vaš prostor.</p>
              <div className="mt-10 flex flex-wrap gap-4 sm:gap-5">
                <Link to="/katalog" className="inline-flex min-h-[58px] cursor-pointer items-center justify-center rounded-button bg-[#d4684a] px-9 text-sm font-bold tracking-wide text-white shadow-[0_14px_36px_rgba(212,104,74,0.42)] ring-1 ring-[#e07a5f]/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#de7456] hover:shadow-[0_18px_44px_rgba(212,104,74,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c2a21] motion-reduce:transform-none motion-reduce:transition-none">
                  Pregledaj katalog
                </Link>
                <Link to="/kontakt" className="inline-flex min-h-[58px] cursor-pointer items-center justify-center rounded-button border-2 border-white/60 bg-[#f7f3ea]/12 px-9 text-sm font-bold tracking-wide text-white shadow-[0_10px_28px_rgba(0,0,0,0.2)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/85 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c2a21] motion-reduce:transform-none motion-reduce:transition-none">
                  Pošalji upit
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
