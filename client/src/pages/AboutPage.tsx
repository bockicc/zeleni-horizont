import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

const values = [
  { title: 'Pažljiv odabir sadnica', text: 'Svaku biljku biramo prema uslovima prostora, sezoni i dugoročnom razvoju, kako bi imala dobru osnovu za rast.' },
  { title: 'Savet prilagođen terenu', text: 'Preporuke zasnivamo na stvarnim uslovima — zemljištu, osvetljenju, vetru, vlazi i načinu na koji koristite prostor.' },
  { title: 'Jasna saradnja', text: 'Bilo da birate jednu sadnicu ili planirate veće uređenje, komunikacija i dogovor ostaju jasni u svakom koraku.' },
];

const startSteps = [
  { no: '01', title: 'Izaberite sadnice u katalogu', text: 'Pregledajte ponudu i izdvojite biljke koje odgovaraju vašem prostoru i planu.', href: '/katalog', linkLabel: 'Otvori katalog' },
  { no: '02', title: 'Pošaljite upit i fotografije', text: 'Opišite lokaciju, prostor i cilj. Nekoliko fotografija terena pomaže da damo precizniji savet.', href: '/kontakt', linkLabel: 'Pošalji upit' },
  { no: '03', title: 'Dogovorite savet ili realizaciju', text: 'Na osnovu upita dogovaramo sledeće korake — od izbora sadnica do sadnje i uređenja.', href: '/usluge', linkLabel: 'Pogledaj usluge' },
];

const quickLinks = [
  { title: 'Katalog sadnica', text: 'Voćne i ukrasne sadnice za dvorište, voćnjak i zelene površine.', href: '/katalog', cta: 'Pregledaj katalog' },
  { title: 'Usluge i realizacija', text: 'Projektovanje, sadnja, travnjaci i navodnjavanje prilagođeni vašem prostoru.', href: '/usluge', cta: 'Pogledaj usluge' },
  { title: 'Savet i kontakt', text: 'Pošaljite pitanje ili opis prostora i dobićete jasan predlog narednog koraka.', href: '/kontakt', cta: 'Kontaktirajte nas' },
];

export function AboutPage() {
  return (
    <>
      <Seo title="O nama" description="Saznajte više o rasadniku Zeleni Horizont, našem pristupu i načinu saradnje." path="/o-nama" />

      <PageHero image="/images/about/dvoriste-zelenilo.webp" imageAlt="Zeleno dvorište" size="default" imagePosition="center 45%">
        <div className="hero-enter max-w-3xl">
          <p className="inline-flex w-fit items-center rounded-full border border-white/15 bg-[#182419]/35 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#e6efd8] backdrop-blur-sm [text-shadow:0_1px_10px_rgba(0,0,0,0.28)]">O nama</p>
          <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea] [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">Rasadnik koji spaja znanje i pažnju</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#f3ede2] [text-shadow:0_1px_14px_rgba(0,0,0,0.35)] sm:text-lg">Iza Zeleni Horizonta stoji pristup koji počinje razumevanjem prostora — od izbora sadnice do sadnje i dugoročnog razvoja zelenila.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { value: 'Pažljiv', label: 'odabir sadnica' },
              { value: 'Jasan', label: 'savet i plan' },
              { value: 'Dugoročan', label: 'pogled na prostor' },
            ].map((item) => (
              <div key={item.label} className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-white/18 bg-[#182419]/58 px-4 py-3.5 shadow-[0_6px_18px_rgba(0,0,0,0.16)] backdrop-blur-md">
                <p className="font-heading text-xl leading-none text-[#eef4e3] [text-shadow:0_1px_8px_rgba(0,0,0,0.22)]">{item.value}</p>
                <p className="mt-1.5 text-sm leading-snug text-[#f3ede2]/92">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <Reveal>
            <div className="overflow-hidden rounded-[2.25rem_0.75rem_2.25rem_0.75rem] border border-border bg-bg-secondary shadow-soft">
              <img src="/images/about/rasadnik-rad.webp" alt="Rad u rasadniku Zeleni Horizont" width="1200" height="900" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <SectionHeading title="Rasadnik nastao iz ljubavi prema biljkama" />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                <p>Zeleni Horizont spaja pažljiv odabir sadnica, poznavanje biljaka i praktično iskustvo na terenu. Verujemo da lepo dvorište ne počinje sadnjom, već razumevanjem prostora.</p>
                <p>Zato pristupamo pojedinačno — bilo da birate jednu sadnicu, planirate voćnjak ili želite novo pejzažno rešenje. Cilj je da biljke koje odaberete imaju dobar početak i dugoročnu vrednost u vašem prostoru.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/katalog" className="inline-flex min-h-[48px] cursor-pointer items-center rounded-button border border-border bg-bg-surface/70 px-6 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Pogledaj katalog</Link>
                <Link to="/usluge" className="inline-flex min-h-[48px] cursor-pointer items-center rounded-button border border-border bg-bg-surface/70 px-6 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Pogledaj usluge</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border/70 bg-bg-secondary/30">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <SectionHeading title="Ono u šta verujemo" description="Principi koji vode naš rad sa biljkama, prostorom i ljudima." />
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <article className="hover-lift h-full border border-border bg-bg-surface/70 p-6 shadow-soft hover:border-brand/20 hover:shadow-lift sm:p-7" style={{ borderRadius: i % 2 === 0 ? '1.75rem 0.6rem 1.75rem 0.6rem' : '0.6rem 1.75rem 0.6rem 1.75rem' }}>
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">0{i + 1}</p>
                  <h3 className="mt-4 font-heading text-2xl text-text-primary">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading title="Kako možete da počnete" description="Tri jednostavna koraka od prve ideje do dogovora." />
            <p className="text-sm leading-relaxed text-text-secondary lg:pb-1">Za brži dogovor pripremite lokaciju, kratak opis prostora i nekoliko fotografija terena.</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {startSteps.map((step, i) => (
            <Reveal key={step.no} delay={i * 70}>
              <article className="hover-lift h-full rounded-[1.5rem] border border-border bg-bg-surface/70 p-6 shadow-soft hover:shadow-lift">
                <p className="font-heading text-3xl text-brand/80">{step.no}</p>
                <h3 className="mt-4 font-heading text-2xl text-text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{step.text}</p>
                <Link to={step.href} className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                  {step.linkLabel}
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {quickLinks.map((item, i) => (
            <Reveal key={item.href} delay={i * 70}>
              <article className="h-full rounded-[1.25rem] border border-border bg-bg-secondary/35 p-6">
                <h3 className="font-heading text-2xl text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.text}</p>
                <Link to={item.href} className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-button border border-border bg-bg-surface/70 px-5 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                  {item.cta}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-bg-deep text-text-inverse">
        <img src="/images/projects/projekat-travnjak-2.webp" alt="" aria-hidden="true" width="1600" height="1067" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-deep via-bg-deep/92 to-bg-deep/75" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] gap-8 px-4 py-16 sm:px-6 lg:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">Spremni za sledeći korak?</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-inverse/78">Pregledajte sadnice, pogledajte usluge ili nam pošaljite kratak opis prostora — odgovorićemo sa jasnim predlogom.</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex flex-wrap gap-3 lg:pb-1">
              <Link to="/kontakt" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover">Pošaljite upit</Link>
              <Link to="/katalog" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-white/25 bg-white/5 px-7 text-sm font-medium text-text-inverse transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10">Pregledajte katalog</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}