import type { Knex } from 'knex';
import { getDb } from '../../config/db.js';
import { dbNow } from '../../utils/db.js';

export const ordersRepository = {
  db: () => getDb(),
  async findById(id: number, db: Knex = getDb()) {
    return db('orders').where({ id }).first();
  },
  async findByOrderNumber(orderNumber: string, db: Knex = getDb()) {
    return db('orders').where({ order_number: orderNumber }).first();
  },
  async list(db: Knex = getDb()) {
    return db('orders').orderBy('created_at', 'desc');
  },
  async listItems(orderId: number, db: Knex = getDb()) {
    return db('order_items').where({ order_id: orderId }).orderBy('id', 'asc');
  },
  async updateStatus(id: number, status: string, db: Knex = getDb()) {
    await db('orders').where({ id }).update({ status, updated_at: dbNow() });
    return db('orders').where({ id }).first();
  },
};
