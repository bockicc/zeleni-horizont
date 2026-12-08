import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';
import type { AdminUser } from '@zeleni-horizont/shared';

interface JwtPayload {
  sub: number;
  email: string;
  role: 'admin';
}

export function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7).trim() : null;

  if (!token) {
    return next(new HttpError(401, 'Potrebna je prijava.', 'UNAUTHORIZED'));
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret) as unknown as JwtPayload;
    req.authUser = {
      id: payload.sub,
      email: payload.email,
      name: '',
      role: payload.role,
      lastLoginAt: null,
      createdAt: '',
      updatedAt: '',
    } as AdminUser;
    // Minimal payload on request; routes can load full user if needed.
    (req as any).auth = payload;
    return next();
  } catch {
    return next(new HttpError(401, 'Sesija je istekla ili nije važeća.', 'INVALID_TOKEN'));
  }
}
