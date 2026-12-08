export const LOW_STOCK_THRESHOLD = 4;

export type StockState = 'in_stock' | 'low_stock' | 'out_of_stock';

export function getStockState(quantity: number): StockState {
  if (quantity <= 0) return 'out_of_stock';
  if (quantity <= LOW_STOCK_THRESHOLD) return 'low_stock';
  return 'in_stock';
}

export function getStockLabel(quantity: number): string {
  const state = getStockState(quantity);
  if (state === 'out_of_stock') return 'Rasprodato';
  if (state === 'low_stock') return `Još samo ${quantity} na stanju`;
  return 'Na stanju';
}
