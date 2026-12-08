import { Link } from 'react-router-dom';
import { LIGHT_REQUIREMENTS } from '@zeleni-horizont/shared';
import { formatRsd } from '../../lib/formatters';
import { imageUrl } from '../../lib/media';
import { StockBadge } from './StockBadge';

type Props = {
  slug: string;
  nameSr: string;
  latinName: string;
  image?: string | null;
  minPriceRsd?: number | null;
  totalStock?: number;
  categoryName?: string | null;
  lightRequirement?: string | null;
};

export function ProductCard({ slug, nameSr, latinName, image, minPriceRsd, totalStock = 0, categoryName, lightRequirement }: Props) {
  const lightLabel = LIGHT_REQUIREMENTS.find((l) => l.key === lightRequirement)?.label;
  const primarySrc = imageUrl(image);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/80 bg-bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/25 hover:shadow-lift focus-within:border-brand/25 focus-within:shadow-lift motion-reduce:transform-none motion-reduce:transition-none">
      <Link
        to={`/katalog/${slug}`}
        className="relative block cursor-pointer overflow-hidden bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
        aria-label={`Pogledaj detalje: ${nameSr}`}
      >
        <img
          src={primarySrc}
          alt={nameSr}
          width="640"
          height="800"
          loading="lazy"
          decoding="async"
          className="aspect-[4/4.6] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#182419]/50 via-transparent to-transparent opacity-95" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#182419]/45 via-[#182419]/12 to-transparent" aria-hidden="true" />
        <div className="absolute left-3 top-3 right-3 flex flex-wrap gap-2 sm:left-4 sm:top-4 sm:right-4">
          {categoryName && (
            <span className="inline-flex max-w-full items-center rounded-full border border-white/18 bg-[#182419]/52 px-3 py-1.5 text-[11px] font-semibold leading-snug tracking-[0.01em] text-[#f7f3ea] shadow-[0_2px_10px_rgba(0,0,0,0.18)] backdrop-blur-md [text-shadow:0_1px_6px_rgba(0,0,0,0.2)]">
              {categoryName}
            </span>
          )}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#dce8cf] [text-shadow:0_1px_8px_rgba(0,0,0,0.25)]">{minPriceRsd != null ? 'Cena od' : 'Cena'}</p>
            <p className="mt-1 font-heading text-3xl leading-none text-[#f7f3ea] [text-shadow:0_1px_12px_rgba(0,0,0,0.25)]">{minPriceRsd != null ? formatRsd(minPriceRsd) : 'Na upit'}</p>
          </div>
          <StockBadge stockQty={totalStock} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-[1.6rem] leading-[1.15] text-text-primary">
          <Link to={`/katalog/${slug}`} className="inline-flex min-h-[44px] cursor-pointer items-center transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">{nameSr}</Link>
        </h3>
        <p className="mt-1 text-sm italic text-text-secondary">{latinName}</p>

        {lightLabel && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded-full border border-border bg-bg-primary/70 px-2.5 py-1 text-[11px] font-medium text-text-secondary">{lightLabel}</span>
          </div>
        )}

        <div className="mt-auto pt-5">
          <Link
            to={`/katalog/${slug}`}
            className="group/cta inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-button border border-border bg-bg-primary/40 px-4 text-sm font-medium text-text-primary transition-all duration-300 hover:border-brand/25 hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <span>Pogledaj detalje</span>
            <span className="transition-transform duration-300 group-hover/cta:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
