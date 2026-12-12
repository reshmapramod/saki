import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import ProductRow from '../components/ProductRow.jsx';
import { getProducts } from '../services/catalogService.js';

const offers = [
  { title: 'Biggest discounts', text: 'Highest savings first', to: '/shop?sort=discount' },
  { title: 'New arrivals', text: 'Recently added to the shelf', to: '/shop?sort=newest' },
  { title: 'Daily essentials', text: 'Stock up on household items', to: '/shop?category=household-essentials' },
];

// SAMPLE ONLY. Replace with real reviews from the `reviews` table in Phase 13.
const sampleReviews = [
  { name: 'Sample customer', stars: 5, text: 'Sample review text. Real customer reviews will appear here.' },
  { name: 'Sample customer', stars: 5, text: 'Sample review text. Real customer reviews will appear here.' },
  { name: 'Sample customer', stars: 4, text: 'Sample review text. Real customer reviews will appear here.' },
];

export default function Home() {
  const { categories } = useOutletContext();
  const [rows, setRows] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    Promise.all([
      getProducts({ featured: true, limit: 5 }),
      getProducts({ sort: 'popularity', limit: 5 }),
      getProducts({ sort: 'newest', limit: 5 }),
      getProducts({ discounted: true, sort: 'discount', limit: 5 }),
      getProducts({ sort: 'popularity', limit: 5, page: 2 }),
    ]).then(([featured, best, fresh, deals, recommended]) =>
      setRows({ featured, best, fresh, deals, recommended })
    );
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true); // not saved anywhere yet; the real API comes in Phase 13
  };

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-saki-teal p-8 text-saki-ivory md:p-12">
          <h1 className="font-heading text-3xl font-bold md:text-5xl">
            Shop Smart... <span className="text-[#F2A65A]">Live Better...</span>
          </h1>
          <p className="max-w-xl">Groceries and daily essentials, delivered to your door.</p>
          <Link to="/shop" className="inline-flex min-h-11 items-center rounded-lg bg-saki-orange px-6 font-bold text-saki-ink hover:bg-saki-orange-hover">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-6 md:grid-cols-3">
        {offers.map((o) => (
          <Link key={o.title} to={o.to} className="rounded-xl border border-[#EBD2AE] bg-saki-tint p-6 hover:shadow-md">
            <h3 className="font-heading text-lg font-bold text-saki-badge">{o.title}</h3>
            <p className="text-sm text-saki-slate">{o.text}</p>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <h2 className="mb-4 font-heading text-xl font-bold text-saki-teal">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/shop?category=${c.slug}`}
              className="grid min-h-24 place-items-center rounded-xl border border-saki-border bg-saki-ivory p-3 text-center text-sm font-semibold text-saki-teal hover:border-saki-teal"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {!rows && <p className="py-10 text-center text-saki-slate">Loading products...</p>}
      {rows && (
        <>
          <ProductRow title="Featured Products" products={rows.featured.items} to="/shop" />
          <ProductRow title="Best Sellers" products={rows.best.items} to="/shop?sort=popularity" />
          <ProductRow title="New Arrivals" products={rows.fresh.items} to="/shop?sort=newest" />
          <ProductRow title="Discount Products" products={rows.deals.items} to="/shop?sort=discount" />
          <ProductRow title="Recommended for You" products={rows.recommended.items} to="/shop" />
        </>
      )}

      <section className="mx-auto max-w-7xl px-4 py-6">
        <h2 className="mb-4 font-heading text-xl font-bold text-saki-teal">What Customers Say (sample)</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {sampleReviews.map((r, i) => (
            <figure key={i} className="rounded-xl border border-saki-border bg-saki-ivory p-5">
              <p className="font-bold text-saki-badge" aria-label={`${r.stars} out of 5 stars`}>{'★'.repeat(r.stars)}</p>
              <blockquote className="mt-2 text-sm">{r.text}</blockquote>
              <figcaption className="mt-3 text-sm font-semibold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-saki-beige p-8 md:flex-row md:items-center">
          <h2 className="font-heading text-xl font-bold text-saki-teal">Subscribe for offers</h2>
          {subscribed ? (
            <p className="font-semibold text-saki-teal">Thank you! (Not saved yet. The backend arrives later.)</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full gap-2 md:w-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email for newsletter"
                className="min-h-11 w-full rounded-lg border border-saki-border bg-saki-ivory px-4 text-sm md:w-72"
              />
              <button type="submit" className="min-h-11 rounded-lg bg-saki-orange px-5 text-sm font-bold text-saki-ink hover:bg-saki-orange-hover">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
