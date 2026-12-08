import fs from 'node:fs';
import path from 'node:path';
import knex, { type Knex } from 'knex';
import { env, resolveFromRoot } from './env.js';

let dbInstance: Knex | null = null;

function createDb(): Knex {
  if (env.dbClient === 'pg') {
    return knex({
      client: 'pg',
      connection: env.databaseUrl,
      pool: { min: 0, max: 10 },
    });
  }

  const filename = resolveFromRoot(env.databaseUrl);
  fs.mkdirSync(path.dirname(filename), { recursive: true });

  return knex({
    client: 'sqlite3',
    connection: { filename },
    useNullAsDefault: true,
    pool: {
      afterCreate: (conn: any, done: (err: Error | null, conn: any) => void) => {
        conn.run('PRAGMA foreign_keys = ON;', (err: Error | null) => done(err, conn));
      },
    },
  });
}

export function getDb(): Knex {
  if (!dbInstance) dbInstance = createDb();
  return dbInstance;
}

export async function checkDbConnection(): Promise<boolean> {
  try {
    const db = getDb();
    await db.raw('select 1 as ok');
    return true;
  } catch {
    return false;
  }
}

export async function closeDb(): Promise<void> {
  if (dbInstance) {
    await dbInstance.destroy();
    dbInstance = null;
  }
}
