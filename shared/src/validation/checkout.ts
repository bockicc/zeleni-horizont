import { z } from 'zod';
import { PAYMENT_METHODS } from '../constants/order-status.js';

export const checkoutItemSchema = z.object({
  variantId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(9999),
});

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, 'Unesite ime i prezime.').max(120),
  phone: z.string().trim().min(6, 'Unesite ispravan broj telefona.').max(40),
  email: z.string().trim().email('Unesite ispravnu email adresu.').max(160),
  address: z.string().trim().min(5, 'Unesite adresu za dostavu.').max(200),
  city: z.string().trim().min(2, 'Unesite grad ili opštinu.').max(120),
  courierNote: z.string().trim().max(500).optional().or(z.literal('')),
  paymentMethod: z.enum(PAYMENT_METHODS, { errorMap: () => ({ message: 'Izaberite način plaćanja.' }) }),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: 'Potrebno je da prihvatite uslove kupovine.' }),
  }),
  items: z.array(checkoutItemSchema).min(1, 'Korpa je prazna.'),
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(120).optional(),
  utmContent: z.string().max(120).optional(),
  utmTerm: z.string().max(120).optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
