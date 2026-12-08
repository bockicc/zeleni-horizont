import { describe, it, expect } from 'vitest';
import { inquirySchema, checkoutSchema } from '@zeleni-horizont/shared';

describe('shared validation', () => {
  it('rejects inquiry without privacy consent', () => {
    const result = inquirySchema.safeParse({
      name: 'Test Korisnik',
      phone: '+381601234567',
      email: 'test@example.com',
      city: 'Beograd',
      serviceType: 'konsultacije',
      message: 'Potrebne su konsultacije za dvorište.',
      privacyConsent: false,
    });
    expect(result.success).toBe(false);
  });

  it('rejects checkout with empty cart', () => {
    const result = checkoutSchema.safeParse({
      customerName: 'Test Korisnik',
      phone: '+381601234567',
      email: 'test@example.com',
      address: 'Ulica 1',
      city: 'Beograd',
      paymentMethod: 'pouzecem',
      acceptTerms: true,
      items: [],
    });
    expect(result.success).toBe(false);
  });
});
