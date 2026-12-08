import { z } from 'zod';
import { LIGHT_REQUIREMENTS } from '../constants/categories.js';

const lightKeys = LIGHT_REQUIREMENTS.map((l) => l.key) as [string, ...string[]];

export const categorySchema = z.object({
  nameSr: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(160),
  description: z.string().trim().max(2000).optional().nullable(),
  imageUrl: z.string().trim().max(500).optional().nullable(),
  parentId: z.number().int().positive().optional().nullable(),
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const plantVariantSchema = z.object({
  label: z.string().trim().min(1).max(120),
  heightRange: z.string().trim().max(120).optional().nullable(),
  sku: z.string().trim().min(2).max(120),
  priceRsd: z.number().int().min(0),
  stockQty: z.number().int().min(0),
  isActive: z.boolean().default(true),
});

export const plantSchema = z.object({
  categoryId: z.number().int().positive(),
  nameSr: z.string().trim().min(2).max(160),
  latinName: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(180),
  shortDescription: z.string().trim().max(500).optional().nullable(),
  description: z.string().trim().max(10000).optional().nullable(),
  lightRequirement: z.enum(lightKeys).optional().nullable(),
  watering: z.string().trim().max(300).optional().nullable(),
  frostResistance: z.string().trim().max(300).optional().nullable(),
  maxHeight: z.string().trim().max(120).optional().nullable(),
  maxWidth: z.string().trim().max(120).optional().nullable(),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(300).optional().nullable(),
});

export type CategoryInput = z.infer<typeof categorySchema>;
export type PlantVariantInput = z.infer<typeof plantVariantSchema>;
export type PlantInput = z.infer<typeof plantSchema>;
