import fs from 'fs';
const p='client/src/pages/ContactPage.tsx';
let s=fs.readFileSync(p,'utf8');
const old1 = `  const phone = displayValue(siteConfig.phone, '+381 64 123 4567');
  const email = displayValue(siteConfig.email, 'kontakt@zelenihorizont.rs');
  const address = displayValue(siteConfig.address, 'Ulica zelenila 12');
  const city = displayValue(siteConfig.city, 'Beograd');
  const hours = displayValue(siteConfig.hours, 'Pon–Pet: 08:00–17:00 · Sub: 08:00–14:00');
  const phoneHref = isPlaceholder(siteConfig.phone) ? 'tel:+381641234567' : siteConfig.phoneHref;
  const emailHref = isPlaceholder(siteConfig.email) ? 'mailto:kontakt@zelenihorizont.rs' : siteConfig.emailHref;`;
const neu1 = `  const phone = displayValue(siteConfig.phone, '');
  const email = displayValue(siteConfig.email, '');
  const address = displayValue(siteConfig.address, '');
  const city = displayValue(siteConfig.city, '');
  const hours = displayValue(siteConfig.hours, '');
  const phoneHref = !isPlaceholder(siteConfig.phone) ? siteConfig.phoneHref : '';
  const emailHref = !isPlaceholder(siteConfig.email) ? siteConfig.emailHref : '';
  const location = [address, city].filter(Boolean).join(', ');
  const hasContact = Boolean(phone || email || location || hours);`;
if(!s.includes(old1)){ console.log('no1'); process.exit(1); }
s=s.replace(old1,neu1);

const old2 = `              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Telefon</p>
                  <p className="mt-2"><a href={phoneHref} className="cursor-pointer text-sm font-medium text-text-primary transition-colors hover:text-brand">{phone}</a></p>
                </div>
                <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Email</p>
                  <p className="mt-2"><a href={emailHref} className="cursor-pointer text-sm font-medium text-text-primary transition-colors hover:text-brand">{email}</a></p>
                </div>
                <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Adresa</p>
                  <p className="mt-2 text-sm text-text-primary">{[address, city].filter(Boolean).join(', ')}</p>
                </div>
                <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-bg-primary/50 p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">Radno vreme</p>
                  <p className="mt-2 text-sm text-text-primary">{hours}</p>
                </div>
              </div>`;
const neu2 = `              {hasContact ? (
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
              )}`;
if(!s.includes(old2)){ console.log('no2'); process.exit(1); }
s=s.replace(old2,neu2);
fs.writeFileSync(p,s);
console.log('ok');
