import type { AdminUser } from '@zeleni-horizont/shared';

declare global {
  namespace Express {
    interface Request {
      authUser?: AdminUser;
    }
  }
}

export {};
