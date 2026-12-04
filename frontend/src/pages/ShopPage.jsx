import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import ProductCard from '../components/product/ProductCard';

export default function ShopPage() {
  const { slug: categoryParam } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, totalItems: 0 });
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategory = categoryParam || searchParams.get('category') || '';
  const activeBrand = searchParams.get('brand') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'popular';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const inStock = searchParams.get('inStock') === 'true';
  const discounted = searchParams.get('discounted') === 'true';
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    Promise.all([axiosClient.get('/categories'), axiosClient.get('/brands')])
      .then(([catRes, brandRes]) => {
        setCategories(catRes.data?.data?.categories || []);
        setBrands(brandRes.data?.data?.brands || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const query = new URLSearchParams({
      page: String(page),
      limit: '12',
      sort,
    });
    if (activeCategory) query.set('category', activeCategory);
    if (activeBrand) query.set('brand', activeBrand);
    if (search) query.set('search', search);
    if (minPrice) query.set('minPrice', minPrice);
    if (maxPrice) query.set('maxPrice', maxPrice);
    if (inStock) query.set('inStock', 'true');
    if (discounted) query.set('discounted', 'true');

    axiosClient
      .get(`/products?${query.toString()}`)
      .then((res) => {
        if (!active) return;
        setProducts(res.data?.data?.products || []);
        setPagination(res.data?.pagination || { page: 1, totalPages: 1, totalItems: 0 });
      })
      .catch(() => {
        if (!active) return;
        setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeCategory, activeBrand, search, sort, minPrice, maxPrice, inStock, discounted, page]);

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    next.set('page', '1');
    setSearchParams(next);
  }

  function clearAllFilters() {
    setSearchParams({});
  }

  const filterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-saki-navy">Filters</h2>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs font-semibold text-saki-orange hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Aisle / Category</h3>
        <div className="mt-2 space-y-1.5">
          <button
            type="button"
            onClick={() => updateFilter('category', '')}
            className={`block w-full rounded-md px-2.5 py-1.5 text-left text-sm ${
              !activeCategory ? 'bg-saki-navy font-semibold text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateFilter('category', cat.slug)}
              className={`block w-full rounded-md px-2.5 py-1.5 text-left text-sm ${
                activeCategory === cat.slug
                  ? 'bg-saki-navy font-semibold text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Brand</h3>
        <select
          value={activeBrand}
          onChange={(e) => updateFilter('brand', e.target.value)}
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-saki-orange focus:outline-none"
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.slug}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Price Range (₹)</h3>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => updateFilter('minPrice', e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm focus:border-saki-orange focus:outline-none"
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => updateFilter('maxPrice', e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm focus:border-saki-orange focus:outline-none"
          />
        </div>
      </div>

      {/* Quick Toggles */}
      <div className="space-y-2">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => updateFilter('inStock', e.target.checked ? 'true' : '')}
            className="rounded border-slate-300 text-saki-orange focus:ring-saki-orange"
          />
          In Stock Only
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={discounted}
            onChange={(e) => updateFilter('discounted', e.target.checked ? 'true' : '')}
            className="rounded border-slate-300 text-saki-orange focus:ring-saki-orange"
          />
          Discount Deals Only
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-saki-navy">
            {search ? `Search: "${search}"` : 'Shop Packaged Groceries'}
          </h1>
          <p className="text-xs text-slate-500">{pagination.totalItems} products available</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-saki-navy lg:hidden"
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            aria-label="Sort products"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-saki-navy focus:border-saki-orange focus:outline-none"
          >
            <option value="popular">Sort: Best Sellers</option>
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden rounded-xl border border-slate-200 bg-white p-5 lg:col-span-3 lg:block lg:self-start">
          {filterPanel}
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex bg-black/40 lg:hidden">
            <div className="h-full w-80 max-w-full overflow-y-auto bg-white p-5">
              <div className="mb-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filterPanel}
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-72 animate-pulse rounded-xl bg-slate-200" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
              <p className="font-display text-lg font-bold text-saki-navy">No matching products found</p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing filters or searching another packaged item.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 rounded-lg bg-saki-orange px-4 py-2 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => updateFilter('page', String(page - 1))}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-saki-navy disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="px-3 text-sm text-slate-600">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => updateFilter('page', String(page + 1))}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-saki-navy disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
