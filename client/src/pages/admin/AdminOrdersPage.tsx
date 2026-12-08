import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { api, unwrap } from '../../lib/api';
import { formatRsd, formatDate } from '../../lib/formatters';
import { ORDER_STATUS_LABELS, ORDER_STATUSES } from '@zeleni-horizont/shared';
import { ErrorState } from '../../components/ui/ErrorState';
import { StatusBadge, orderStatusTone } from '../../components/admin/AdminUi';

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [error, setError] = useState('');
  const [params, setParams] = useSearchParams();
  const statusFilter = params.get('status') ?? 'sve';
  const selectedId = params.get('selected');

  const load = () => api<any>('/orders').then((r) => setOrders(unwrap(r))).catch((e) => setError(e.message));
  useEffect(() => { void load(); }, []);

  const filtered = useMemo(() => statusFilter === 'sve' ? orders : orders.filter((o) => o.status === statusFilter), [orders, statusFilter]);

  useEffect(() => {
    if (!filtered.length) { setSelected(null); return; }
    const byId = selectedId ? filtered.find((o) => String(o.id) === selectedId) : null;
    if (byId) setSelected(byId);
    else if (!selected || !filtered.some((o) => o.id === selected.id)) setSelected(filtered[0]);
  }, [filtered, selectedId]);

  async function changeStatus(id: number, status: string) {
    try {
      const r = await api<any>(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
      const updated = unwrap(r);
      setSelected(updated);
      await load();
    } catch (e: any) { setError(e.message); }
  }

  function pick(o: any) {
    setSelected(o);
    const next = new URLSearchParams(params);
    next.set('selected', String(o.id));
    setParams(next, { replace: true });
  }

  function setStatusFilter(s: string) {
    const next = new URLSearchParams(params);
    if (s === 'sve') next.delete('status'); else next.set('status', s);
    next.delete('selected');
    setParams(next, { replace: true });
  }

  const tabs = [{ key: 'sve', label: 'Sve' }, ...ORDER_STATUSES.map((s) => ({ key: s, label: ORDER_STATUS_LABELS[s] }))];

  return (
    <div>
      <Seo title="Admin porudžbine" noindex path="/admin/porudzbine" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Prodaja</p>
          <h1 className="mt-2 font-heading text-3xl text-text-primary sm:text-4xl">Porudžbine</h1>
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
              <thead className="bg-[#efece4]/60 text-text-secondary"><tr><th className="px-4 py-3 font-medium">Porudžbina</th><th className="px-4 py-3 font-medium hidden sm:table-cell">Kupac</th><th className="px-4 py-3 font-medium">Ukupno</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium hidden md:table-cell">Datum</th></tr></thead>
              <tbody>
                {filtered.map((o) => {
                  const active = selected?.id === o.id;
                  return (
                    <tr key={o.id} className={`border-t border-border cursor-pointer transition-colors ${active ? 'bg-[#eaf2e6]/70' : 'hover:bg-bg-secondary/30'}`} onClick={() => pick(o)}>
                      <td className="px-4 py-3"><p className="font-medium text-text-primary">{o.orderNumber}</p><p className="mt-0.5 text-xs text-text-secondary sm:hidden">{o.customerName}</p></td>
                      <td className="px-4 py-3 hidden sm:table-cell text-text-secondary">{o.customerName}</td>
                      <td className="px-4 py-3 font-medium text-text-primary whitespace-nowrap">{formatRsd(o.totalRsd)}</td>
                      <td className="px-4 py-3"><StatusBadge tone={orderStatusTone(o.status)}>{ORDER_STATUS_LABELS[o.status as keyof typeof ORDER_STATUS_LABELS] ?? o.status}</StatusBadge></td>
                      <td className="px-4 py-3 hidden md:table-cell text-text-secondary whitespace-nowrap">{formatDate(o.createdAt)}</td>
                    </tr>
                  );
                })}
                {!filtered.length && <tr><td className="px-4 py-8 text-center text-text-secondary" colSpan={5}>Nema porudžbina za izabrani filter.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 p-5">
          <h2 className="font-heading text-2xl text-text-primary">Detalj porudžbine</h2>
          {!selected ? <p className="mt-4 text-sm text-text-secondary">Izaberite porudžbinu iz liste.</p> : (
            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-3">
                <div><p className="font-medium text-text-primary">{selected.orderNumber}</p><p className="text-text-secondary">{formatDate(selected.createdAt)}</p></div>
                <StatusBadge tone={orderStatusTone(selected.status)}>{ORDER_STATUS_LABELS[selected.status as keyof typeof ORDER_STATUS_LABELS] ?? selected.status}</StatusBadge>
              </div>
              <div className="grid gap-2 rounded-[1rem_0.4rem_1rem_0.4rem] bg-bg-secondary/25 p-4 text-text-secondary">
                <p><span className="font-medium text-text-primary">Kupac:</span> {selected.customerName}</p>
                <p><span className="font-medium text-text-primary">Telefon:</span> {selected.phone}</p>
                <p><span className="font-medium text-text-primary">Email:</span> {selected.email}</p>
                <p><span className="font-medium text-text-primary">Adresa:</span> {selected.address}, {selected.city}</p>
                <p><span className="font-medium text-text-primary">Plaćanje:</span> {selected.paymentMethod}</p>
              </div>
              <label className="block"><span className="mb-1.5 block font-medium text-text-primary">Promeni status</span><select className="w-full rounded-input border border-border bg-white px-3 py-2.5 text-sm" value={selected.status} onChange={(e) => changeStatus(selected.id, e.target.value)}>{ORDER_STATUSES.map((s) => <option key={s} value={s}>{ORDER_STATUS_LABELS[s]}</option>)}</select></label>
              <div className="border-t border-border pt-4">
                <p className="font-medium text-text-primary">Stavke</p>
                <div className="mt-2 space-y-2">{(selected.items ?? []).map((i: any) => <div key={i.id} className="flex justify-between gap-3 text-text-secondary"><span>{i.plantNameSnapshot} ({i.variantLabelSnapshot}) × {i.quantity}</span><span className="whitespace-nowrap font-medium text-text-primary">{formatRsd(i.lineTotalRsd)}</span></div>)}</div>
                <div className="mt-3 flex justify-between border-t border-border pt-3 font-medium text-text-primary"><span>Ukupno</span><span>{formatRsd(selected.totalRsd)}</span></div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}