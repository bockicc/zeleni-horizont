import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';

export function NotFoundPage() {
  return (
    <>
      <Seo title="Stranica nije pronađena" description="Tražena stranica ne postoji." path="/404" noindex />
      <PageHero image="/images/projects/projekat-dvoriste-2.webp" imageAlt="Zeleni prostor" size="compact" imagePosition="center 55%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Greška 404</p>
          <h1 className="mt-5 font-heading text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">Stranica nije pronađena</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88 sm:text-lg">Link koji ste otvorili možda više nije aktivan ili je adresa pogrešno uneta. Možete se vratiti na početnu stranu ili nastaviti ka katalogu.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover">Početna</Link>
            <Link to="/katalog" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-white/30 bg-white/8 px-7 text-sm font-medium text-[#f7f3ea] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/14">Katalog</Link>
            <Link to="/kontakt" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-white/30 bg-white/8 px-7 text-sm font-medium text-[#f7f3ea] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/14">Kontakt</Link>
          </div>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 sm:py-18">
        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { to: '/katalog', label: 'Pregledaj sadnice', desc: 'Voćne sadnice, lozni kalemovi i ruže.' },
              { to: '/usluge', label: 'Naše usluge', desc: 'Konsultacije, sadnja i uređenje prostora.' },
              { to: '/kontakt', label: 'Pošalji upit', desc: 'Pomoći ćemo vam da pronađete pravi izbor.' },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="hover-lift group cursor-pointer rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-bg-surface/75 p-6 shadow-soft hover:border-brand/20 hover:shadow-lift">
                <p className="font-heading text-2xl text-text-primary transition-colors group-hover:text-brand">{item.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.desc}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
