import data from './mock/catalog.mock.json';

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));
const categoryById = Object.fromEntries(data.categories.map((c) => [c.id, c]));

const withCategory = (p) => ({
  ...p,
  categoryName: categoryById[p.categoryId]?.name,
  categorySlug: categoryById[p.categoryId]?.slug,
});

const sorters = {
  newest: (a, b) => b.id - a.id,
  popularity: (a, b) => b.unitsSold - a.unitsSold,
  price_asc: (a, b) => a.sellingPrice - b.sellingPrice,
  price_desc: (a, b) => b.sellingPrice - a.sellingPrice,
  discount: (a, b) => b.discountPercent - a.discountPercent,
};

export async function getCategories() {
  await delay();
  return data.categories;
}

// Future API: GET /api/products?category=&q=&sort=&page=&limit=&featured=&discounted=
export async function getProducts({
  category, q, sort = 'newest', page = 1, limit = 12, featured, discounted,
} = {}) {
  await delay();
  let list = data.products.filter((p) => p.status === 'active');
  if (category) list = list.filter((p) => categoryById[p.categoryId]?.slug === category);
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  if (featured) list = list.filter((p) => p.isFeatured);
  if (discounted) list = list.filter((p) => p.discountPercent > 0);
  list = [...list].sort(sorters[sort] ?? sorters.newest);

  const total = list.length;
  const start = (page - 1) * limit;
  return {
    items: list.slice(start, start + limit).map(withCategory),
    total,
    page,
    limit,
    pages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getProduct(id) {
  await delay();
  const p = data.products.find((x) => x.id === Number(id));
  return p ? withCategory(p) : null;
}
