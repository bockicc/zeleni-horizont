import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ContactForm } from '../components/forms/ContactForm';
import { siteConfig } from '../data/site';
import { displayValue, isPlaceholder } from '../lib/display';

export function ContactPage() {
  const phone = displayValue(siteConfig.phone, '');
  const email = displayValue(siteConfig.email, '');
  const address = displayValue(siteConfig.address, '');
  const city = displayValue(siteConfig.city, '');
  const hours = displayValue(siteConfig.hours, '');
  const phoneHref = !isPlaceholder(siteConfig.phone) ? siteConfig.phoneHref : '';
  const emailHref = !isPlaceholder(siteConfig.email) ? siteConfig.emailHref : '';
  const location = [address, city].filter(Boolean).join(', ');
  const hasContact = Boolean(phone || email || location || hours);

  return (
    <>
      <Seo title="Kontakt" description="Kontaktirajte Zeleni Horizont za sadnice, konsultacije i uređenje dvorišta." path="/kontakt" />
      <PageHero image="/images/about/rasadnik-rad.webp" imageAlt="Rasadnik Zeleni Horizont" size="default" imagePosition="center 40%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Kontakt</p>
          <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">Razgovarajmo o vašem prostoru</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88 sm:text-lg">Pošaljite upit za sadnice, konsultacije ili uređenje dvorišta. Odgovaramo sa jasnim sledećim koracima i preporukom prilagođenom vašem prostoru.</p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 sm:py-18">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-[2rem_0.75rem_2rem_0.75rem] border border-border bg-bg-surface/75 p-6 shadow-soft sm:p-7">
                <h2 className="font-heading text-3xl text-text-primary">Gde nas možete pronaći</h2>
                {hasContact ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {phone && (
                      <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                        <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Telefon</p>
                        <p className="mt-2">{phoneHref ? <a href={phoneHref} className="cursor-pointer text-sm font-medium text-text-primary transition-colors hover:text-brand">{phone}</a> : <span className="text-sm font-medium text-text-primary">{phone}</span>}</p>
                      </div>
                    )}
                    {email && (
                      <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                        <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Email</p>
                        <p className="mt-2">{emailHref ? <a href={emailHref} className="cursor-pointer text-sm font-medium text-text-primary transition-colors hover:text-brand">{email}</a> : <span className="text-sm font-medium text-text-primary">{email}</span>}</p>
                      </div>
                    )}
                    {location && (
                      <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                        <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Adresa</p>
                        <p className="mt-2 text-sm text-text-primary">{location}</p>
                      </div>
                    )}
                    {hours && (
                      <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                        <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Radno vreme</p>
                        <p className="mt-2 text-sm text-text-primary">{hours}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-6 rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-5">
                    <p className="text-sm leading-relaxed text-text-secondary">Kontakt podaci se trenutno potvrđuju. Pošaljite nam upit preko forme i odgovorićemo vam u najkraćem roku.</p>
                    <a href="#contact-form" className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-button border border-border bg-bg-surface px-4 text-sm font-medium text-brand transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Idi na formu za upit</a>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-[1.75rem_0.75rem_1.75rem_0.75rem] border border-border bg-bg-secondary/35 p-6 shadow-soft sm:p-7">
                <h2 className="font-heading text-3xl text-text-primary">Šta nam pomaže</h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-text-secondary">
                  {['Veličinu ili opis prostora', 'Vrstu sadnica ili usluge koja vas zanima', 'Mesto/opštinu gde se nalazi prostor'].map((item) => (
                    <li key={item} className="flex gap-3 rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/70 bg-bg-surface/60 px-4 py-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <div id="contact-form" className="rounded-[2.25rem_0.75rem_2.25rem_0.75rem] border border-border bg-bg-surface/75 p-6 shadow-soft sm:p-8 scroll-mt-24">
              <h2 className="font-heading text-3xl text-text-primary">Pošaljite poruku</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">Polja označena sa <span className="text-danger">*</span> su obavezna za obradu upita.</p>
              <div className="mt-6 border-t border-border/70 pt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
