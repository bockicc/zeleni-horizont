import path from 'node:path';
import dotenv from 'dotenv';
import { repoRoot } from '../config/env.js';

dotenv.config({ path: path.join(repoRoot, '.env') });

import { getDb, closeDb } from '../config/db.js';
import { ensureMigrationsTable, resolveMigrationFile, runSqlFile } from './migrator.js';

async function rollback() {
  const db = getDb();
  await ensureMigrationsTable(db);

  const last = await (db('schema_migrations') as any).max('batch as batch').first();
  const batch = last?.batch as number | undefined;
  if (!batch) {
    console.log('No migrations to rollback.');
    return;
  }

  const rows = await db<{ name: string }>('schema_migrations')
    .where('batch', batch as number)
    .orderBy('id', 'desc')
    .select('name');

  for (const row of rows) {
    const file = resolveMigrationFile(row.name, 'down');
    if (!file) {
      throw new Error(`Missing rollback file for ${row.name}`);
    }
    console.log(`Rolling back ${row.name}...`);
    await runSqlFile(db, file);
    await db('schema_migrations').where({ name: row.name }).delete();
  }

  console.log(`Rolled back batch ${batch} (${rows.length} migration(s)).`);
}

rollback()
  .catch((err) => {
    console.error('Rollback failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDb();
  });
