import { useEffect } from 'react';

export type ToastState = { message: string; tone?: 'success' | 'error' | 'info' } | null;

export function Toast({ toast, onClose }: { toast: ToastState; onClose: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [toast, onClose]);
  if (!toast) return null;
  const tone = toast.tone === 'error' ? 'bg-[#fdebea] text-danger border-[#f3cccc]' : toast.tone === 'success' ? 'bg-[#edf5ec] text-success border-[#cfe3cf]' : 'bg-bg-surface text-text-primary border-border';
  return (
    <div className="fixed bottom-24 right-4 z-[80] md:bottom-6" aria-live="polite">
      <div className={`rounded-button border px-4 py-3 text-sm shadow-lift ${tone}`}>{toast.message}</div>
    </div>
  );
}
