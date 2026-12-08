import { getDb } from '../../config/db.js';
import { dbNow } from '../../utils/db.js';

export const inquiriesRepository = {
  async create(data: any) {
    const db = getDb();
    await db('inquiries').insert({ ...data, created_at: dbNow(), updated_at: dbNow() });
    return db('inquiries').orderBy('id', 'desc').first();
  },
  async list() {
    return getDb()('inquiries').orderBy('created_at', 'desc');
  },
  async findById(id: number) {
    return getDb()('inquiries').where({ id }).first();
  },
  async update(id: number, data: any) {
    const db = getDb();
    await db('inquiries').where({ id }).update({ ...data, updated_at: dbNow() });
    return db('inquiries').where({ id }).first();
  },
};
