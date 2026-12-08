import { getDb } from '../../config/db.js';
import { dbBool, dbNow } from '../../utils/db.js';

export const categoriesRepository = {
  async listPublic() {
    return getDb()('categories').where({ is_active: dbBool(true) }).orderBy('sort_order', 'asc').orderBy('name_sr', 'asc');
  },
  async listAll() {
    return getDb()('categories').orderBy('sort_order', 'asc').orderBy('name_sr', 'asc');
  },
  async findById(id: number) {
    return getDb()('categories').where({ id }).first();
  },
  async findBySlug(slug: string) {
    return getDb()('categories').where({ slug }).first();
  },
  async create(data: any) {
    const db = getDb();
    const payload = { ...data, created_at: dbNow(), updated_at: dbNow() };
    await db('categories').insert(payload);
    return db('categories').where({ slug: data.slug }).first();
  },
  async update(id: number, data: any) {
    const db = getDb();
    await db('categories').where({ id }).update({ ...data, updated_at: dbNow() });
    return db('categories').where({ id }).first();
  },
  async countPlants(id: number) {
    const row = await getDb()('plants').where({ category_id: id }).count<{ count: string | number }>('id as count').first();
    return Number(row?.count ?? 0);
  },
  async countChildren(id: number) {
    const row = await getDb()('categories').where({ parent_id: id }).count<{ count: string | number }>('id as count').first();
    return Number(row?.count ?? 0);
  },
  async remove(id: number) {
    return getDb()('categories').where({ id }).delete();
  },
};
