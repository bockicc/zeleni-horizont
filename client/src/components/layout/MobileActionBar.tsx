import { useLocation } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { isPlaceholder } from '../../lib/display';

export function MobileActionBar() {
  const { pathname } = useLocation();
  const phoneHref = isPlaceholder(siteConfig.phone) ? '/kontakt' : siteConfig.phoneHref;
  const phoneLabel = isPlaceholder(siteConfig.phone) ? 'Kontakt' : 'Pozovi';
  const secondaryHref = !isPlaceholder(siteConfig.viber) ? siteConfig.viber : !isPlaceholder(siteConfig.whatsapp) ? siteConfig.whatsapp : '/kontakt';
  const secondaryLabel = !isPlaceholder(siteConfig.viber) || !isPlaceholder(siteConfig.whatsapp) ? 'Poruka' : 'Pišite nam';

  if (pathname === '/porudzbina') return null;

  return (
    <div className="mobile-action-bar fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-bg-primary/97 px-4 pt-3 shadow-[0_-8px_24px_-20px_rgba(28,36,27,0.35)] backdrop-blur md:hidden" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.75rem)' }}>
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        <a href={phoneHref} className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-button bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">{phoneLabel}</a>
        <a href={secondaryHref} className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-button border border-border bg-bg-surface px-4 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">{secondaryLabel}</a>
      </div>
    </div>
  );
}
