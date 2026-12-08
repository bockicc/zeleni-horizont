import type { ReactNode } from 'react';

export function AdminIcon({ name, className = '' }: { name: string; className?: string }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, className, 'aria-hidden': true };
  switch (name) {
    case 'dashboard': return <svg {...common}><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></svg>;
    case 'categories': return <svg {...common}><path d="M4 5h16M4 12h16M4 19h16"/></svg>;
    case 'plants': return <svg {...common}><path d="M12 21V9"/><path d="M12 11c-2.8-1.6-5-4.5-5-7.2 3 .3 5.3 2 6.8 4"/><path d="M12 14c3.2-1.1 5.8-4 6.3-8.1-3.4.2-6.3 2.1-7.8 4.8"/></svg>;
    case 'orders': return <svg {...common}><path d="M6 7h12l1 14H5L6 7Z"/><path d="M9 7a3 3 0 1 1 6 0"/></svg>;
    case 'inquiries': return <svg {...common}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
    case 'back': return <svg {...common}><path d="M15 18l-6-6 6-6"/><path d="M9 12h10"/></svg>;
    case 'logout': return <svg {...common}><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>;
    case 'plus': return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
    case 'search': return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'edit': return <svg {...common}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"/></svg>;
    case 'trash': return <svg {...common}><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>;
    case 'menu': return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case 'close': return <svg {...common}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    default: return <svg {...common}><circle cx="12" cy="12" r="9"/></svg>;
  }
}

export function StatusBadge({ tone = 'neutral', children }: { tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info'; children: ReactNode }) {
  const tones = {
    neutral: 'bg-[#eceae3] text-[#4f5a4d] border-[#ddd8cf]',
    success: 'bg-[#e7f3e3] text-[#2f6a31] border-[#cfe3c8]',
    warning: 'bg-[#fff3de] text-[#946a16] border-[#ecd8a9]',
    danger: 'bg-[#fdeaea] text-[#a2453e] border-[#efc8c1]',
    info: 'bg-[#e8f0ff] text-[#355c96] border-[#ccdcef]',
  } as const;
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function orderStatusTone(status: string): 'neutral' | 'success' | 'warning' | 'danger' | 'info' {
  if (status === 'nova') return 'warning';
  if (status === 'u_obradi' || status === 'potvrdjena') return 'info';
  if (status === 'poslata' || status === 'isporucena') return 'success';
  if (status === 'otkazana') return 'danger';
  return 'neutral';
}

export function inquiryStatusTone(status: string): 'neutral' | 'success' | 'warning' | 'danger' | 'info' {
  if (status === 'nov' || status === 'novo') return 'warning';
  if (status === 'u_toku' || status === 'kontaktiran') return 'info';
  if (status === 'zavrsen' || status === 'zatvoren') return 'success';
  return 'neutral';
}

export function slugifySr(value: string): string {
  const map: Record<string, string> = { 'č': 'c', 'ć': 'c', 'đ': 'dj', 'š': 's', 'ž': 'z', 'Č': 'c', 'Ć': 'c', 'Đ': 'dj', 'Š': 's', 'Ž': 'z' };
  return value
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'Potvrdi', onConfirm, onCancel }: { open: boolean; title: string; message: string; confirmLabel?: string; onConfirm: () => void; onCancel: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1c241b]/35 p-4" role="dialog" aria-modal="true" aria-label={title} onClick={onCancel}>
      <div className="w-full max-w-md rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-[#F9F8F6] p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-heading text-2xl text-text-primary">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="inline-flex min-h-[44px] items-center rounded-button border border-border px-4 text-sm font-medium text-text-primary hover:bg-bg-secondary">Otkaži</button>
          <button onClick={onConfirm} className="inline-flex min-h-[44px] items-center rounded-button bg-[#A2453E] px-4 text-sm font-medium text-white hover:bg-[#8d3b35]">{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
