import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';

export function TermsPage() {
  return (
    <>
      <Seo title="Uslovi korišćenja" description="Uslovi korišćenja i kupovine Zeleni Horizont." path="/uslovi-koriscenja" />
      <PageHero image="/images/projects/projekat-navodnjavanje.webp" imageAlt="Zelene površine" size="compact" imagePosition="center 45%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Pravne informacije</p>
          <h1 className="mt-5 font-heading text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">Uslovi korišćenja</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88 sm:text-lg">Osnovna pravila za korišćenje sajta, porudžbine, cene, dostavu i reklamacije.</p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 sm:py-18">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <Reveal>
            <article className="rounded-[2rem_0.75rem_2rem_0.75rem] border border-border bg-bg-surface/75 p-6 shadow-soft sm:p-8">
              <div className="space-y-10 text-sm leading-relaxed text-text-secondary sm:text-base">
                <p className="max-w-3xl">Informacije na ovoj stranici su informativne i biće dopunjene pre zvaničnog lansiranja.</p>
                <div className="border-t border-border/70 pt-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">01</p>
                  <h2 className="mt-2 font-heading text-3xl text-text-primary">Porudžbine i dostupnost</h2>
                  <p className="mt-4 max-w-3xl">Porudžbina se smatra prihvaćenom nakon potvrde od strane Zeleni Horizont tima. Dostupnost sadnica zavisi od stanja zaliha i sezone.</p>
                </div>
                <div className="border-t border-border/70 pt-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">02</p>
                  <h2 className="mt-2 font-heading text-3xl text-text-primary">Cene i dostava</h2>
                  <p className="mt-4 max-w-3xl">Cene su izražene u RSD. Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica.</p>
                </div>
                <div className="border-t border-border/70 pt-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">03</p>
                  <h2 className="mt-2 font-heading text-3xl text-text-primary">Reklamacije</h2>
                  <p className="mt-4 max-w-3xl">Za informacije o reklamacijama i povraćaju, kontaktirajte nas pre ili nakon porudžbine putem kontakt stranice.</p>
                </div>
              </div>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <aside className="h-fit rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-bg-secondary/35 p-5 shadow-soft lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Sažetak</p>
              <ul className="mt-4 space-y-3 text-sm text-text-secondary">
                {['Porudžbina se potvrđuje nakon provere dostupnosti.', 'Cena dostave se potvrđuje pre slanja.', 'Za reklamacije nas kontaktirajte putem kontakt stranice.'].map((item) => (
                  <li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border/70 pt-4 text-xs text-text-secondary">Poslednje ažuriranje: biće objavljeno pre zvaničnog lansiranja.</p>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
