import { plantVariantSchema, type PlantVariant } from '@zeleni-horizont/shared';
import { HttpError } from '../../utils/httpError.js';
import { fromDbBool, toIso, dbBool } from '../../utils/db.js';
import { variantsRepository } from './variants.repository.js';

function mapVariant(row: any): PlantVariant {
  return {
    id: row.id, plantId: row.plant_id, label: row.label, heightRange: row.height_range ?? null,
    sku: row.sku, priceRsd: Number(row.price_rsd), stockQty: Number(row.stock_qty),
    isActive: fromDbBool(row.is_active), createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at),
  };
}

export const variantsService = {
  async listByPlant(plantId: number) {
    return (await variantsRepository.listByPlant(plantId)).map(mapVariant);
  },
  async create(plantId: number, input: unknown) {
    const data = plantVariantSchema.parse(input);
    const skuConflict = await variantsRepository.findBySku(data.sku);
    if (skuConflict) throw new HttpError(409, 'SKU već postoji.', 'CONFLICT');
    const row = await variantsRepository.create({
      plant_id: plantId,
      label: data.label,
      height_range: data.heightRange ?? null,
      sku: data.sku,
      price_rsd: data.priceRsd,
      stock_qty: data.stockQty,
      is_active: dbBool(data.isActive ?? true),
    });
    return mapVariant(row);
  },
  async update(id: number, input: unknown) {
    const existing = await variantsRepository.findById(id);
    if (!existing) throw new HttpError(404, 'Varijacija nije pronađena.', 'NOT_FOUND');
    const data = plantVariantSchema.partial().parse(input);
    if (data.sku && data.sku !== existing.sku) {
      const conflict = await variantsRepository.findBySku(data.sku);
      if (conflict) throw new HttpError(409, 'SKU već postoji.', 'CONFLICT');
    }
    const row = await variantsRepository.update(id, {
      ...(data.label !== undefined ? { label: data.label } : {}),
      ...(data.heightRange !== undefined ? { height_range: data.heightRange ?? null } : {}),
      ...(data.sku !== undefined ? { sku: data.sku } : {}),
      ...(data.priceRsd !== undefined ? { price_rsd: data.priceRsd } : {}),
      ...(data.stockQty !== undefined ? { stock_qty: data.stockQty } : {}),
      ...(data.isActive !== undefined ? { is_active: dbBool(data.isActive) } : {}),
    });
    return mapVariant(row);
  },
  async remove(id: number) {
    const existing = await variantsRepository.findById(id);
    if (!existing) throw new HttpError(404, 'Varijacija nije pronađena.', 'NOT_FOUND');
    const refs = await variantsRepository.countOrderReferences(id);
    if (refs > 0) {
      const row = await variantsRepository.update(id, { is_active: dbBool(false), stock_qty: 0 });
      return { mode: 'deactivated' as const, variant: mapVariant(row) };
    }
    await variantsRepository.remove(id);
    return { mode: 'deleted' as const, id };
  },
};
