import type { CorsOptions } from 'cors';
import { env } from './env.js';

const allowedOrigins = [env.appBaseUrl, 'http://localhost:5173', 'http://127.0.0.1:5173'];

export const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
};
