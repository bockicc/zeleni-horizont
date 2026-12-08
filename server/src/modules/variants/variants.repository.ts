import { getDb } from '../../config/db.js';
import { dbNow } from '../../utils/db.js';

export const variantsRepository = {
  async listByPlant(plantId: number) {
    return getDb()('plant_variants').where({ plant_id: plantId }).orderBy('price_rsd', 'asc');
  },
  async findById(id: number) {
    return getDb()('plant_variants').where({ id }).first();
  },
  async findBySku(sku: string) {
    return getDb()('plant_variants').where({ sku }).first();
  },
  async create(data: any) {
    const db = getDb();
    await db('plant_variants').insert({ ...data, created_at: dbNow(), updated_at: dbNow() });
    return db('plant_variants').where({ sku: data.sku }).first();
  },
  async update(id: number, data: any) {
    const db = getDb();
    await db('plant_variants').where({ id }).update({ ...data, updated_at: dbNow() });
    return db('plant_variants').where({ id }).first();
  },
  async countOrderReferences(id: number) {
    const row = await getDb()('order_items').where({ variant_id: id }).count<{ count: string | number }>('id as count').first();
    return Number(row?.count ?? 0);
  },
  async remove(id: number) {
    return getDb()('plant_variants').where({ id }).delete();
  },
};
