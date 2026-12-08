import fs from 'fs';
const p='client/src/pages/HomePage.tsx';
let s=fs.readFileSync(p,'utf8');
const old = `      <section className="border-b border-border/70 bg-bg-surface/35">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.35fr_0.65fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Zašto mi" title="Pouzdan partner za vaš zeleni prostor" description="Spoj znanja o biljkama, razumevanja prostora i posvećenosti svakom klijentu." />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <article className="h-full rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-bg-surface/75 p-5 shadow-soft sm:p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[0.9rem_0.35rem_0.9rem_0.35rem] bg-bg-secondary text-brand">{item.icon}</div>
                  <h3 className="mt-4 font-heading text-2xl text-text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>`;
const neu = `      <section className="border-b border-border/70 bg-bg-surface/35">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14 lg:items-start">
          <div>
            <SectionHeading eyebrow="Zašto mi" title="Pouzdan partner za vaš zeleni prostor" description="Spoj znanja o biljkama, razumevanja prostora i posvećenosti svakom klijentu." />
          </div>
          <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <article className="h-full border-t border-border/80 py-6">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand/80">0{i + 1}</p>
                  <h3 className="mt-3 font-heading text-2xl text-text-primary">{item.title}</h3>
                  <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-text-secondary">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>`;
if(!s.includes(old)){ console.log('no'); process.exit(1); }
fs.writeFileSync(p, s.replace(old, neu));
console.log('ok');
