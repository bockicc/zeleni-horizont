import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Lightbox } from '../components/ui/Lightbox';
import { Reveal } from '../components/ui/Reveal';
import { services } from '../data/services';

const steps = [
  { no: '01', title: 'Upoznavanje i obilazak', text: 'Razgovaramo o vašim potrebama, gledamo prostor i beležimo uslove terena, osvetljenost i postojeće elemente.' },
  { no: '02', title: 'Predlog i plan', text: 'Pripremamo predlog sadnje, raspored biljaka i jasne korake realizacije prilagođene prostoru i budžetu.' },
  { no: '03', title: 'Sadnja i izvođenje', text: 'Realizujemo dogovoreno rešenje pažljivo i uredno, uz izbor biljaka i materijala koji odgovaraju terenu.' },
  { no: '04', title: 'Nega i podrška', text: 'Nakon izvođenja dobijate praktične smernice za zalivanje, negu i dalji razvoj zelenih površina.' },
];

const workPhases = [
  { no: '01', title: 'Priprema terena', text: 'Čišćenje i ravnanje površine, priprema podloge i sadnih mesta prema dogovorenom planu.' },
  { no: '02', title: 'Sadnja i ugradnja', text: 'Sadnja biljaka, postavljanje travnjaka ili ugradnja sistema za navodnjavanje, u dogovorenom redosledu.' },
  { no: '03', title: 'Završno uređenje', text: 'Finalno oblikovanje, sređivanje površina i kratke smernice za dalje održavanje.' },
];

const prepItems = [
  { title: 'Lokacija i pristup', text: 'Navedite mesto i kratko opišite pristup terenu (dvorište, voćnjak, poslovni prostor).' },
  { title: 'Površina ili opis prostora', text: 'Okvirna površina ili kratak opis pomaže da bolje razumemo obim posla.' },
  { title: 'Željena usluga', text: 'Napišite da li vam je potrebna sadnja, travnjak, navodnjavanje, projektovanje ili kombinacija.' },
  { title: 'Nekoliko fotografija', text: 'Fotografije trenutnog stanja terena olakšavaju prvi predlog i pripremu konsultacija.' },
];

const faqs = [
  {
    q: 'Da li je potreban obilazak terena pre ponude?',
    a: 'Za većinu radova jeste, jer uslovi terena, osvetljenost i pristup utiču na predlog rešenja. Osnovne informacije možete poslati i preko kontakt forme.',
  },
  {
    q: 'Da li nabavljate i sadnice iz rasadnika?',
    a: 'Da. Sadni materijal biramo prema uslovima prostora, a izbor možete pogledati i u katalogu pre dogovora.',
  },
  {
    q: 'Da li radite samo sadnju ili i kompletnu pripremu?',
    a: 'Može i jedno i drugo. Usluge obuhvataju pripremu terena, sadnju, travnjak, navodnjavanje i planiranje, zavisno od dogovora.',
  },
  {
    q: 'Kako se dogovaramo oko termina i narednih koraka?',
    a: 'Pošaljite upit sa osnovnim informacijama, a zatim dogovaramo konsultacije i redosled radova koji odgovara prostoru i obimu posla.',
  },
];

const projects = [
  { title: 'Porodično dvorište sa travnjakom', type: 'Primer uređenja', description: 'Kombinacija travnjaka, niskog rastinja i staza za svakodnevno uživanje u dvorištu.', images: [{ src: '/images/projects/projekat-travnjak.webp', alt: 'Porodično dvorište sa travnjakom i stazom' }, { src: '/images/projects/projekat-travnjak-2.webp', alt: 'Detalj uređenog travnjaka u dvorištu' }] },
  { title: 'Uređenje ulaza i prilaza', type: 'Primer uređenja', description: 'Raspored sadnica i ozelenjavanje prilaza koji daje uredan prvi utisak.', images: [{ src: '/images/projects/projekat-dvoriste.webp', alt: 'Uređen ulaz i prilaz sa zelenilom' }, { src: '/images/projects/projekat-dvoriste-2.webp', alt: 'Prilaz kući sa uređenim dvorištem' }] },
  { title: 'Sezonska sadnja i osvežavanje', type: 'Primer uređenja', description: 'Sezonske sadnice i dopuna postojećih gredica za svež izgled tokom godine.', images: [{ src: '/images/projects/projekat-navodnjavanje.webp', alt: 'Sezonska sadnja i osvežavanje bašte' }, { src: '/images/projects/projekat-navodnjavanje-2.webp', alt: 'Osvežena zelena površina' }] },
  { title: 'Popunjavanje i obnova voćnjaka', type: 'Primer uređenja', description: 'Dopuna postojeće sadnje voćnim sadnicama i planiranje rasporeda za zdrav rast.', images: [{ src: '/images/projects/projekat-dvoriste-2.webp', alt: 'Voćnjak i zelena površina pored kuće' }, { src: '/images/projects/projekat-travnjak-2.webp', alt: 'Zelenilo i sadnja u dvorištu' }] },
];

type Project = (typeof projects)[number];

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const cover = project.images[0];
  if (!cover) return null;

  return (
    <article className="hover-lift overflow-hidden rounded-[1.75rem_0.75rem_1.75rem_0.75rem] border border-border bg-bg-surface/75 shadow-soft hover:shadow-lift">
      <button type="button" onClick={onOpen} className="group relative block w-full cursor-zoom-in overflow-hidden bg-bg-secondary text-left" aria-label={`Otvori galeriju: ${project.title}`}>
        <img src={cover.src} alt={cover.alt} width="1200" height="900" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1c2a21]/35 to-transparent" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-bg-surface/92 px-3 py-1 text-xs font-medium text-text-primary shadow-soft backdrop-blur-sm">{project.type}</span>
        {project.images.length > 1 && (
          <span className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-[#1c2a21]/45 px-2.5 py-1 text-[11px] font-medium text-[#f7f3ea] backdrop-blur-sm">
            {project.images.length} fotografije
          </span>
        )}
      </button>
      <div className="p-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand">{project.type}</p>
        <h3 className="mt-2 font-heading text-2xl text-text-primary">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{project.description}</p>
        <button type="button" onClick={onOpen} className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
          Otvori galeriju
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
        </button>
      </div>
    </article>
  );
}

export function ServicesPage() {
  const [lightbox, setLightbox] = useState<{ projectIndex: number; imageIndex: number } | null>(null);
  const activeProject = lightbox ? projects[lightbox.projectIndex] : null;

  return (
    <>
      <Seo title="Usluge" description="Usluge projektovanja, sadnje i nege zelenih površina - Zeleni Horizont." path="/usluge" />

      <PageHero image="/images/projects/projekat-travnjak-2.webp" imageAlt="Uređeno dvorište i zelene površine" size="default" imagePosition="center 50%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Usluge</p>
          <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">Planiranje, sadnja i nega zelenih prostora</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88 sm:text-lg">Od prve ideje do realizacije, pomažemo vam da dvorište, voćnjak ili poslovni prostor dobije biljke koje mu zaista odgovaraju.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/kontakt" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover">Zakažite konsultacije</Link>
            <Link to="/katalog" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-white/30 bg-white/8 px-7 text-sm font-medium text-[#f7f3ea] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/14">Pogledaj katalog</Link>
          </div>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 sm:py-28">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/80">Naš pristup</p>
            <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Usluge prilagođene vašem prostoru</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary">Svaka usluga može biti samostalna ili deo šireg plana uređenja dvorišta. Za izbor sadnog materijala pogledajte i naš <Link to="/katalog" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover hover:decoration-brand/60">katalog sadnica</Link>.</p>
          </div>
        </Reveal>
        <div className="mt-14 space-y-6">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={i * 60}>
              <article className="group grid overflow-hidden rounded-[2rem] border border-border bg-bg-surface/70 shadow-soft transition-all duration-300 hover:border-brand/20 hover:shadow-lift lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)]">
                <div className="bg-bg-secondary/50 p-8 sm:p-10 lg:p-12">
                  <span className="font-heading text-6xl text-brand/20 transition-colors group-hover:text-brand/40">0{i + 1}</span>
                  <h3 className="mt-4 font-heading text-3xl text-text-primary sm:text-4xl">{s.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-text-secondary">{s.description}</p>
                </div>
                <div className="p-8 sm:p-10 lg:p-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Šta obuhvata</p>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {s.includes.map((inc) => (
                      <li key={inc} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-col gap-4 rounded-[1.5rem] border border-border bg-bg-secondary/35 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="font-heading text-2xl text-text-primary">Niste sigurni koja usluga vam treba?</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">Pošaljite kratak opis prostora i željeni cilj — predložićemo vam sledeći korak.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/kontakt" className="inline-flex min-h-[48px] cursor-pointer items-center rounded-button bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Pošaljite upit</Link>
              <Link to="/katalog" className="inline-flex min-h-[48px] cursor-pointer items-center rounded-button border border-border bg-bg-surface/70 px-6 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Pogledaj katalog</Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border/70 bg-bg-secondary/30">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <SectionHeading title="Primeri uređenja i radova" description="Nekoliko primera tipova prostora i radova koje planiramo i izvodimo — od travnjaka i prilaza do sadnje i obnove voćnjaka." />
              <p className="text-sm leading-relaxed text-text-secondary lg:pb-1">Kliknite na primer za veći prikaz fotografija.</p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {projects.map((project, projectIndex) => (
              <Reveal key={project.title} delay={projectIndex * 70}>
                <ProjectCard project={project} onOpen={() => setLightbox({ projectIndex, imageIndex: 0 })} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <Reveal>
            <div>
              <SectionHeading title="Šta da pripremite za konsultacije" description="Nekoliko osnovnih informacija dovoljno je za dobar prvi razgovor i predlog narednih koraka." />
              <div className="mt-8 space-y-4">
                {prepItems.map((item, i) => (
                  <div key={item.title} className="flex gap-4 rounded-[1.25rem] border border-border bg-bg-surface/65 p-5 shadow-soft">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 font-heading text-sm text-brand">0{i + 1}</span>
                    <div>
                      <h3 className="font-heading text-xl text-text-primary">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <SectionHeading title="Faze rada na terenu" description="Redosled rada prilagođavamo prostoru i dogovorenoj usluzi, ali okvirni tok najčešće izgleda ovako." />
              <div className="mt-8 grid gap-4">
                {workPhases.map((phase, i) => (
                  <article key={phase.no} className="relative overflow-hidden rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-bg-secondary/35 p-6">
                    <div className="flex items-start gap-4">
                      <span className="font-heading text-3xl leading-none text-brand/70">{phase.no}</span>
                      <div>
                        <h3 className="font-heading text-2xl text-text-primary">{phase.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{phase.text}</p>
                      </div>
                    </div>
                    {i < workPhases.length - 1 && <div className="mt-4 ml-4 h-6 w-px bg-border md:hidden" aria-hidden="true" />}
                  </article>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-text-secondary">Za sadnju voćki, žive ograde ili ukrasnih biljaka, izbor sadnica možete krenuti i preko <Link to="/katalog" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover">kataloga</Link>.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border/70 bg-bg-secondary/30">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <SectionHeading title="Kako izgleda saradnja" description="Jasan tok od prvog razgovora do održavanja, bez komplikovanja." />
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.no} delay={i * 70}>
                <div className="hover-lift relative h-full border border-border bg-bg-surface/65 p-6 shadow-soft hover:shadow-lift" style={{ borderRadius: i % 2 === 0 ? '1.75rem 0.6rem 1.75rem 0.6rem' : '0.6rem 1.75rem 0.6rem 1.75rem' }}>
                  <p className="font-heading text-3xl text-brand/80">{step.no}</p>
                  <h3 className="mt-4 font-heading text-2xl text-text-primary">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-14">
            <div>
              <SectionHeading title="Česta pitanja o uslugama" description="Kratki odgovori na pitanja koja najčešće dobijemo pre dogovora." />
              <p className="mt-6 text-sm leading-relaxed text-text-secondary">Za detalje oko sadnica i dostupnosti, pogledajte <Link to="/katalog" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover">katalog</Link> ili nas <Link to="/kontakt" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover">kontaktirajte</Link>.</p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.q} className="group rounded-[1.25rem] border border-border bg-bg-surface/70 p-5 shadow-soft">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-heading text-xl text-text-primary marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-bg-secondary/60 text-text-secondary transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 pr-10 text-sm leading-relaxed text-text-secondary">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-bg-deep text-text-inverse">
        <img src="/images/projects/projekat-dvoriste.webp" alt="" aria-hidden="true" width="1600" height="1067" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-deep via-bg-deep/92 to-bg-deep/75" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] gap-8 px-4 py-16 sm:px-6 lg:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">Zakažite konsultacije</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-inverse/78">Pošaljite osnovne informacije o prostoru i vrsti usluge, a mi ćemo vam predložiti sledeće korake i mogući pravac realizacije.</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex flex-wrap gap-3 lg:pb-1">
              <Link to="/kontakt" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover">Idi na kontakt formu</Link>
              <Link to="/katalog" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-white/25 bg-white/5 px-7 text-sm font-medium text-text-inverse transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10">Pogledaj katalog</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Lightbox
        open={!!activeProject}
        images={activeProject?.images}
        index={lightbox?.imageIndex ?? 0}
        onIndexChange={(imageIndex) => setLightbox((prev) => (prev ? { ...prev, imageIndex } : prev))}
        onClose={() => setLightbox(null)}
        title={activeProject?.title}
      />
    </>
  );
}
