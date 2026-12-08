import type { Request, Response } from 'express';
import { authService } from './auth.service.js';

export const authController = {
  async login(req: Request, res: Response) {
    const { email, password } = req.body as { email: string; password: string };
    const result = await authService.login(email, password);
    res.json({ data: result });
  },

  async me(req: Request, res: Response) {
    const auth = (req as any).auth as { sub: number } | undefined;
    if (!auth?.sub) return res.status(401).json({ error: { message: 'Niste prijavljeni.', code: 'UNAUTHORIZED' } });
    const user = await authService.me(auth.sub);
    res.json({ data: user });
  },

  async logout(_req: Request, res: Response) {
    // JWT is stateless; client removes token. Endpoint exists for symmetry/future session support.
    res.json({ data: { ok: true } });
  },
};
