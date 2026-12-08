// Schema reference for Phase 1. Source of truth is SQL migrations in ./migrations.
// Keep this file aligned when adding tables/columns in future phases.

export const TABLES = {
  categories: 'categories',
  plants: 'plants',
  plantVariants: 'plant_variants',
  plantImages: 'plant_images',
  orders: 'orders',
  orderItems: 'order_items',
  inquiries: 'inquiries',
  adminUsers: 'admin_users',
  schemaMigrations: 'schema_migrations',
} as const;
