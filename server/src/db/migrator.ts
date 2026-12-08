import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Knex } from 'knex';
import { env } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const MIGRATIONS_DIR = path.join(__dirname, 'migrations');

export async function ensureMigrationsTable(db: Knex): Promise<void> {
  const exists = await db.schema.hasTable('schema_migrations');
  if (exists) return;
  await db.schema.createTable('schema_migrations', (t) => {
    t.increments('id').primary();
    t.string('name', 255).notNullable().unique();
    t.integer('batch').notNullable();
    t.timestamp('applied_at').notNullable().defaultTo(db.fn.now());
  });
}

export function listMigrationNames(): string[] {
  if (!fs.existsSync(MIGRATIONS_DIR)) return [];
  return fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql') && !f.includes('.down.'))
    .map((f) => f.replace(/\.sqlite\.sql$|\.pg\.sql$|\.sql$/, ''))
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .sort();
}

export function resolveMigrationFile(name: string, direction: 'up' | 'down' = 'up'): string | null {
  const dialect = env.dbClient === 'pg' ? 'pg' : 'sqlite';
  const suffix = direction === 'down' ? '.down' : '';
  const candidates = [
    `${name}${suffix}.${dialect}.sql`,
    `${name}${suffix}.sql`,
  ];
  for (const file of candidates) {
    const full = path.join(MIGRATIONS_DIR, file);
    if (fs.existsSync(full)) return full;
  }
  return null;
}

export function splitSql(sql: string): string[] {
  return sql
    .split(/;\s*(?:\r?\n|$)/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.startsWith('--'));
}

export async function runSqlFile(db: Knex, filePath: string): Promise<void> {
  const sql = fs.readFileSync(filePath, 'utf8');
  const statements = splitSql(sql);
  for (const statement of statements) {
    await db.raw(statement);
  }
}
