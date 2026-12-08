import path from 'node:path';
import dotenv from 'dotenv';
import { repoRoot } from '../config/env.js';

dotenv.config({ path: path.join(repoRoot, '.env') });

import { getDb, closeDb } from '../config/db.js';
import { ensureMigrationsTable, listMigrationNames, resolveMigrationFile, runSqlFile } from './migrator.js';

async function migrate() {
  const db = getDb();
  await ensureMigrationsTable(db);

  const appliedRows = await db<{ name: string; batch: number }>('schema_migrations').select('name', 'batch');
  const applied = new Set(appliedRows.map((r) => r.name));
  const nextBatch = (appliedRows.reduce((max, r) => Math.max(max, r.batch), 0) || 0) + 1;

  const pending = listMigrationNames().filter((name) => !applied.has(name));
  if (pending.length === 0) {
    console.log('No pending migrations.');
    return;
  }

  for (const name of pending) {
    const file = resolveMigrationFile(name, 'up');
    if (!file) {
      throw new Error(`Missing migration file for ${name}`);
    }
    console.log(`Applying ${name}...`);
    await runSqlFile(db, file);
    await db('schema_migrations').insert({ name, batch: nextBatch });
  }

  console.log(`Applied ${pending.length} migration(s).`);
}

migrate()
  .catch((err) => {
    console.error('Migration failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDb();
  });
