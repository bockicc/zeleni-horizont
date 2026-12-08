import { z } from 'zod';

export const adminLoginSchema = z.object({
  email: z.string().trim().email('Unesite ispravnu email adresu.').max(160),
  password: z.string().min(8, 'Lozinka mora imati najmanje 8 karaktera.').max(128),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
