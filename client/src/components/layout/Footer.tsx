import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { displayValue, isPlaceholder } from '../../lib/display';

export function Footer() {
  const phone = displayValue(siteConfig.phone, '');
  const email = displayValue(siteConfig.email, '');
  const address = displayValue(siteConfig.address, '');
  const city = displayValue(siteConfig.city, '');
  const hours = displayValue(siteConfig.hours, '');
  const location = [address, city].filter(Boolean).join(', ');
  const hasSocial = !isPlaceholder(siteConfig.instagram) || !isPlaceholder(siteConfig.facebook);
  const hasContact = Boolean(phone || email || location || hours);

  return (
    <footer className="relative overflow-hidden bg-bg-deep pb-24 pt-20 text-text-inverse md:pb-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(122,140,90,0.16),transparent_30%),radial-gradient(circle_at_85%_80%,rgba(200,106,74,0.12),transparent_28%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_0.6fr_0.6fr_1fr]">
          <div>
            <Link to="/" className="inline-flex cursor-pointer items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[1rem_0.4rem_1rem_0.4rem] border border-white/15 bg-white/5 text-[#d8e3d2]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V8"/><path d="M12 10c-2.5-1.5-4.5-4-4.5-6.5 2.5.3 4.5 1.8 5.8 3.5"/><path d="M12 12c2.8-1 5-3.5 5.5-7-3 .2-5.5 1.8-6.8 4"/></svg>
              </span>
              <div>
                <p className="font-heading text-3xl leading-none text-text-inverse">Zeleni Horizont</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/55">Rasadnik &amp; pejzažna arhitektura</p>
              </div>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              Sadnice, planiranje i uređenje zelenih površina - sa pažnjom prema prostoru, sezoni i biljci koja u njemu treba da napreduje.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/katalog" className="inline-flex min-h-[48px] cursor-pointer items-center rounded-button bg-accent px-6 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover">Istraži katalog</Link>
              <Link to="/kontakt" className="inline-flex min-h-[48px] cursor-pointer items-center rounded-button border border-white/20 px-6 text-sm font-medium text-white/90 transition-all duration-300 hover:bg-white/10">Pošalji upit</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Navigacija</p>
            <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Footer navigacija">
              {[{ to: '/katalog', label: 'Katalog biljaka' }, { to: '/usluge', label: 'Usluge' }, { to: '/o-nama', label: 'O nama' }, { to: '/kontakt', label: 'Kontakt' }].map((l) => (
                <Link key={l.to} to={l.to} className="inline-flex min-h-[44px] cursor-pointer items-center text-white/70 transition-colors hover:text-white">{l.label}</Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Korisno</p>
            <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Korisni linkovi">
              <Link to="/porudzbina" className="inline-flex min-h-[44px] cursor-pointer items-center text-white/70 transition-colors hover:text-white">Korpa i porudžbina</Link>
              <Link to="/politika-privatnosti" className="inline-flex min-h-[44px] cursor-pointer items-center text-white/70 transition-colors hover:text-white">Politika privatnosti</Link>
              <Link to="/uslovi-koriscenja" className="inline-flex min-h-[44px] cursor-pointer items-center text-white/70 transition-colors hover:text-white">Uslovi korišćenja</Link>
            </nav>
            {hasSocial && (
              <div className="mt-8 flex flex-wrap gap-2">
                {!isPlaceholder(siteConfig.instagram) && <a href={siteConfig.instagram} className="inline-flex min-h-[44px] cursor-pointer items-center rounded-button border border-white/15 px-4 text-sm text-white/70 transition-colors hover:bg-white/8 hover:text-white">Instagram</a>}
                {!isPlaceholder(siteConfig.facebook) && <a href={siteConfig.facebook} className="inline-flex min-h-[44px] cursor-pointer items-center rounded-button border border-white/15 px-4 text-sm text-white/70 transition-colors hover:bg-white/8 hover:text-white">Facebook</a>}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Kontakt</p>
            <div className="mt-5 space-y-4 text-sm">
              {hasContact ? (
                <>
                  {phone && <div><p className="text-white/45">Telefon</p><a href={siteConfig.phoneHref} className="mt-1 block cursor-pointer text-white/85 hover:text-white">{phone}</a></div>}
                  {email && <div><p className="text-white/45">Email</p><a href={siteConfig.emailHref} className="mt-1 block cursor-pointer text-white/85 hover:text-white">{email}</a></div>}
                  {location && <div><p className="text-white/45">Adresa</p><p className="mt-1 text-white/85">{location}</p></div>}
                  {hours && <div><p className="text-white/45">Radno vreme</p><p className="mt-1 text-white/85">{hours}</p></div>}
                </>
              ) : (
                <p className="leading-relaxed text-white/65">Kontakt podaci se trenutno potvrđuju. Za sva pitanja, pošaljite nam upit i odgovorićemo vam u najkraćem roku.</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Zeleni Horizont. Sva prava zadržana.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>Rasadnik &amp; pejzažna arhitektura</span>
            {siteConfig.footerCredit && !isPlaceholder(siteConfig.footerCredit) && <span>{siteConfig.footerCredit}</span>}
          </div>
        </div>
      </div>
    </footer>
  );
}
