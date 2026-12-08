import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function findRepoRoot(): string {
  let current = process.cwd();
  for (let i = 0; i < 8; i++) {
    const pkg = path.join(current, 'package.json');
    if (fs.existsSync(pkg)) {
      try {
        const raw = JSON.parse(fs.readFileSync(pkg, 'utf8')) as { workspaces?: unknown };
        if (raw.workspaces) return current;
      } catch { /* ignore */ }
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return path.resolve(__dirname, '../../../..');
}

export const repoRoot = findRepoRoot();
dotenv.config({ path: path.join(repoRoot, '.env') });

const nodeEnv = process.env.NODE_ENV ?? 'development';
const dbClientRaw = (process.env.DB_CLIENT ?? 'sqlite3').toLowerCase();

function toInt(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

export const env = {
  nodeEnv,
  isProd: nodeEnv === 'production',
  port: toInt(process.env.PORT, 4000),
  appBaseUrl: process.env.APP_BASE_URL ?? 'http://localhost:5173',
  apiBaseUrl: process.env.API_BASE_URL ?? 'http://localhost:4000',
  dbClient: dbClientRaw === 'pg' || dbClientRaw === 'postgres' || dbClientRaw === 'postgresql' ? 'pg' : 'sqlite3',
  databaseUrl: process.env.DATABASE_URL ?? './server/data/dev.sqlite3',
  jwtSecret: process.env.JWT_SECRET ?? '[PLACEHOLDER_JWT_SECRET]',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  adminSeedEmail: process.env.ADMIN_SEED_EMAIL ?? '[PLACEHOLDER_ADMIN_EMAIL]',
  adminSeedPassword: process.env.ADMIN_SEED_PASSWORD ?? '[PLACEHOLDER_ADMIN_PASSWORD]',
  adminSeedName: process.env.ADMIN_SEED_NAME ?? '[PLACEHOLDER_ADMIN_NAME]',
  emailProvider: process.env.EMAIL_PROVIDER ?? 'console',
  emailFrom: process.env.EMAIL_FROM ?? 'Zeleni Horizont <[PLACEHOLDER_EMAIL]>',
  emailToNursery: process.env.EMAIL_TO_NURSERY ?? '[PLACEHOLDER_EMAIL]',
  uploadDir: process.env.UPLOAD_DIR ?? './server/uploads',
  uploadMaxFileSizeMb: toInt(process.env.UPLOAD_MAX_FILE_SIZE_MB, 5),
} as const;

export function resolveFromRoot(p: string): string {
  if (path.isAbsolute(p)) return p;
  const normalized = p.replace(/\\/g, '/');
  if (normalized.startsWith('./')) return path.resolve(repoRoot, normalized.slice(2));
  return path.resolve(repoRoot, normalized);
}
