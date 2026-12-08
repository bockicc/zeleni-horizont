import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';

export function ThankYouPage() {
  const [params] = useSearchParams();
  const order = params.get('order');

  return (
    <>
      <Seo title="Hvala na porudžbini" description="Potvrda porudžbine - Zeleni Horizont." path="/hvala" noindex />
      <PageHero image="/images/projects/projekat-travnjak.webp" imageAlt="Uređeno dvorište" size="compact" imagePosition="center 50%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Porudžbina primljena</p>
          <h1 className="mt-5 font-heading text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">Hvala na poverenju</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88 sm:text-lg">Vaša porudžbina je uspešno poslata. Kontaktiraćemo vas u vezi sa potvrdom i detaljima dostave.</p>
          {order && (
            <div className="mt-6 inline-flex rounded-[1rem_0.4rem_1rem_0.4rem] border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#dce8cf]/85">Broj porudžbine</p>
                <p className="mt-1 font-heading text-3xl text-[#f7f3ea]">{order}</p>
              </div>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/katalog" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button bg-accent px-7 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover">Nazad na katalog</Link>
            <Link to="/kontakt" className="inline-flex min-h-[50px] cursor-pointer items-center rounded-button border border-white/30 bg-white/8 px-7 text-sm font-medium text-[#f7f3ea] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/14">Kontakt</Link>
          </div>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 sm:py-18">
        <Reveal>
          <div className="max-w-3xl rounded-[2rem_0.75rem_2rem_0.75rem] border border-border bg-bg-surface/75 p-6 shadow-soft sm:p-8">
            <h2 className="font-heading text-3xl text-text-primary">Sledeći koraci</h2>
            <ol className="mt-6 space-y-4">
              {[
                { no: '01', title: 'Potvrda porudžbine', text: 'Pregledaćemo porudžbinu i proveriti dostupnost sadnica.' },
                { no: '02', title: 'Detalji dostave', text: 'Kontaktiraćemo vas sa potvrdom i informacijama o dostavi.' },
                { no: '03', title: 'Realizacija', text: 'Nakon potvrde, pripremamo sadnice za isporuku ili preuzimanje.' },
              ].map((step) => (
                <li key={step.no} className="flex gap-4 border-b border-border/70 pb-4 last:border-b-0 last:pb-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-secondary font-heading text-lg text-brand">{step.no}</span>
                  <div>
                    <p className="font-medium text-text-primary">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-[1rem_0.4rem_1rem_0.4rem] border border-border bg-bg-primary/50 p-4 text-sm leading-relaxed text-text-secondary">
              Ako imate dodatno pitanje, naš tim vam je dostupan preko <Link to="/kontakt" className="cursor-pointer font-medium text-brand hover:underline">kontakt stranice</Link>.
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
