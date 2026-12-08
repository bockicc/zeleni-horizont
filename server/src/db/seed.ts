import path from 'node:path';
import dotenv from 'dotenv';
import { repoRoot } from '../config/env.js';

dotenv.config({ path: path.join(repoRoot, '.env') });

import { getDb, closeDb } from '../config/db.js';
import { seedDev } from './seeds/seed-dev.js';
import { seedAdmin } from './seeds/seed-admin.js';

async function seed() {
  const db = getDb();
  await seedDev(db);
  await seedAdmin(db);
  console.log('Seed completed.');
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDb();
  });
