import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';

export function PrivacyPolicyPage() {
  return (
    <>
      <Seo title="Politika privatnosti" description="Politika privatnosti Zeleni Horizont." path="/politika-privatnosti" />
      <PageHero image="/images/projects/projekat-dvoriste.webp" imageAlt="Zeleno dvorište" size="compact" imagePosition="center 45%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Pravne informacije</p>
          <h1 className="mt-5 font-heading text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">Politika privatnosti</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88 sm:text-lg">Kako prikupljamo, koristimo i čuvamo podatke koje nam ostavljate putem sajta i upita.</p>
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
                  <h2 className="mt-2 font-heading text-3xl text-text-primary">Koje podatke prikupljamo</h2>
                  <p className="mt-4 max-w-3xl">Prikupljamo podatke koje dobrovoljno ostavljate kroz kontakt formu, upit za konsultacije ili porudžbinu: ime, telefon, email, adresu, mesto i sadržaj poruke.</p>
                </div>
                <div className="border-t border-border/70 pt-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">02</p>
                  <h2 className="mt-2 font-heading text-3xl text-text-primary">Kako koristimo podatke</h2>
                  <p className="mt-4 max-w-3xl">Podatke koristimo isključivo za odgovor na upit, obradu porudžbine, komunikaciju u vezi sa uslugom i unapređenje korisničkog iskustva.</p>
                </div>
                <div className="border-t border-border/70 pt-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">03</p>
                  <h2 className="mt-2 font-heading text-3xl text-text-primary">Kontakt</h2>
                  <p className="mt-4 max-w-3xl">Za pitanja u vezi sa privatnošću kontaktirajte nas putem <a href="/kontakt" className="cursor-pointer font-medium text-brand underline underline-offset-2">kontakt stranice</a>.</p>
                </div>
              </div>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <aside className="h-fit rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-bg-secondary/35 p-5 shadow-soft lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Sažetak</p>
              <ul className="mt-4 space-y-3 text-sm text-text-secondary">
                {['Podatke unosite dobrovoljno kroz forme.', 'Koristimo ih za odgovor, porudžbinu i komunikaciju.', 'Za pitanja nam se možete obratiti putem kontakta.'].map((item) => (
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
