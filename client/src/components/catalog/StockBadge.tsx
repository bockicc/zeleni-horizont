import { Badge } from '../ui/Badge';
import { getStockState, getStockLabel } from '@zeleni-horizont/shared';

export function StockBadge({ stockQty }: { stockQty: number }) {
  const state = getStockState(stockQty);
  const tone = state === 'out_of_stock' ? 'danger' : state === 'low_stock' ? 'warning' : 'success';
  return <Badge tone={tone} className="tracking-[0.01em]">{getStockLabel(stockQty)}</Badge>;
}
