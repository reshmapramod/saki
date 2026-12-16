import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import DealCarousel from '../components/DealCarousel.jsx';
import DealGrid from '../components/DealGrid.jsx';
import ProductRow from '../components/ProductRow.jsx';
import { getProducts } from '../services/catalogService.js';

// Each entry: a title, where "See more" goes, and the product query behind it.
const heroDeals = [
  { id: 'u199', title: 'Deals under ₹199', to: '/shop?maxPrice=199&sort=popularity', params: { maxPrice: 199, sort: 'popularity', limit: 4 } },
  { id: 'staples', title: 'Daily Staples Sale', to: '/shop?category=rice-and-grains&sort=discount', params: { category: 'rice-and-grains,pulses-and-dhals', sort: 'discount', limit: 4 } },
  { id: 'pantry', title: 'Pantry and Spices Picks', to: '/shop?category=spices-and-masalas', params: { category: 'spices-and-masalas,cooking-oils', sort: 'popularity', limit: 4 } },
  { id: 'snacks', title: 'Snacks and Beverages', to: '/shop?category=snacks-and-namkeen', params: { category: 'snacks-and-namkeen,beverages-and-juices', sort: 'popularity', limit: 4 } },
  { id: 'home', title: 'Home Care Savings', to: '/shop?category=detergents-and-cleaning-products', params: { category: 'detergents-and-cleaning-products,household-essentials', sort: 'discount', limit: 4 } },
  { id: 'care', title: 'Personal Care Offers', to: '/shop?category=soaps-and-personal-care', params: { category: 'soaps-and-personal-care,shampoo-and-hair-care', sort: 'discount', limit: 4 } },
  { id: 'baby', title: 'Baby Care Essentials', to: '/shop?category=baby-care-products', params: { category: 'baby-care-products', sort: 'popularity', limit: 4 } },
];

const gridSections = [
  { id: 'g499', title: 'Trending deals under ₹499', to: '/shop?maxPrice=499&sort=popularity', params: { maxPrice: 499, sort: 'popularity', limit: 4 } },
  { id: 'gdaily', title: 'Daily Essentials', to: '/shop?category=household-essentials', params: { category: 'household-essentials,kitchen-essentials', sort: 'popularity', limit: 4 } },
  { id: 'glow', title: 'Lowest prices on SAKI', to: '/shop?sort=price_asc', params: { sort: 'price_asc', limit: 4 } },
  { id: 'gpantry', title: 'Pantry Bestsellers', to: '/shop?category=rice-and-grains', params: { category: 'rice-and-grains,pulses-and-dhals,spices-and-masalas', sort: 'popularity', limit: 4 } },
  { id: 'gsweet', title: 'Sweet Treats', to: '/shop?category=chocolates-and-candies', params: { category: 'chocolates-and-candies,biscuits-and-cookies', sort: 'popularity', limit: 4 } },
  { id: 'gtea', title: 'Tea and Coffee Corner', to: '/shop?category=tea-and-coffee', params: { category: 'tea-and-coffee,beverages-and-juices', sort: 'popularity', limit: 4 } },
  { id: 'gself', title: 'Self-care Picks', to: '/shop?category=soaps-and-personal-care', params: { category: 'soaps-and-personal-care,shampoo-and-hair-care', sort: 'popularity', limit: 4 } },
  { id: 'gkitchen', title: 'Kitchen Favourites', to: '/shop?category=kitchen-essentials', params: { category: 'kitchen-essentials,packaged-food', sort: 'popularity', limit: 4 } },
];

// SAMPLE ONLY. Replace with real reviews from the `reviews` table in Phase 13.
const sampleReviews = [
  { name: 'Sample customer', stars: 5, text: 'Sample review text. Real customer reviews will appear here.' },
  { name: 'Sample customer', stars: 5, text: 'Sample review text. Real customer reviews will appear here.' },
  { name: 'Sample customer', stars: 4, text: 'Sample review text. Real customer reviews will appear here.' },
];

const pad = 'w-full px-2 sm:px-3';

export default function Home() {
  const { categories } = useOutletContext();
  const [data, setData] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const queries = [...heroDeals, ...gridSections].map((s) => getProducts(s.params));
    Promise.all([
      Promise.all(queries),
      getProducts({ featured: true, limit: 6 }),
      getProducts({ sort: 'popularity', limit: 6 }),
      getProducts({ sort: 'newest', limit: 6 }),
    ]).then(([lists, featured, best, fresh]) => {
      const byId = {};
      [...heroDeals, ...gridSections].forEach((s, i) => { byId[s.id] = lists[i].items; });
      setData({ byId, featured, best, fresh });
    });
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true); // not saved anywhere yet; the real API comes in Phase 13
  };

  return (
    <>
      {!data && <p className="py-20 text-center text-saki-slate">Loading deals...</p>}
      {data && (
        <>
          <DealCarousel deals={heroDeals.map((d) => ({ ...d, products: data.byId[d.id] }))} />
          <DealGrid sections={gridSections.map((s) => ({ ...s, products: data.byId[s.id] }))} />
        </>
      )}

      <section className={`${pad} py-3`}>
        <h2 className="mb-3 font-heading text-xl font-bold text-saki-teal">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-9">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/shop?category=${c.slug}`}
              className="grid min-h-16 place-items-center rounded-xl border border-saki-border bg-saki-ivory p-2 text-center text-sm font-semibold text-saki-teal hover:border-saki-teal"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {data && (
        <>
          <ProductRow title="Featured Products" products={data.featured.items} to="/shop" />
          <ProductRow title="Best Sellers" products={data.best.items} to="/shop?sort=popularity" />
          <ProductRow title="New Arrivals" products={data.fresh.items} to="/shop?sort=newest" />
        </>
      )}

      <section className={`${pad} py-3`}>
        <h2 className="mb-3 font-heading text-xl font-bold text-saki-teal">What Customers Say (sample)</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {sampleReviews.map((r, i) => (
            <figure key={i} className="rounded-xl border border-saki-border bg-saki-ivory p-5">
              <p className="font-bold text-saki-badge" aria-label={`${r.stars} out of 5 stars`}>{'★'.repeat(r.stars)}</p>
              <blockquote className="mt-2 text-sm">{r.text}</blockquote>
              <figcaption className="mt-3 text-sm font-semibold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`${pad} py-3`}>
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl bg-saki-beige p-6 md:flex-row md:items-center">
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
