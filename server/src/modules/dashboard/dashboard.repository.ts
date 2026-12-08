import { getDb } from '../../config/db.js';
import { dbBool } from '../../utils/db.js';

export const dashboardRepository = {
  async countOrdersByStatus(status: string) {
    const row = await getDb()('orders').where({ status }).count<{ count: string | number }>('id as count').first();
    return Number(row?.count ?? 0);
  },
  async recentOrders(limit = 5) {
    return getDb()('orders').orderBy('created_at', 'desc').limit(limit);
  },
  async countInquiriesByStatus(status: string) {
    const row = await getDb()('inquiries').where({ status }).count<{ count: string | number }>('id as count').first();
    return Number(row?.count ?? 0);
  },
  async recentInquiries(limit = 5) {
    return getDb()('inquiries').orderBy('created_at', 'desc').limit(limit);
  },
  async lowStockVariants() {
    return getDb()('plant_variants as v')
      .leftJoin('plants as p', 'v.plant_id', 'p.id')
      .select('v.id', 'v.plant_id', 'v.label', 'v.sku', 'v.stock_qty', 'p.name_sr', 'p.slug')
      .where('v.is_active', dbBool(true) as any)
      .andWhere('v.stock_qty', '>', 0)
      .andWhere('v.stock_qty', '<=', 4)
      .orderBy('v.stock_qty', 'asc');
  },
  async outOfStockVariants() {
    return getDb()('plant_variants as v')
      .leftJoin('plants as p', 'v.plant_id', 'p.id')
      .select('v.id', 'v.plant_id', 'v.label', 'v.sku', 'v.stock_qty', 'p.name_sr', 'p.slug')
      .where('v.is_active', dbBool(true) as any)
      .andWhere('v.stock_qty', '<=', 0)
      .orderBy('p.name_sr', 'asc');
  },
};
