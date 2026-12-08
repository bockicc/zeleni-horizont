export interface CartItem {
  plantId: number;
  variantId: number;
  slug: string;
  nameSr: string;
  latinName: string;
  variantLabel: string;
  sku: string;
  unitPriceRsd: number;
  quantity: number;
  imageUrl: string | null;
  stockQty: number;
}

export interface CartState {
  items: CartItem[];
  updatedAt: string;
}
