import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { inquirySchema, SERVICE_TYPES } from '@zeleni-horizont/shared';
import { api } from '../../lib/api';
import { getUtm } from '../../features/checkout/utm';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { Checkbox } from '../ui/Checkbox';
import { Button } from '../ui/Button';

type FormState = {
  name: string; phone: string; email: string; city: string; serviceType: string; message: string; privacyConsent: boolean; website: string;
};

const defaultService = SERVICE_TYPES[0]?.key ?? '';
const initial: FormState = { name: '', phone: '', email: '', city: '', serviceType: defaultService, message: '', privacyConsent: false, website: '' };

export function ContactForm() {
  const [params] = useSearchParams();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    const service = params.get('service') ?? '';
    const item = params.get('item');
    const variant = params.get('variant');
    const extra = [item ? `Stavka: ${item}` : null, variant ? `Varijanta/SKU: ${variant}` : null].filter(Boolean).join('\n');
    setForm((f) => ({ ...f, serviceType: service || f.serviceType || defaultService, message: extra ? (f.message ? `${f.message}\n${extra}` : extra) : f.message }));
  }, [params]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) { setForm((f) => ({ ...f, [key]: value })); }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError('');
    const utm = getUtm();
    const payload = { ...form, ...utm, itemSlug: params.get('item') ?? undefined, variantSku: params.get('variant') ?? undefined };
    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0] ?? 'form')] = issue.message;
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setStatus('loading');
    try {
      await api('/inquiries', { method: 'POST', body: JSON.stringify(parsed.data) });
      setStatus('success');
      setForm(initial);
    } catch (err: any) {
      setStatus('error');
      setServerError(err?.message ?? 'Slanje nije uspelo. Pokušajte ponovo.');
    }
  }

  if (status === 'success') {
    return <div className="rounded-[1.25rem_0.5rem_1.25rem_0.5rem] border border-[#cfe3cf] bg-[#f3f8f1] p-6 shadow-soft" role="status"><h3 className="font-heading text-2xl text-text-primary">Poruka je poslata</h3><p className="mt-2 text-sm leading-relaxed text-text-secondary">Hvala na upitu. Javićemo vam se sa odgovorom i predlogom sledećih koraka.</p></div>;
  }

  const hasFieldErrors = Object.keys(errors).length > 0;

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <p className="text-xs text-text-secondary">Polja označena sa <span className="text-danger">*</span> su obavezna.</p>
      {hasFieldErrors && <p className="rounded-input border border-[#f3cccc] bg-[#fdebea] px-4 py-3 text-sm text-danger" role="alert">Proverite označena polja i pokušajte ponovo.</p>}
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" value={form.website} onChange={(e) => set('website', e.target.value)} tabIndex={-1} autoComplete="off" /></label></div>
      <Input label="Ime i prezime" name="name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Telefon" name="phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} required />
        <Input label="Email" name="email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Mesto / opština" name="city" value={form.city} onChange={(e) => set('city', e.target.value)} error={errors.city} required />
        <Select label="Vrsta usluge" name="serviceType" value={form.serviceType} onChange={(e) => set('serviceType', e.target.value)} error={errors.serviceType} options={SERVICE_TYPES.map((s) => ({ value: s.key, label: s.label }))} />
      </div>
      <Textarea label="Poruka" name="message" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} error={errors.message} required />
      <Checkbox label="Saglasan/saglasna sam da se moji podaci koriste radi obrade i odgovora na upit." name="privacyConsent" checked={form.privacyConsent} onChange={(e) => set('privacyConsent', e.target.checked)} error={errors.privacyConsent} required />
      {status === 'error' && <p className="rounded-input border border-[#f3cccc] bg-[#fdebea] px-4 py-3 text-sm text-danger" role="alert">{serverError}</p>}
      <Button type="submit" loading={status === 'loading'} disabled={status === 'loading'}>{status === 'loading' ? 'Slanje...' : 'Pošalji upit'}</Button>
    </form>
  );
}
