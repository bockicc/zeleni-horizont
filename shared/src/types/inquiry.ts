import type { InquiryStatus } from '../constants/order-status.js';
import type { ServiceType } from '../constants/categories.js';

export interface InquiryRequest {
  name: string;
  phone: string;
  email: string;
  city: string;
  serviceType: ServiceType;
  message: string;
  itemSlug?: string;
  variantSku?: string;
  privacyConsent: true;
  website?: string; // honeypot
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
}

export interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string;
  city: string;
  serviceType: ServiceType;
  message: string;
  itemSlug: string | null;
  variantSku: string | null;
  status: InquiryStatus;
  internalNote: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  createdAt: string;
  updatedAt: string;
}
