import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Package, ShieldCheck, Truck } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import ProductCard from '../components/product/ProductCard';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbOffline, setDbOffline] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all([
      axiosClient.get('/categories'),
      axiosClient.get('/products?featured=true&limit=8'),
      axiosClient.get('/products?discounted=true&sort=popular&limit=4'),
    ])
      .then(([catRes, featRes, dealsRes]) => {
        if (!active) return;
        setCategories(catRes.data?.data?.categories || []);
        setFeatured(featRes.data?.data?.products || []);
        setDeals(dealsRes.data?.data?.products || []);
        setDbOffline(false);
      })
      .catch(() => {
        if (!active) return;
        setDbOffline(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-saki-navy via-saki-navy to-[#253B66] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-saki-green/90 px-3 py-1 text-xs font-semibold text-white">
              <CheckCircle2 className="h-3.5 w-3.5" />
              100% Packaged & Sealed Daily Essentials
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
              Stock Your Pantry Smartly with{' '}
              <span className="text-saki-orange">SAKI SUPERMARKET</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-200 sm:text-lg">
              Shop trusted brands of rice, dhals, biscuits, chocolates, namkeen, cooking oils,
              beverages, soaps, shampoos, and detergents—delivered straight to your doorstep.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-saki-orange px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-saki-orange-hover"
              >
                Shop All Groceries
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop?discounted=true"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Today&apos;s Super Deals
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="rounded-2xl bg-white/95 p-6 text-center shadow-xl">
              <img
                src="/logo-saki.png"
                alt="SAKI SUPERMARKET Emblem"
                className="mx-auto h-44 w-44 object-contain sm:h-52 sm:w-52"
              />
              <p className="mt-2 font-display text-xs font-bold uppercase tracking-widest text-saki-navy">
                Use Code <span className="text-saki-orange">SAKI10</span> for 10% Off ₹599+
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <Truck className="h-8 w-8 shrink-0 text-saki-orange" />
          <div>
            <p className="font-display text-sm font-bold text-saki-navy">Free Delivery at ₹499+</p>
            <p className="text-xs text-slate-500">Flat ₹40 delivery below ₹499</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <Package className="h-8 w-8 shrink-0 text-saki-green" />
          <div>
            <p className="font-display text-sm font-bold text-saki-navy">Sealed Branded Packs</p>
            <p className="text-xs text-slate-500">Fixed MRP, clear weights & pack sizes</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <ShieldCheck className="h-8 w-8 shrink-0 text-saki-gold" />
          <div>
            <p className="font-display text-sm font-bold text-saki-navy">COD & Online Checkout</p>
            <p className="text-xs text-slate-500">Cash on Delivery or Razorpay online pay</p>
          </div>
        </div>
      </section>

      {dbOffline && (
        <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Catalog offline:</strong> Start the Express backend and import{' '}
            <code>database/schema.sql</code> + <code>database/seed.sql</code> in MySQL to load live
            products and categories.
          </div>
        </section>
      )}

      {/* Shop by Supermarket Aisle */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-saki-navy">Shop by Supermarket Aisle</h2>
          <Link to="/shop" className="text-sm font-semibold text-saki-orange hover:underline">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-200" />
            ))}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-saki-orange hover:shadow-md"
              >
                <span className="text-xs font-semibold text-saki-green">
                  {cat.product_count} items
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-saki-navy">{cat.name}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-slate-500">{cat.description}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Super Saver Deals */}
      {deals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-saki-navy">Super Saver Deals</h2>
            <Link
              to="/shop?discounted=true"
              className="text-sm font-semibold text-saki-orange hover:underline"
            >
              See All Deals
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {deals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Pantry Staples */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-saki-navy">Featured Pantry Staples</h2>
            <Link to="/shop" className="text-sm font-semibold text-saki-orange hover:underline">
              Browse Full Store
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
