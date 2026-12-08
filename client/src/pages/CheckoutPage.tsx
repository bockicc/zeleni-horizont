import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { checkoutSchema, PAYMENT_METHODS, PAYMENT_METHOD_LABELS } from '@zeleni-horizont/shared';
import { Seo } from '../components/seo/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Button } from '../components/ui/Button';
import { useCart } from '../features/cart/CartContext';
import { getUtm } from '../features/checkout/utm';
import { api, unwrap } from '../lib/api';
import { formatRsd } from '../lib/formatters';
import { imageUrl } from '../lib/media';

function SectionCard({ step, title, description, children }: { step: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[1.75rem_0.75rem_1.75rem_0.75rem] border border-border bg-bg-surface/75 p-5 shadow-soft sm:p-7">
      <div className="mb-6 flex gap-4 border-b border-border/70 pb-5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-secondary font-heading text-lg text-brand">{step}</span>
        <div>
          <h2 className="font-heading text-3xl text-text-primary">{title}</h2>
          {description && <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '', city: '', postalCode: '', note: '', paymentMethod: 'pouzecem', acceptTerms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) { setForm((f) => ({ ...f, [key]: value })); }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErrors({}); setServerError('');
    const payload = { ...form, items: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })), utm: getUtm() };
    const parsed = checkoutSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] = issue.message;
      setErrors(fieldErrors);
      return;
    }
    setStatus('loading');
    try {
      const res = unwrap<any>(await api('/orders', { method: 'POST', body: JSON.stringify(parsed.data) }));
      clear();
      navigate(`/hvala?order=${encodeURIComponent(res.orderNumber)}`);
    } catch (err: any) {
      setStatus('error');
      setServerError(err.message || 'Došlo je do greške. Pokušajte ponovo.');
    }
  }

  return (
    <>
      <Seo title="Porudžbina" description="Završite porudžbinu sadnica." path="/porudzbina" noindex />
      <PageHero image="/images/projects/projekat-travnjak.webp" imageAlt="Zeleno dvorište" size="compact" imagePosition="center 50%">
        <div className="hero-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#dce8cf]/90">Porudžbina</p>
          <h1 className="mt-5 font-heading text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[0.95] tracking-[-0.03em] text-[#f7f3ea]">Završite porudžbinu</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#efe6d6]/88 sm:text-lg">Unesite podatke za isporuku i proverite porudžbinu. Nakon slanja, kontaktiraćemo vas sa potvrdom i detaljima o dostavi.</p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 sm:py-18">
        <div className="mt-2 grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start">
          <form onSubmit={onSubmit} className="space-y-6" noValidate>
            <p className="text-xs text-text-secondary">Polja označena sa <span className="text-danger">*</span> su obavezna.</p>
            {Object.keys(errors).length > 0 && (
              <p className="rounded-input border border-[#f3cccc] bg-[#fdebea] px-4 py-3 text-sm text-danger" role="alert">
                Proverite označena polja i pokušajte ponovo.
              </p>
            )}
            <SectionCard step="1" title="Kontakt podaci" description="Podaci potrebni za potvrdu i komunikaciju oko porudžbine.">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Ime" name="firstName" value={form.firstName} onChange={(e) => set('firstName', e.target.value)} error={errors.firstName} required />
                <Input label="Prezime" name="lastName" value={form.lastName} onChange={(e) => set('lastName', e.target.value)} error={errors.lastName} required />
                <Input label="Email" name="email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} required />
                <Input label="Telefon" name="phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} required />
              </div>
            </SectionCard>

            <SectionCard step="2" title="Adresa isporuke" description="Gde treba da stignu sadnice.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2"><Input label="Adresa" name="address" value={form.address} onChange={(e) => set('address', e.target.value)} error={errors.address} required /></div>
                <Input label="Grad" name="city" value={form.city} onChange={(e) => set('city', e.target.value)} error={errors.city} required />
                <Input label="Poštanski broj" name="postalCode" value={form.postalCode} onChange={(e) => set('postalCode', e.target.value)} error={errors.postalCode} required />
                <div className="sm:col-span-2"><Textarea label="Napomena (opciono)" name="note" value={form.note} onChange={(e) => set('note', e.target.value)} /></div>
              </div>
            </SectionCard>

            <SectionCard step="3" title="Način plaćanja" description="Izaberite kako želite da platite porudžbinu.">
              <fieldset className="space-y-3">
                <legend className="sr-only">Način plaćanja</legend>
                {PAYMENT_METHODS.map((m) => {
                  const active = form.paymentMethod === m;
                  return (
                    <label key={m} className={`flex min-h-[58px] cursor-pointer items-center gap-3 rounded-[1rem_0.4rem_1rem_0.4rem] border px-4 py-3 text-sm transition-all ${active ? 'border-brand bg-[#f3f8f1] text-text-primary shadow-soft' : 'border-border bg-bg-surface text-text-secondary hover:border-brand/25 hover:bg-bg-secondary/30'}`}>
                      <input type="radio" name="paymentMethod" value={m} checked={active} onChange={(e) => set('paymentMethod', e.target.value)} className="h-4 w-4 accent-[#2F5B3A]" />
                      <span className="font-medium">{PAYMENT_METHOD_LABELS[m]}</span>
                    </label>
                  );
                })}
                {errors.paymentMethod && <p className="text-xs text-danger">{errors.paymentMethod}</p>}
              </fieldset>
            </SectionCard>

            <SectionCard step="4" title="Pregled i potvrda" description="Proverite podatke pre slanja porudžbine.">
              <div className="space-y-4">
                <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border bg-bg-secondary/35 p-4 text-sm leading-relaxed text-text-secondary">
                  Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica. Pre slanja ćete dobiti potvrdu sa svim detaljima.
                </div>

                <div className="space-y-1.5">
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-text-secondary">
                    <input
                      id="acceptTerms"
                      name="acceptTerms"
                      type="checkbox"
                      checked={form.acceptTerms}
                      onChange={(e) => set('acceptTerms', e.target.checked)}
                      aria-invalid={!!errors.acceptTerms}
                      aria-describedby={errors.acceptTerms ? 'acceptTerms-error' : undefined}
                      className="mt-1 h-4 w-4 cursor-pointer rounded border-border text-brand accent-[#2F5B3A]"
                    />
                    <span className="cursor-pointer">
                      Saglasan/a sam sa{' '}
                      <Link to="/uslovi-koriscenja" className="cursor-pointer font-medium text-brand underline underline-offset-2">uslovima kupovine</Link>
                      {' '}i{' '}
                      <Link to="/politika-privatnosti" className="cursor-pointer font-medium text-brand underline underline-offset-2">politikom privatnosti</Link>.
                    </span>
                  </label>
                  {errors.acceptTerms && <p id="acceptTerms-error" className="text-xs text-danger">{errors.acceptTerms}</p>}
                </div>

                {status === 'error' && <p className="rounded-input border border-[#f3cccc] bg-[#fdebea] px-4 py-3 text-sm text-danger" role="alert">{serverError}</p>}

                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit" loading={status === 'loading'} disabled={items.length === 0} className="min-w-[13rem]">{status === 'loading' ? 'Slanje...' : 'Potvrdi porudžbinu'}</Button>
                  <Link to="/katalog" className="inline-flex min-h-[44px] cursor-pointer items-center rounded-button border border-border bg-bg-surface px-4 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary">Nastavi kupovinu</Link>
                </div>
                {items.length === 0 && <p className="text-sm text-text-secondary">Korpa je prazna. <Link to="/katalog" className="cursor-pointer text-brand underline">Idi na katalog</Link></p>}
              </div>
            </SectionCard>
          </form>

          <aside className="h-fit rounded-[1.75rem_0.75rem_1.75rem_0.75rem] border border-border bg-bg-secondary/35 p-5 shadow-soft sm:p-6 lg:sticky lg:top-[7.5rem]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-heading text-3xl text-text-primary">Pregled porudžbine</h2>
              <span className="rounded-full bg-bg-surface px-2.5 py-1 text-xs text-text-secondary">{items.length} {items.length === 1 ? 'stavka' : 'stavki'}</span>
            </div>

            <div className="mt-5 space-y-3">
              {items.map((i) => (
                <div key={i.variantId} className="flex items-start gap-3 border-b border-border/70 pb-3 text-sm">
                  <img src={imageUrl(i.imageUrl)} alt={i.nameSr} width="56" height="56" className="h-14 w-14 rounded-[0.9rem_0.35rem_0.9rem_0.35rem] bg-bg-secondary object-cover" loading="lazy" decoding="async" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-text-primary">{i.nameSr}</p>
                    <p className="text-xs italic text-text-secondary">{i.latinName}</p>
                    <p className="mt-0.5 text-xs text-text-secondary">{i.variantLabel} x {i.quantity}</p>
                  </div>
                  <p className="shrink-0 font-medium text-text-primary">{formatRsd(i.unitPriceRsd * i.quantity)}</p>
                </div>
              ))}
              {items.length === 0 && <p className="text-sm text-text-secondary">Nema stavki u korpi.</p>}
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between"><span className="text-text-secondary">Međuzbir</span><span className="font-medium text-text-primary">{formatRsd(subtotal)}</span></div>
              <div className="flex items-center justify-between"><span className="text-text-secondary">Dostava</span><span className="text-text-secondary">Potvrđuje se pre slanja</span></div>
              <div className="flex items-center justify-between border-t border-border/70 pt-3 text-base"><span className="font-medium text-text-primary">Ukupno za sadnice</span><span className="font-heading text-2xl text-text-primary">{formatRsd(subtotal)}</span></div>
            </div>

            <div className="mt-4 rounded-[1rem_0.4rem_1rem_0.4rem] border border-border bg-bg-surface/70 p-4 text-xs leading-relaxed text-text-secondary">
              Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica. Bićete kontaktirani pre realizacije.
            </div>

            <div className="mt-4 border-t border-border/70 pt-4 text-sm text-text-secondary">
              <p className="font-medium text-text-primary">Potrebna vam je pomoć?</p>
              <p className="mt-1 text-xs leading-relaxed">Ako imate pitanje pre porudžbine, naš tim vam može pomoći oko izbora sadnica i isporuke.</p>
              <Link to="/kontakt" className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center rounded-button px-1 text-sm font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">Kontaktirajte nas</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
