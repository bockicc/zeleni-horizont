import fs from 'fs';
let p='client/src/pages/ServicesPage.tsx';
let s=fs.readFileSync(p,'utf8');
const old = `      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <SectionHeading title="Usluge prilagođene vašem prostoru" description="Svaka usluga može biti samostalna ili deo šireg plana uređenja dvorišta." />
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={i * 70}>
              <article className="hover-lift group relative h-full overflow-hidden border border-border bg-bg-surface/70 p-6 shadow-soft hover:border-brand/20 hover:shadow-lift sm:p-7" style={{ borderRadius: i % 2 === 0 ? '2rem 0.75rem 2rem 0.75rem' : '0.75rem 2rem 0.75rem 2rem' }}>
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand/[0.04] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <div className="relative">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">0{i + 1}</p>
                  <h2 className="mt-4 font-heading text-3xl text-text-primary">{s.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{s.description}</p>
                  <div className="mt-5 border-t border-border/70 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Šta obuhvata</p>
                    <ul className="mt-3 space-y-2.5">
                      {s.includes.map((inc) => (
                        <li key={inc} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>`;
const neu = `      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand/80">Naš pristup</p>
            <h2 className="mt-4 font-heading text-4xl leading-[1.05] text-text-primary sm:text-5xl">Usluge prilagođene vašem prostoru</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary">Svaka usluga može biti samostalna ili deo šireg plana uređenja dvorišta.</p>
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
      </section>`;
if(!s.includes(old)){console.log('no')} else {fs.writeFileSync(p,s.replace(old,neu)); console.log('ok')}
