import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/saki-logo.png';
import { useCart } from '../hooks/useCart.js';

const PIN_KEY = 'saki_pincode';
const readPin = () => {
  try {
    return localStorage.getItem(PIN_KEY) || '';
  } catch {
    return '';
  }
};

export default function Header({ categories }) {
  const navigate = useNavigate();
  const { lineCount } = useCart();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [pin, setPin] = useState(readPin);
  const [pinOpen, setPinOpen] = useState(false);
  const [pinDraft, setPinDraft] = useState('');
  const [pinError, setPinError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category) params.set('category', category);
    const qs = params.toString();
    navigate(qs ? `/shop?${qs}` : '/shop');
  };

  const savePin = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pinDraft)) {
      setPinError('Enter a 6-digit pincode');
      return;
    }
    setPin(pinDraft);
    try {
      localStorage.setItem(PIN_KEY, pinDraft);
    } catch {
      /* storage blocked: the pincode just will not be remembered */
    }
    setPinError('');
    setPinOpen(false);
  };

  const iconLink = 'hidden flex-col text-xs leading-tight hover:text-saki-orange sm:flex';

  return (
    <header className="sticky top-0 z-30 w-full">
      {/* Top bar */}
      <div className="bg-[#0E4D45] text-saki-ivory">
        <div className="flex w-full flex-wrap items-center gap-2 px-2 py-1.5 sm:px-3 md:flex-nowrap">
          <Link to="/" aria-label="SAKI SUPERMARKET home" className="shrink-0">
            <img src={logo} alt="SAKI SUPERMARKET" className="h-14 w-auto" />
          </Link>

          <div className="relative hidden shrink-0 md:block">
            <button
              type="button"
              onClick={() => setPinOpen((o) => !o)}
              aria-expanded={pinOpen}
              className="flex min-h-11 items-center gap-1 rounded px-2 text-left text-xs leading-tight hover:outline hover:outline-1 hover:outline-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span className="flex flex-col">
                <span className="text-[11px] opacity-80">{pin ? `Delivering to ${pin}` : 'Delivering to'}</span>
                <span className="font-bold">Update location</span>
              </span>
            </button>
            {pinOpen && (
              <form onSubmit={savePin} className="absolute left-0 top-full z-40 mt-1 flex w-64 flex-col gap-2 rounded-lg border border-saki-border bg-saki-ivory p-3 text-saki-ink shadow-lg">
                <label className="text-sm font-semibold" htmlFor="pincode">Delivery pincode</label>
                <input
                  id="pincode"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinDraft}
                  onChange={(e) => setPinDraft(e.target.value.replace(/\D/g, ''))}
                  className="min-h-11 rounded-lg border border-saki-border bg-white px-3 text-sm"
                  placeholder="6-digit pincode"
                />
                {pinError && <span className="text-xs font-semibold text-saki-danger">{pinError}</span>}
                <button type="submit" className="min-h-11 rounded-lg bg-saki-orange px-4 text-sm font-bold text-saki-ink hover:bg-saki-orange-hover">
                  Apply
                </button>
              </form>
            )}
          </div>

          <form
            onSubmit={handleSearch}
            role="search"
            className="order-last flex min-w-0 w-full flex-1 overflow-hidden rounded-lg md:order-none md:w-auto"
          >
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Search category"
              className="max-w-[9rem] shrink-0 bg-saki-beige px-2 text-xs text-saki-ink"
            >
              <option value="">All</option>
              {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
            </select>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for biscuits, rice, soap..."
              aria-label="Search products"
              className="min-h-11 min-w-0 flex-1 bg-saki-ivory px-3 text-sm text-saki-ink"
            />
            <button type="submit" aria-label="Search" className="grid min-h-11 w-12 shrink-0 place-items-center bg-[#D9771E] text-saki-ink hover:bg-saki-orange-hover">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l5 5" />
              </svg>
            </button>
          </form>

          <nav className="ml-auto flex shrink-0 items-center gap-4 md:ml-0">
            <Link to="/login" className={iconLink}>
              <span className="text-[11px] opacity-80">Hello, Sign in</span>
              <b>Account</b>
            </Link>
            <Link to="/orders" className={iconLink}>
              <span className="text-[11px] opacity-80">Returns &amp;</span>
              <b>Orders</b>
            </Link>
            <Link to="/cart" aria-label={`Cart, ${lineCount} items`} className="relative flex min-h-11 items-center gap-1 hover:text-saki-orange">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 4h2l2.4 11h10.2L20 8H6.2" />
                <circle cx="9" cy="19" r="1.4" />
                <circle cx="17" cy="19" r="1.4" />
              </svg>
              <span className="text-sm font-bold">Cart</span>
              <span className="absolute -top-0.5 left-4 grid h-5 min-w-5 place-items-center rounded-full bg-saki-orange px-1 text-xs font-bold text-saki-ink">
                {lineCount}
              </span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Sub navbar */}
      <div className="relative bg-[#093530] text-saki-ivory">
        <div className="flex w-full items-center gap-3 px-2 sm:px-3">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            className="flex min-h-10 shrink-0 items-center gap-2 text-sm font-bold hover:text-saki-orange"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            All
          </button>
          <ul className="no-scrollbar flex min-w-0 flex-1 items-center gap-5 overflow-x-auto scroll-smooth whitespace-nowrap py-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}><Link to={`/shop?category=${c.slug}`} className="hover:text-saki-orange">{c.name}</Link></li>
            ))}
          </ul>
          <span className="hidden shrink-0 rounded bg-saki-orange px-2 py-1 text-xs font-bold text-saki-ink md:inline-block">
            Free delivery above ₹499
          </span>
        </div>

        {menuOpen && (
          <>
            <button type="button" aria-label="Close menu" className="fixed inset-0 z-10 cursor-default" onClick={() => setMenuOpen(false)} />
            <nav aria-label="All categories" className="absolute left-0 top-full z-20 max-h-[70vh] w-72 overflow-y-auto rounded-br-lg bg-saki-ivory py-2 text-saki-ink shadow-lg">
              <Link to="/shop" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-bold hover:bg-saki-beige">All products</Link>
              {categories.map((c) => (
                <Link key={c.id} to={`/shop?category=${c.slug}`} onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-saki-beige">
                  {c.name}
                </Link>
              ))}
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
