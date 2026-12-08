import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { HttpError } from '../utils/httpError.js';
import { env } from '../config/env.js';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: {
        message: 'Neispravni podaci.',
        code: 'VALIDATION_ERROR',
        details: err.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      },
    });
  }

  if (err instanceof HttpError) {
    return res.status(err.status).json({
      error: {
        message: err.message,
        code: err.code,
        details: err.details,
      },
    });
  }

  const message = err instanceof Error ? err.message : 'Neočekivana greška servera.';
  if (!env.isProd) {
    console.error(err);
  }

  return res.status(500).json({
    error: {
      message: env.isProd ? 'Neočekivana greška servera.' : message,
      code: 'INTERNAL_SERVER_ERROR',
    },
  });
}
