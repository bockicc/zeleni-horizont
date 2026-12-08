import { z } from 'zod';
import { SERVICE_TYPES } from '../constants/categories.js';

const serviceTypeKeys = SERVICE_TYPES.map((s) => s.key) as [string, ...string[]];

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Unesite ime i prezime.').max(120),
  phone: z.string().trim().min(6, 'Unesite ispravan broj telefona.').max(40),
  email: z.string().trim().email('Unesite ispravnu email adresu.').max(160),
  city: z.string().trim().min(2, 'Unesite mesto ili opštinu.').max(120),
  serviceType: z.enum(serviceTypeKeys, { errorMap: () => ({ message: 'Izaberite vrstu usluge.' }) }),
  message: z.string().trim().min(10, 'Poruka treba da ima najmanje 10 karaktera.').max(2000),
  itemSlug: z.string().trim().max(160).optional().or(z.literal('')),
  variantSku: z.string().trim().max(120).optional().or(z.literal('')),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'Potrebna je saglasnost za obradu podataka.' }),
  }),
  website: z.string().max(0).optional().or(z.literal('')), // honeypot
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(120).optional(),
  utmContent: z.string().max(120).optional(),
  utmTerm: z.string().max(120).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
