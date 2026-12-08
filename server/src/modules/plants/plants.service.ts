import { plantSchema, PLANT_GROUPS, type Plant, type PlantVariant, type PlantImage } from '@zeleni-horizont/shared';
import { HttpError } from '../../utils/httpError.js';
import { fromDbBool, toIso, dbBool } from '../../utils/db.js';
import { slugify } from '../../utils/slug.js';
import { getPagination, paginated } from '../../utils/pagination.js';
import { plantsRepository } from './plants.repository.js';

function mapImage(row: any): PlantImage {
  return { id: row.id, plantId: row.plant_id, url: row.url, altSr: row.alt_sr ?? '', sortOrder: Number(row.sort_order ?? 0), isPrimary: fromDbBool(row.is_primary), createdAt: toIso(row.created_at) };
}
function mapVariant(row: any): PlantVariant {
  return { id: row.id, plantId: row.plant_id, label: row.label, heightRange: row.height_range ?? null, sku: row.sku, priceRsd: Number(row.price_rsd), stockQty: Number(row.stock_qty), isActive: fromDbBool(row.is_active), createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at) };
}
function mapPlant(row: any, images: any[] = [], variants: any[] = []): Plant & { minPriceRsd?: number | null; totalStock?: number } {
  return {
    id: row.id,
    categoryId: row.category_id,
    nameSr: row.name_sr,
    latinName: row.latin_name,
    slug: row.slug,
    shortDescription: row.short_description ?? null,
    description: row.description ?? null,
    lightRequirement: row.light_requirement ?? null,
    watering: row.watering ?? null,
    frostResistance: row.frost_resistance ?? null,
    maxHeight: row.max_height ?? null,
    maxWidth: row.max_width ?? null,
    isFeatured: fromDbBool(row.is_featured),
    isActive: fromDbBool(row.is_active),
    seoTitle: row.seo_title ?? null,
    seoDescription: row.seo_description ?? null,
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
    category: row.category_slug ? { id: row.category_id, parentId: row.category_parent_id == null ? null : Number(row.category_parent_id), nameSr: row.category_name_sr, slug: row.category_slug, description: null, imageUrl: null, sortOrder: 0, isActive: true, createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at) } : undefined,
    images: images.map(mapImage),
    variants: variants.map(mapVariant),
    minPriceRsd: row.min_price_rsd == null ? null : Number(row.min_price_rsd),
    totalStock: row.total_stock == null ? undefined : Number(row.total_stock),
  };
}

export const plantsService = {
  async list(query: Record<string, unknown>, includeInactive = false) {
    const { page, pageSize, offset } = getPagination(query);
    const sort = ['newest', 'price_asc', 'price_desc', 'name_asc'].includes(String(query.sort)) ? String(query.sort) as any : 'newest';
    const groupKey = typeof query.group === 'string' ? query.group : undefined;
    const group = groupKey ? PLANT_GROUPS.find((g) => g.key === groupKey) : undefined;
    const categorySlugs = group ? [...group.slugs] : undefined;
    const category = !group && typeof query.category === 'string' ? query.category : undefined;
    const result = await plantsRepository.list({
      q: typeof query.q === 'string' ? query.q : undefined,
      category,
      categorySlugs,
      light: typeof query.light === 'string' ? query.light : undefined,
      inStock: query.inStock === 'true' || query.inStock === true,
      minPrice: query.minPrice ? Number(query.minPrice) : undefined,
      maxPrice: query.maxPrice ? Number(query.maxPrice) : undefined,
      sort, page, pageSize, offset, includeInactive,
    });
    const imagesByPlant = new Map<number, any[]>();
    for (const img of result.images) {
      const arr = imagesByPlant.get(img.plant_id) ?? [];
      arr.push(img);
      imagesByPlant.set(img.plant_id, arr);
    }
    return paginated(result.rows.map((r: any) => mapPlant(r, (imagesByPlant.get(r.id) ?? []).slice(0, 1))), result.total, page, pageSize);
  },

  async getBySlug(slug: string, includeInactive = false) {
    const row = await plantsRepository.findBySlug(slug, includeInactive);
    if (!row) throw new HttpError(404, 'Biljka nije pronađena.', 'NOT_FOUND');
    const [variants, images, related] = await Promise.all([
      plantsRepository.getVariants(row.id, includeInactive),
      plantsRepository.getImages(row.id),
      plantsRepository.listRelated(row.category_id, row.id, 4),
    ]);
    const plant = mapPlant(row, images, variants);
    const relatedMapped = related.rows.map((r: any) => mapPlant(r, related.images.filter((i: any) => i.plant_id === r.id).slice(0, 1)));
    return { ...plant, relatedPlants: relatedMapped };
  },

  async create(input: unknown) {
    const data = plantSchema.parse(input);
    const slug = slugify(data.slug || data.nameSr);
    const existing = await plantsRepository.findBySlug(slug, true);
    if (existing) throw new HttpError(409, 'Biljka sa ovim slug-om već postoji.', 'CONFLICT');
    const row = await plantsRepository.create({
      category_id: data.categoryId,
      name_sr: data.nameSr,
      latin_name: data.latinName,
      slug,
      short_description: data.shortDescription ?? null,
      description: data.description ?? null,
      light_requirement: data.lightRequirement ?? null,
      watering: data.watering ?? null,
      frost_resistance: data.frostResistance ?? null,
      max_height: data.maxHeight ?? null,
      max_width: data.maxWidth ?? null,
      is_featured: dbBool(data.isFeatured ?? false),
      is_active: dbBool(data.isActive ?? true),
      seo_title: data.seoTitle ?? null,
      seo_description: data.seoDescription ?? null,
    });
    return this.getBySlug(row.slug, true);
  },

  async update(id: number, input: unknown) {
    const existing = await plantsRepository.findById(id);
    if (!existing) throw new HttpError(404, 'Biljka nije pronađena.', 'NOT_FOUND');
    const data = plantSchema.partial().parse(input);
    const slug = data.slug ? slugify(data.slug) : data.nameSr ? slugify(data.nameSr) : existing.slug;
    if (slug !== existing.slug) {
      const conflict = await plantsRepository.findBySlug(slug, true);
      if (conflict) throw new HttpError(409, 'Biljka sa ovim slug-om već postoji.', 'CONFLICT');
    }
    await plantsRepository.update(id, {
      ...(data.categoryId !== undefined ? { category_id: data.categoryId } : {}),
      ...(data.nameSr !== undefined ? { name_sr: data.nameSr } : {}),
      ...(data.latinName !== undefined ? { latin_name: data.latinName } : {}),
      slug,
      ...(data.shortDescription !== undefined ? { short_description: data.shortDescription ?? null } : {}),
      ...(data.description !== undefined ? { description: data.description ?? null } : {}),
      ...(data.lightRequirement !== undefined ? { light_requirement: data.lightRequirement ?? null } : {}),
      ...(data.watering !== undefined ? { watering: data.watering ?? null } : {}),
      ...(data.frostResistance !== undefined ? { frost_resistance: data.frostResistance ?? null } : {}),
      ...(data.maxHeight !== undefined ? { max_height: data.maxHeight ?? null } : {}),
      ...(data.maxWidth !== undefined ? { max_width: data.maxWidth ?? null } : {}),
      ...(data.isFeatured !== undefined ? { is_featured: dbBool(data.isFeatured) } : {}),
      ...(data.isActive !== undefined ? { is_active: dbBool(data.isActive) } : {}),
      ...(data.seoTitle !== undefined ? { seo_title: data.seoTitle ?? null } : {}),
      ...(data.seoDescription !== undefined ? { seo_description: data.seoDescription ?? null } : {}),
    });
    const row = await plantsRepository.findById(id);
    return this.getBySlug(row.slug, true);
  },

  async remove(id: number) {
    const existing = await plantsRepository.findById(id);
    if (!existing) throw new HttpError(404, 'Biljka nije pronađena.', 'NOT_FOUND');
    const refs = await plantsRepository.countOrderReferences(id);
    if (refs > 0) {
      await plantsRepository.update(id, { is_active: dbBool(false) });
      const row = await plantsRepository.findById(id);
      return { mode: 'deactivated' as const, plant: await this.getBySlug(row.slug, true) };
    }
    await plantsRepository.remove(id);
    return { mode: 'deleted' as const, id };
  },
};
