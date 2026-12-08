import { Router } from 'express';
import { env } from '../config/env.js';
import { checkDbConnection } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const healthRouter = Router();

healthRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const dbConnected = await checkDbConnection();
    const statusCode = dbConnected ? 200 : 503;
    res.status(statusCode).json({
      status: dbConnected ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      environment: env.nodeEnv,
      db: {
        client: env.dbClient,
        connected: dbConnected,
      },
    });
  }),
);
