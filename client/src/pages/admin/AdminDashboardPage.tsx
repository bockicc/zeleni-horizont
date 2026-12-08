import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { api, unwrap } from '../../lib/api';
import { formatRsd, formatDate } from '../../lib/formatters';
import { ErrorState } from '../../components/ui/ErrorState';
import { Skeleton } from '../../components/ui/Skeleton';
import { AdminIcon, StatusBadge, orderStatusTone, inquiryStatusTone } from '../../components/admin/AdminUi';
import { ORDER_STATUS_LABELS, INQUIRY_STATUS_LABELS } from '@zeleni-horizont/shared';

export function AdminDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');
  useEffect(() => { api<any>('/dashboard').then((r) => setData(unwrap(r))).catch((e) => setError(e.message)); }, []);
  if (error) return <ErrorState description={error} />;
  if (!data) return <Skeleton className="h-64 rounded-[1.5rem_0.6rem_1.5rem_0.6rem]" />;

  const cards = [
    { label: 'Nove porudžbine', value: data.orders.new, to: '/admin/porudzbine?status=nova', icon: 'orders', accent: 'text-[#946a16] bg-[#fff3de] border-[#ecd8a9]' },
    { label: 'Novi upiti', value: data.inquiries.new, to: '/admin/upiti?status=nov', icon: 'inquiries', accent: 'text-[#355c96] bg-[#e8f0ff] border-[#ccdcef]' },
    { label: 'Malo na stanju', value: data.stockAlerts.lowStock.length, to: '/admin/biljke', icon: 'plants', accent: 'text-[#2f6a31] bg-[#e7f3e3] border-[#cfe3c8]' },
    { label: 'Rasprodato', value: data.stockAlerts.outOfStock.length, to: '/admin/biljke', icon: 'plants', accent: 'text-[#a2453e] bg-[#fdeaea] border-[#efc8c1]' },
  ];

  return (
    <div>
      <Seo title="Admin pregled" noindex path="/admin" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Kontrolna tabla</p>
          <h1 className="mt-2 font-heading text-3xl text-text-primary sm:text-4xl">Pregled</h1>
        </div>
        <p className="text-sm text-text-secondary">Brz pregled porudžbina, upita i stanja lagera.</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="group rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-28px_rgba(45,90,39,0.35)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-text-secondary">{c.label}</p>
                <p className="mt-2 font-heading text-4xl text-text-primary">{c.value}</p>
              </div>
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-[0.9rem_0.35rem_0.9rem_0.35rem] border ${c.accent}`}><AdminIcon name={c.icon} /></span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-2xl text-text-primary">Poslednje porudžbine</h2>
            <Link to="/admin/porudzbine" className="text-sm font-medium text-brand hover:underline">Sve porudžbine</Link>
          </div>
          <div className="mt-4 space-y-2">
            {data.recentOrders.map((o: any) => (
              <Link key={o.id} to={`/admin/porudzbine?selected=${o.id}`} className="flex items-center justify-between gap-4 rounded-[1rem_0.4rem_1rem_0.4rem] border border-transparent px-3 py-3 transition-colors hover:border-border hover:bg-bg-secondary/35">
                <div className="min-w-0">
                  <p className="font-medium text-text-primary">{o.orderNumber}</p>
                  <p className="truncate text-sm text-text-secondary">{o.customerName} · {formatDate(o.createdAt)}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-medium text-text-primary">{formatRsd(o.totalRsd)}</p>
                  <div className="mt-1"><StatusBadge tone={orderStatusTone(o.status)}>{ORDER_STATUS_LABELS[o.status as keyof typeof ORDER_STATUS_LABELS] ?? o.status}</StatusBadge></div>
                </div>
              </Link>
            ))}
            {!data.recentOrders.length && <p className="text-sm text-text-secondary">Nema porudžbina.</p>}
          </div>
        </section>

        <section className="rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-2xl text-text-primary">Poslednji upiti</h2>
            <Link to="/admin/upiti" className="text-sm font-medium text-brand hover:underline">Svi upiti</Link>
          </div>
          <div className="mt-4 space-y-2">
            {data.recentInquiries.map((i: any) => (
              <Link key={i.id} to={`/admin/upiti?selected=${i.id}`} className="flex items-center justify-between gap-4 rounded-[1rem_0.4rem_1rem_0.4rem] border border-transparent px-3 py-3 transition-colors hover:border-border hover:bg-bg-secondary/35">
                <div className="min-w-0">
                  <p className="font-medium text-text-primary">{i.name}</p>
                  <p className="truncate text-sm text-text-secondary">{i.serviceType} · {formatDate(i.createdAt)}</p>
                </div>
                <div className="shrink-0"><StatusBadge tone={inquiryStatusTone(i.status)}>{INQUIRY_STATUS_LABELS[i.status as keyof typeof INQUIRY_STATUS_LABELS] ?? i.status}</StatusBadge></div>
              </Link>
            ))}
            {!data.recentInquiries.length && <p className="text-sm text-text-secondary">Nema upita.</p>}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 p-5 sm:p-6">
        <h2 className="font-heading text-2xl text-text-primary">Upozorenja za lager</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-[#ecd8a9] bg-[#fffaf0] p-4">
            <h3 className="text-sm font-semibold text-[#946a16]">Malo na stanju</h3>
            <ul className="mt-2 space-y-2 text-sm text-text-secondary">{data.stockAlerts.lowStock.map((s: any) => <li key={s.variantId}>{s.plantName} ({s.label}) - {s.stockQty}</li>)}{!data.stockAlerts.lowStock.length && <li>Nema upozorenja.</li>}</ul>
          </div>
          <div className="rounded-[1rem_0.4rem_1rem_0.4rem] border border-[#efc8c1] bg-[#fff7f6] p-4">
            <h3 className="text-sm font-semibold text-[#a2453e]">Rasprodato</h3>
            <ul className="mt-2 space-y-2 text-sm text-text-secondary">{data.stockAlerts.outOfStock.map((s: any) => <li key={s.variantId}>{s.plantName} ({s.label}) - 0</li>)}{!data.stockAlerts.outOfStock.length && <li>Nema rasprodatih stavki.</li>}</ul>
          </div>
        </div>
      </section>
    </div>
  );
}