import { getDb } from '../../config/db.js';
import { dbBool, dbNow } from '../../utils/db.js';

export interface PlantListQuery {
  q?: string;
  category?: string;
  categorySlugs?: string[];
  light?: string;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'name_asc';
  page: number;
  pageSize: number;
  offset: number;
  includeInactive?: boolean;
}

export const plantsRepository = {
  async list(query: PlantListQuery) {
    const db = getDb();
    const base = db('plants as p')
      .leftJoin('categories as c', 'p.category_id', 'c.id')
      .leftJoin('plant_variants as v', function () {
        this.on('v.plant_id', '=', 'p.id').andOnVal('v.is_active', '=', dbBool(true) as any);
      })
      .modify((qb) => {
        if (!query.includeInactive) qb.where('p.is_active', dbBool(true) as any).andWhere('c.is_active', dbBool(true) as any);
        if (query.q) {
          const q = `%${query.q.toLowerCase()}%`;
          qb.where((w) => w.whereRaw('LOWER(p.name_sr) LIKE ?', [q]).orWhereRaw('LOWER(p.latin_name) LIKE ?', [q]));
        }
        if (query.categorySlugs?.length) qb.whereIn('c.slug', query.categorySlugs);
        else if (query.category) qb.where('c.slug', query.category);
        if (query.light) qb.where('p.light_requirement', query.light);
        if (query.inStock) qb.where('v.stock_qty', '>', 0);
      })
      .groupBy('p.id', 'c.id', 'c.name_sr', 'c.slug')
      .modify((qb) => {
        if (query.minPrice !== undefined) qb.havingRaw('MIN(v.price_rsd) >= ?', [query.minPrice]);
        if (query.maxPrice !== undefined) qb.havingRaw('MIN(v.price_rsd) <= ?', [query.maxPrice]);
      });

    const countRow = await db.from(base.clone().clearSelect().clearOrder().select('p.id').as('sub')).count<{ count: string | number }>('id as count').first();
    const total = Number(countRow?.count ?? 0);

    const sortMap: Record<string, { col: string; dir: 'asc' | 'desc' }> = {
      newest: { col: 'p.created_at', dir: 'desc' },
      price_asc: { col: 'min_price_rsd', dir: 'asc' },
      price_desc: { col: 'min_price_rsd', dir: 'desc' },
      name_asc: { col: 'p.name_sr', dir: 'asc' },
    };
    const sort = (sortMap[query.sort ?? 'newest'] ?? sortMap.newest)!;

    const rows = await base
      .select(
        'p.*',
        'c.name_sr as category_name_sr',
        'c.slug as category_slug',
        db.raw('MIN(v.price_rsd) as min_price_rsd'),
        db.raw('MAX(v.price_rsd) as max_price_rsd'),
        db.raw('SUM(CASE WHEN v.stock_qty > 0 THEN v.stock_qty ELSE 0 END) as total_stock'),
      )
      .orderBy(sort.col, sort.dir)
      .limit(query.pageSize)
      .offset(query.offset);

    const plantIds = rows.map((r: any) => r.id);
    const images = plantIds.length
      ? await db('plant_images').whereIn('plant_id', plantIds).orderBy([{ column: 'is_primary', order: 'desc' }, { column: 'sort_order', order: 'asc' }])
      : [];

    return { rows, images, total };
  },

  async findBySlug(slug: string, includeInactive = false) {
    const db = getDb();
    const q = db('plants as p').leftJoin('categories as c', 'p.category_id', 'c.id').select('p.*', 'c.name_sr as category_name_sr', 'c.slug as category_slug').where('p.slug', slug);
    if (!includeInactive) q.andWhere('p.is_active', dbBool(true) as any);
    return q.first();
  },

  async findById(id: number) {
    return getDb()('plants').where({ id }).first();
  },

  async getVariants(plantId: number, includeInactive = false) {
    const q = getDb()('plant_variants').where({ plant_id: plantId }).orderBy('price_rsd', 'asc');
    if (!includeInactive) q.andWhere('is_active', dbBool(true) as any);
    return q;
  },

  async getImages(plantId: number) {
    return getDb()('plant_images').where({ plant_id: plantId }).orderBy([{ column: 'is_primary', order: 'desc' }, { column: 'sort_order', order: 'asc' }]);
  },

  async create(data: any) {
    const db = getDb();
    await db('plants').insert({ ...data, created_at: dbNow(), updated_at: dbNow() });
    return db('plants').where({ slug: data.slug }).first();
  },

  async update(id: number, data: any) {
    const db = getDb();
    await db('plants').where({ id }).update({ ...data, updated_at: dbNow() });
    return db('plants').where({ id }).first();
  },

  async remove(id: number) {
    return getDb()('plants').where({ id }).delete();
  },

  async countOrderReferences(id: number) {
    const row = await getDb()('order_items').where({ plant_id: id }).count<{ count: string | number }>('id as count').first();
    return Number(row?.count ?? 0);
  },

  async listRelated(categoryId: number, excludePlantId: number, limit = 4) {
    const db = getDb();
    const rows = await db('plants as p')
      .leftJoin('categories as c', 'c.id', 'p.category_id')
      .leftJoin('plant_variants as v', function () { this.on('v.plant_id', '=', 'p.id').andOnVal('v.is_active', '=', dbBool(true) as any); })
      .select('p.*', 'c.name_sr as category_name_sr', 'c.slug as category_slug', db.raw('MIN(v.price_rsd) as min_price_rsd'), db.raw('SUM(CASE WHEN v.stock_qty > 0 THEN v.stock_qty ELSE 0 END) as total_stock'))
      .where('p.category_id', categoryId)
      .andWhereNot('p.id', excludePlantId)
      .andWhere('p.is_active', dbBool(true) as any)
      .groupBy('p.id', 'c.name_sr', 'c.slug')
      .orderBy('p.is_featured', 'desc')
      .limit(limit);
    const ids = rows.map((r: any) => r.id);
    const images = ids.length ? await db('plant_images').whereIn('plant_id', ids).orderBy([{ column: 'is_primary', order: 'desc' }, { column: 'sort_order', order: 'asc' }]) : [];
    return { rows, images };
  },
};
