CREATE TABLE IF NOT EXISTS categories (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name_sr TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS plants (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  name_sr TEXT NOT NULL,
  latin_name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT,
  description TEXT,
  light_requirement TEXT,
  watering TEXT,
  frost_resistance TEXT,
  max_height TEXT,
  max_width TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS plant_variants (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  plant_id INTEGER NOT NULL REFERENCES plants(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  height_range TEXT,
  sku TEXT NOT NULL UNIQUE,
  price_rsd INTEGER NOT NULL CHECK (price_rsd >= 0),
  stock_qty INTEGER NOT NULL DEFAULT 0 CHECK (stock_qty >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS plant_images (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  plant_id INTEGER NOT NULL REFERENCES plants(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_sr TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_number TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  courier_note TEXT,
  payment_method TEXT NOT NULL,
  delivery_note TEXT,
  subtotal_rsd INTEGER NOT NULL CHECK (subtotal_rsd >= 0),
  delivery_fee_rsd INTEGER,
  total_rsd INTEGER NOT NULL CHECK (total_rsd >= 0),
  status TEXT NOT NULL DEFAULT 'nova',
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  utm_term TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  plant_id INTEGER NOT NULL REFERENCES plants(id) ON DELETE RESTRICT,
  variant_id INTEGER NOT NULL REFERENCES plant_variants(id) ON DELETE RESTRICT,
  plant_name_snapshot TEXT NOT NULL,
  latin_name_snapshot TEXT NOT NULL,
  variant_label_snapshot TEXT NOT NULL,
  sku_snapshot TEXT NOT NULL,
  unit_price_rsd INTEGER NOT NULL CHECK (unit_price_rsd >= 0),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  line_total_rsd INTEGER NOT NULL CHECK (line_total_rsd >= 0)
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  service_type TEXT NOT NULL,
  message TEXT NOT NULL,
  item_slug TEXT,
  variant_sku TEXT,
  status TEXT NOT NULL DEFAULT 'novo',
  internal_note TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  utm_term TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_plants_category_id ON plants(category_id);
CREATE INDEX IF NOT EXISTS idx_plants_is_active ON plants(is_active);
CREATE INDEX IF NOT EXISTS idx_plants_is_featured ON plants(is_featured);
CREATE INDEX IF NOT EXISTS idx_variants_plant_id ON plant_variants(plant_id);
CREATE INDEX IF NOT EXISTS idx_images_plant_id ON plant_images(plant_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at);
