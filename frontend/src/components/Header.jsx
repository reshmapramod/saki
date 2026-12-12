import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/saki-logo.png';
import { useCart } from '../hooks/useCart.js';

export default function Header({ categories }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { lineCount } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-20">
      <div className="bg-saki-teal text-saki-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-2">
          <Link to="/" aria-label="SAKI SUPERMARKET home" className="shrink-0">
            <img src={logo} alt="SAKI SUPERMARKET" className="h-16 w-auto" />
          </Link>

          <form onSubmit={handleSearch} className="order-last flex w-full flex-1 gap-2 md:order-none md:w-auto" role="search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for biscuits, rice, soap..."
              aria-label="Search products"
              className="min-h-11 w-full rounded-lg border border-saki-border bg-saki-ivory px-4 text-sm text-saki-ink"
            />
            <button type="submit" className="min-h-11 rounded-lg bg-saki-orange px-5 text-sm font-bold text-saki-ink hover:bg-saki-orange-hover">
              Search
            </button>
          </form>

          <nav className="ml-auto flex items-center gap-5 text-sm font-semibold">
            <Link to="/login" className="hover:text-saki-orange">Login / Register</Link>
            <Link to="/cart" className="relative flex min-h-11 items-center gap-2 hover:text-saki-orange" aria-label={`Cart, ${lineCount} items`}>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 4h2l2.4 11h10.2L20 8H6.2" />
                <circle cx="9" cy="19" r="1.4" />
                <circle cx="17" cy="19" r="1.4" />
              </svg>
              Cart
              {lineCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-saki-orange px-1 text-xs font-bold text-saki-ink">
                  {lineCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>

      <nav className="bg-saki-teal-dark text-saki-ivory" aria-label="Categories">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto whitespace-nowrap px-4 py-3 text-sm">
          <li><Link to="/shop" className="font-bold hover:text-saki-orange">All Products</Link></li>
          {categories.map((c) => (
            <li key={c.id}><Link to={`/shop?category=${c.slug}`} className="hover:text-saki-orange">{c.name}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
