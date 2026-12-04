const { pool } = require('../config/db');

const SORT_MAP = {
  popular: 'p.units_sold DESC, p.id DESC',
  newest: 'p.created_at DESC, p.id DESC',
  price_asc: 'COALESCE(p.discount_price, p.mrp) ASC, p.id DESC',
  price_desc: 'COALESCE(p.discount_price, p.mrp) DESC, p.id DESC',
};

async function getActiveCategories() {
  const [rows] = await pool.query(
    `SELECT
       c.id,
       c.name,
       c.slug,
       c.description,
       c.image_url,
       c.display_order,
       COUNT(p.id) AS product_count
     FROM categories c
     LEFT JOIN products p
       ON p.category_id = c.id AND p.is_active = 1
     WHERE c.is_active = 1
     GROUP BY c.id
     ORDER BY c.display_order ASC, c.name ASC`
  );
  return rows;
}

async function getActiveBrands() {
  const [rows] = await pool.query(
    `SELECT
       b.id,
       b.name,
       b.slug,
       b.logo_url,
       COUNT(p.id) AS product_count
     FROM brands b
     LEFT JOIN products p
       ON p.brand_id = b.id AND p.is_active = 1
     WHERE b.is_active = 1
     GROUP BY b.id
     ORDER BY b.name ASC`
  );
  return rows;
}

async function getProducts({
  page = 1,
  limit = 12,
  search = '',
  category = '',
  brand = '',
  minPrice,
  maxPrice,
  inStock,
  featured,
  discounted,
  sort = 'popular',
}) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(48, Math.max(1, Number(limit) || 12));
  const offset = (safePage - 1) * safeLimit;

  const conditions = ['p.is_active = 1', 'c.is_active = 1'];
  const params = [];

  if (search && search.trim()) {
    const pattern = `%${search.trim()}%`;
    conditions.push('(p.name LIKE ? OR p.description LIKE ? OR b.name LIKE ?)');
    params.push(pattern, pattern, pattern);
  }

  if (category && category.trim()) {
    conditions.push('c.slug = ?');
    params.push(category.trim());
  }

  if (brand && brand.trim()) {
    conditions.push('b.slug = ?');
    params.push(brand.trim());
  }

  if (minPrice !== undefined && minPrice !== '' && !Number.isNaN(Number(minPrice))) {
    conditions.push('COALESCE(p.discount_price, p.mrp) >= ?');
    params.push(Number(minPrice));
  }

  if (maxPrice !== undefined && maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
    conditions.push('COALESCE(p.discount_price, p.mrp) <= ?');
    params.push(Number(maxPrice));
  }

  if (inStock === 'true' || inStock === true) {
    conditions.push('p.stock_quantity > 0');
  }

  if (featured === 'true' || featured === true) {
    conditions.push('p.is_featured = 1');
  }

  if (discounted === 'true' || discounted === true) {
    conditions.push('p.discount_price IS NOT NULL AND p.discount_price < p.mrp');
  }

  const whereClause = conditions.join(' AND ');
  const orderBy = SORT_MAP[sort] || SORT_MAP.popular;

  const [countRows] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     LEFT JOIN brands b ON b.id = p.brand_id
     WHERE ${whereClause}`,
    params
  );

  const totalItems = countRows[0]?.total || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeLimit));

  const [items] = await pool.query(
    `SELECT
       p.id,
       p.sku,
       p.name,
       p.slug,
       p.pack_size,
       p.mrp,
       p.discount_price,
       COALESCE(p.discount_price, p.mrp) AS selling_price,
       p.stock_quantity,
       p.low_stock_threshold,
       p.image_url,
       p.is_featured,
       p.units_sold,
       c.id AS category_id,
       c.name AS category_name,
       c.slug AS category_slug,
       b.id AS brand_id,
       b.name AS brand_name,
       b.slug AS brand_slug
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     LEFT JOIN brands b ON b.id = p.brand_id
     WHERE ${whereClause}
     ORDER BY ${orderBy}
     LIMIT ? OFFSET ?`,
    [...params, safeLimit, offset]
  );

  return {
    items,
    pagination: {
      page: safePage,
      limit: safeLimit,
      totalItems,
      totalPages,
    },
  };
}

async function getProductBySlug(slug) {
  const [rows] = await pool.query(
    `SELECT
       p.id,
       p.sku,
       p.name,
       p.slug,
       p.pack_size,
       p.description,
       p.mrp,
       p.discount_price,
       COALESCE(p.discount_price, p.mrp) AS selling_price,
       p.stock_quantity,
       p.low_stock_threshold,
       p.image_url,
       p.is_featured,
       p.units_sold,
       c.id AS category_id,
       c.name AS category_name,
       c.slug AS category_slug,
       b.id AS brand_id,
       b.name AS brand_name,
       b.slug AS brand_slug
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     LEFT JOIN brands b ON b.id = p.brand_id
     WHERE p.slug = ? AND p.is_active = 1 AND c.is_active = 1
     LIMIT 1`,
    [slug]
  );

  const product = rows[0] || null;
  if (!product) {
    return null;
  }

  const [related] = await pool.query(
    `SELECT
       p.id,
       p.sku,
       p.name,
       p.slug,
       p.pack_size,
       p.mrp,
       p.discount_price,
       COALESCE(p.discount_price, p.mrp) AS selling_price,
       p.stock_quantity,
       p.low_stock_threshold,
       p.image_url,
       p.is_featured,
       c.name AS category_name,
       c.slug AS category_slug,
       b.name AS brand_name,
       b.slug AS brand_slug
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     LEFT JOIN brands b ON b.id = p.brand_id
     WHERE p.category_id = ? AND p.id != ? AND p.is_active = 1
     ORDER BY p.units_sold DESC
     LIMIT 4`,
    [product.category_id, product.id]
  );

  return { product, related };
}

module.exports = {
  getActiveCategories,
  getActiveBrands,
  getProducts,
  getProductBySlug,
};
