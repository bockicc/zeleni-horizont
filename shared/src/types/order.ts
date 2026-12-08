import type { PaymentMethod, OrderStatus } from '../constants/order-status.js';

export interface OrderItemInput {
  variantId: number;
  quantity: number;
}

export interface CheckoutRequest {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  courierNote?: string;
  paymentMethod: PaymentMethod;
  acceptTerms: true;
  items: OrderItemInput[];
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
}

export interface OrderItem {
  id: number;
  orderId: number;
  plantId: number;
  variantId: number;
  plantNameSnapshot: string;
  latinNameSnapshot: string;
  variantLabelSnapshot: string;
  skuSnapshot: string;
  unitPriceRsd: number;
  quantity: number;
  lineTotalRsd: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  courierNote: string | null;
  paymentMethod: PaymentMethod;
  deliveryNote: string | null;
  subtotalRsd: number;
  deliveryFeeRsd: number | null;
  totalRsd: number;
  status: OrderStatus;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  createdAt: string;
  updatedAt: string;
  items?: OrderItem[];
}
