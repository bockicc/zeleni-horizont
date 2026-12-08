import { categorySchema, type Category } from '@zeleni-horizont/shared';
import { HttpError } from '../../utils/httpError.js';
import { fromDbBool, toIso, dbBool } from '../../utils/db.js';
import { slugify } from '../../utils/slug.js';
import { categoriesRepository } from './categories.repository.js';

function mapCategory(row: any): Category {
  return {
    id: row.id,
    parentId: row.parent_id == null ? null : Number(row.parent_id),
    nameSr: row.name_sr,
    slug: row.slug,
    description: row.description ?? null,
    imageUrl: row.image_url ?? null,
    sortOrder: Number(row.sort_order ?? 0),
    isActive: fromDbBool(row.is_active),
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  };
}

export const categoriesService = {
  async listPublic() {
    const rows = await categoriesRepository.listPublic();
    return rows.map(mapCategory);
  },
  async listAll() {
    const rows = await categoriesRepository.listAll();
    return rows.map(mapCategory);
  },
  async getBySlug(slug: string) {
    const row = await categoriesRepository.findBySlug(slug);
    if (!row || !fromDbBool(row.is_active)) throw new HttpError(404, 'Kategorija nije pronađena.', 'NOT_FOUND');
    return mapCategory(row);
  },
  async create(input: unknown) {
    const data = categorySchema.parse(input);
    const slug = slugify(data.slug || data.nameSr);
    const existing = await categoriesRepository.findBySlug(slug);
    if (existing) throw new HttpError(409, 'Kategorija sa ovim slug-om već postoji.', 'CONFLICT');
    const parentId = data.parentId ?? null;
    if (parentId) {
      const parent = await categoriesRepository.findById(parentId);
      if (!parent) throw new HttpError(400, 'Nadređena kategorija ne postoji.', 'VALIDATION_ERROR');
      if (parent.parent_id != null) {
        const grandParent = await categoriesRepository.findById(Number(parent.parent_id));
        if (!grandParent || grandParent.parent_id != null) {
          throw new HttpError(400, 'Dozvoljena su najviše 3 nivoa kategorija.', 'VALIDATION_ERROR');
        }
      }
    }
    const row = await categoriesRepository.create({
      name_sr: data.nameSr,
      slug,
      description: data.description ?? null,
      image_url: data.imageUrl ?? null,
      parent_id: parentId,
      sort_order: data.sortOrder ?? 0,
      is_active: dbBool(data.isActive ?? true),
    });
    return mapCategory(row);
  },
  async update(id: number, input: unknown) {
    const existing = await categoriesRepository.findById(id);
    if (!existing) throw new HttpError(404, 'Kategorija nije pronađena.', 'NOT_FOUND');
    const data = categorySchema.partial().parse(input);
    const slug = data.slug ? slugify(data.slug) : data.nameSr ? slugify(data.nameSr) : existing.slug;
    if (slug !== existing.slug) {
      const conflict = await categoriesRepository.findBySlug(slug);
      if (conflict) throw new HttpError(409, 'Kategorija sa ovim slug-om već postoji.', 'CONFLICT');
    }
    let parentId = existing.parent_id == null ? null : Number(existing.parent_id);
    if (data.parentId !== undefined) {
      parentId = data.parentId ?? null;
      if (parentId === id) throw new HttpError(400, 'Kategorija ne može biti sama sebi nadređena.', 'VALIDATION_ERROR');
      if (parentId) {
        const parent = await categoriesRepository.findById(parentId);
        if (!parent) throw new HttpError(400, 'Nadređena kategorija ne postoji.', 'VALIDATION_ERROR');
        const parentIsLevel1 = parent.parent_id != null;
        if (parentIsLevel1) {
          const grandParent = await categoriesRepository.findById(Number(parent.parent_id));
          if (!grandParent || grandParent.parent_id != null) {
            throw new HttpError(400, 'Dozvoljena su najviše 3 nivoa kategorija.', 'VALIDATION_ERROR');
          }
        }
        const childCount = await categoriesRepository.countChildren(id);
        if (childCount > 0 && parentIsLevel1) {
          throw new HttpError(400, 'Kategorija koja ima potkategorije ne može biti pomerena na ovaj nivo (maks. 3 nivoa).', 'VALIDATION_ERROR');
        }
      }
    }
    const row = await categoriesRepository.update(id, {
      ...(data.nameSr !== undefined ? { name_sr: data.nameSr } : {}),
      slug,
      ...(data.description !== undefined ? { description: data.description ?? null } : {}),
      ...(data.imageUrl !== undefined ? { image_url: data.imageUrl ?? null } : {}),
      ...(data.parentId !== undefined ? { parent_id: parentId } : {}),
      ...(data.sortOrder !== undefined ? { sort_order: data.sortOrder } : {}),
      ...(data.isActive !== undefined ? { is_active: dbBool(data.isActive) } : {}),
    });
    return mapCategory(row);
  },
  async remove(id: number) {
    const existing = await categoriesRepository.findById(id);
    if (!existing) throw new HttpError(404, 'Kategorija nije pronađena.', 'NOT_FOUND');
    const [plantRefs, childRefs] = await Promise.all([categoriesRepository.countPlants(id), categoriesRepository.countChildren(id)]);
    if (plantRefs > 0 || childRefs > 0) {
      const row = await categoriesRepository.update(id, { is_active: dbBool(false) });
      return { mode: 'deactivated' as const, category: mapCategory(row) };
    }
    await categoriesRepository.remove(id);
    return { mode: 'deleted' as const, id };
  },
};
