DROP INDEX IF EXISTS idx_categories_parent_id;
-- SQLite does not support DROP COLUMN in older versions; parent_id column remains on rollback.