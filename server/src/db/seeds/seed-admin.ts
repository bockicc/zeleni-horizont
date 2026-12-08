import type { Knex } from 'knex';
import bcrypt from 'bcryptjs';
import { env } from '../../config/env.js';

function isPlaceholder(value: string): boolean {
  return !value || value.includes('[PLACEHOLDER');
}

export async function seedAdmin(db: Knex): Promise<void> {
  if (isPlaceholder(env.adminSeedEmail) || isPlaceholder(env.adminSeedPassword)) {
    console.log('Admin seed skipped: set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in .env to create an admin user.');
    return;
  }

  const email = env.adminSeedEmail.toLowerCase();
  const existingAdmin = await db('admin_users').where({ email }).first();
  if (existingAdmin) {
    console.log('Admin user already exists; skipping.');
    return;
  }

  const passwordHash = await bcrypt.hash(env.adminSeedPassword, 12);
  await db('admin_users').insert({
    email,
    password_hash: passwordHash,
    name: isPlaceholder(env.adminSeedName) ? 'Administrator' : env.adminSeedName,
    role: 'admin',
  });
  console.log('Admin user seeded from environment variables.');
}
