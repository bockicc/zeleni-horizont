import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { getDb } from '../../config/db.js';
import { HttpError } from '../../utils/httpError.js';
import { verifyPassword } from './password.js';
import type { AdminUser } from '@zeleni-horizont/shared';

function toAdminUser(row: any): AdminUser {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: 'admin',
    lastLoginAt: row.last_login_at ? new Date(row.last_login_at).toISOString() : null,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

export const authService = {
  async login(email: string, password: string) {
    const db = getDb();
    const user = await db('admin_users').where({ email: email.toLowerCase() }).first();
    if (!user) throw new HttpError(401, 'Neispravni podaci za prijavu.', 'INVALID_CREDENTIALS');

    const ok = await verifyPassword(password, user.password_hash);
    if (!ok) throw new HttpError(401, 'Neispravni podaci za prijavu.', 'INVALID_CREDENTIALS');

    const now = env.dbClient === 'sqlite3' ? new Date().toISOString() : new Date();
    await db('admin_users').where({ id: user.id }).update({ last_login_at: now, updated_at: now });
    const updated = await db('admin_users').where({ id: user.id }).first();

    const token = jwt.sign(
      { sub: user.id, email: user.email, role: 'admin' },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn } as jwt.SignOptions,
    );

    return { token, user: toAdminUser(updated ?? user) };
  },

  async me(userId: number) {
    const db = getDb();
    const user = await db('admin_users').where({ id: userId }).first();
    if (!user) throw new HttpError(401, 'Sesija nije važeća.', 'UNAUTHORIZED');
    return toAdminUser(user);
  },
};
