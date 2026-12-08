import rateLimit from 'express-rate-limit';

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: { message: 'Previše pokušaja prijave. Pokušajte ponovo kasnije.', code: 'RATE_LIMITED' } },
});

export const publicFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: { message: 'Previše zahteva. Pokušajte ponovo kasnije.', code: 'RATE_LIMITED' } },
});
