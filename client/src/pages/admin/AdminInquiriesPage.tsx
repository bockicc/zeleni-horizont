import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { api, unwrap } from '../../lib/api';
import { formatDate } from '../../lib/formatters';
import { INQUIRY_STATUS_LABELS, INQUIRY_STATUSES } from '@zeleni-horizont/shared';
import { ErrorState } from '../../components/ui/ErrorState';
import { Button } from '../../components/ui/Button';
import { StatusBadge, inquiryStatusTone } from '../../components/admin/AdminUi';

export function AdminInquiriesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [params, setParams] = useSearchParams();
  const statusFilter = params.get('status') ?? 'sve';
  const selectedId = params.get('selected');

  const load = () => api<any>('/inquiries').then((r) => setItems(unwrap(r))).catch((e) => setError(e.message));
  useEffect(() => { void load(); }, []);

  const filtered = useMemo(() => statusFilter === 'sve' ? items : items.filter((i) => i.status === statusFilter), [items, statusFilter]);

  useEffect(() => {
    if (!filtered.length) { setSelected(null); setNote(''); return; }
    const byId = selectedId ? filtered.find((i) => String(i.id) === selectedId) : null;
    const next = byId || (selected && filtered.some((i) => i.id === selected.id) ? filtered.find((i) => i.id === selected.id) : filtered[0]);
    if (next && next.id !== selected?.id) { setSelected(next); setNote(next.internalNote ?? ''); }
    else if (!selected && next) { setSelected(next); setNote(next.internalNote ?? ''); }
  }, [filtered, selectedId]);

  async function save(id: number, status: string, internalNote: string) {
    try {
      const r = await api<any>(`/inquiries/${id}`, { method: 'PUT', body: JSON.stringify({ status, internalNote }) });
      const updated = unwrap(r);
      setSelected(updated);
      setNote(updated.internalNote ?? '');
      await load();
    } catch (e: any) { setError(e.message); }
  }

  function pick(i: any) {
    setSelected(i);
    setNote(i.internalNote ?? '');
    const next = new URLSearchParams(params);
    next.set('selected', String(i.id));
    setParams(next, { replace: true });
  }

  function setStatusFilter(s: string) {
    const next = new URLSearchParams(params);
    if (s === 'sve') next.delete('status'); else next.set('status', s);
    next.delete('selected');
    setParams(next, { replace: true });
  }

  const tabs = [{ key: 'sve', label: 'Sve' }, ...INQUIRY_STATUSES.map((s) => ({ key: s, label: INQUIRY_STATUS_LABELS[s] }))];

  return (
    <div>
      <Seo title="Admin upiti" noindex path="/admin/upiti" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Komunikacija</p>
          <h1 className="mt-2 font-heading text-3xl text-text-primary sm:text-4xl">Upiti</h1>
        </div>
        <p className="text-sm text-text-secondary">{filtered.length} prikazanih</p>
      </div>
      {error && <div className="mt-4"><ErrorState description={error} /></div>}

      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setStatusFilter(t.key)} className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors ${statusFilter === t.key ? 'border-brand bg-brand text-white' : 'border-border bg-white/70 text-text-secondary hover:bg-white hover:text-text-primary'}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="overflow-hidden rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#efece4]/60 text-text-secondary"><tr><th className="px-4 py-3 font-medium">Kontakt</th><th className="px-4 py-3 font-medium hidden sm:table-cell">Usluga</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium hidden md:table-cell">Datum</th></tr></thead>
              <tbody>
                {filtered.map((i) => {
                  const active = selected?.id === i.id;
                  return (
                    <tr key={i.id} className={`border-t border-border cursor-pointer transition-colors ${active ? 'bg-[#eaf2e6]/70' : 'hover:bg-bg-secondary/30'}`} onClick={() => pick(i)}>
                      <td className="px-4 py-3"><p className="font-medium text-text-primary">{i.name}</p><p className="mt-0.5 text-xs text-text-secondary sm:hidden">{i.serviceType}</p></td>
                      <td className="px-4 py-3 hidden sm:table-cell text-text-secondary">{i.serviceType}</td>
                      <td className="px-4 py-3"><StatusBadge tone={inquiryStatusTone(i.status)}>{INQUIRY_STATUS_LABELS[i.status as keyof typeof INQUIRY_STATUS_LABELS] ?? i.status}</StatusBadge></td>
                      <td className="px-4 py-3 hidden md:table-cell text-text-secondary whitespace-nowrap">{formatDate(i.createdAt)}</td>
                    </tr>
                  );
                })}
                {!filtered.length && <tr><td className="px-4 py-8 text-center text-text-secondary" colSpan={4}>Nema upita za izabrani filter.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 p-5">
          <h2 className="font-heading text-2xl text-text-primary">Detalj upita</h2>
          {!selected ? <p className="mt-4 text-sm text-text-secondary">Izaberite upit iz liste.</p> : (
            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-3">
                <div><p className="font-medium text-text-primary">{selected.name}</p><p className="text-text-secondary">{formatDate(selected.createdAt)}</p></div>
                <StatusBadge tone={inquiryStatusTone(selected.status)}>{INQUIRY_STATUS_LABELS[selected.status as keyof typeof INQUIRY_STATUS_LABELS] ?? selected.status}</StatusBadge>
              </div>
              <div className="grid gap-2 rounded-[1rem_0.4rem_1rem_0.4rem] bg-bg-secondary/25 p-4 text-text-secondary">
                <p><span className="font-medium text-text-primary">Telefon:</span> {selected.phone}</p>
                <p><span className="font-medium text-text-primary">Email:</span> {selected.email}</p>
                <p><span className="font-medium text-text-primary">Mesto:</span> {selected.city}</p>
                <p><span className="font-medium text-text-primary">Usluga:</span> {selected.serviceType}</p>
              </div>
              <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-border/80 bg-white/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">Poruka</p>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-text-primary">{selected.message}</p>
              </div>
              <label className="block"><span className="mb-1.5 block font-medium text-text-primary">Status</span><select className="w-full rounded-input border border-border bg-white px-3 py-2.5 text-sm" value={selected.status} onChange={(e) => setSelected({ ...selected, status: e.target.value })}>{INQUIRY_STATUSES.map((s) => <option key={s} value={s}>{INQUIRY_STATUS_LABELS[s]}</option>)}</select></label>
              <label className="block"><span className="mb-1.5 block font-medium text-text-primary">Interna napomena</span><textarea className="w-full rounded-input border border-border bg-white px-3 py-2.5 text-sm" rows={4} value={note} onChange={(e) => setNote(e.target.value)} /></label>
              <Button onClick={() => save(selected.id, selected.status, note)}>Sačuvaj izmene</Button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}