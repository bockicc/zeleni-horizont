import path from 'node:path';
import fs from 'node:fs';
import { env, resolveFromRoot } from './env.js';

export const uploadConfig = {
  dir: resolveFromRoot(env.uploadDir),
  maxFileSizeBytes: env.uploadMaxFileSizeMb * 1024 * 1024,
  allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'] as const,
};

export function ensureUploadDir(): void {
  fs.mkdirSync(uploadConfig.dir, { recursive: true });
}
