import type { LightRequirement } from '../constants/categories.js';

export interface Category {
  id: number;
  parentId: number | null;
  nameSr: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PlantImage {
  id: number;
  plantId: number;
  url: string;
  altSr: string;
  sortOrder: number;
  isPrimary: boolean;
  createdAt: string;
}

export interface PlantVariant {
  id: number;
  plantId: number;
  label: string;
  heightRange: string | null;
  sku: string;
  priceRsd: number;
  stockQty: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Plant {
  id: number;
  categoryId: number;
  nameSr: string;
  latinName: string;
  slug: string;
  shortDescription: string | null;
  description: string | null;
  lightRequirement: LightRequirement | null;
  watering: string | null;
  frostResistance: string | null;
  maxHeight: string | null;
  maxWidth: string | null;
  isFeatured: boolean;
  isActive: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  createdAt: string;
  updatedAt: string;
  category?: Category;
  variants?: PlantVariant[];
  images?: PlantImage[];
}

export interface CatalogFilters {
  q?: string;
  category?: string;
  light?: LightRequirement;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'name_asc';
  page?: number;
  pageSize?: number;
}
