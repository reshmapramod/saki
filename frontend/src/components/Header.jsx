import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Menu, Search, ShoppingCart, PackageCheck } from 'lucide-react';
import logo from '../assets/saki-logo.png';
import { useCart } from '../hooks/useCart.js';

export default function Header({ categories = [] }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { items = [] } = useCart();
  const totalCount = items.reduce((count, item) => count + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-30 w-full text-saki-ivory shadow-md">
      <div className="bg-[#0E4D45]">
        <div className="flex w-full flex-wrap items-center gap-x-3 gap-y-2 px-2 py-2 sm:flex-nowrap sm:px-3">
          <Link to="/" aria-label="SAKI Supermarket home" className="flex shrink-0 items-center">
            <img src={logo} alt="SAKI Supermarket" className="h-10 w-auto sm:h-12" />
          </Link>

          <button type="button" className="hidden shrink-0 items-center gap-1 rounded px-1 text-left leading-tight hover:outline hover:outline-1 hover:outline-white sm:flex">
            <MapPin className="h-4 w-4" />
            <span><span className="block text-[10px] text-white/75">Delivering to</span><span className="block text-xs font-bold">Update location</span></span>
          </button>

          <form onSubmit={handleSearch} role="search" className="order-3 flex h-10 w-full min-w-0 overflow-hidden rounded-md sm:order-none sm:h-11 sm:flex-1">
            <label className="sr-only" htmlFor="store-search">Search products</label>
            <select aria-label="Search category" className="hidden w-28 shrink-0 border-r border-saki-border bg-saki-cream px-2 text-xs text-saki-ink sm:block">
              <option>All categories</option>
              {categories.map((c) => <option key={c.id}>{c.name}</option>)}
            </select>
            <input id="store-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search SAKI Supermarket" className="min-w-0 flex-1 bg-saki-ivory px-3 text-sm text-saki-ink outline-none" />
            <button type="submit" aria-label="Search" className="grid w-12 shrink-0 place-items-center bg-[#D9771E] text-white transition hover:bg-[#B86114]"><Search className="h-5 w-5" /></button>
          </form>

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
            <Link to="/login" className="max-w-[76px] leading-tight hover:outline hover:outline-1 hover:outline-white sm:max-w-none sm:px-1"><span className="block text-[10px] text-white/75 sm:text-xs">Hello, Sign in</span><span className="block truncate text-xs font-bold sm:text-sm">Account</span></Link>
            <Link to="/orders" className="hidden leading-tight hover:outline hover:outline-1 hover:outline-white sm:block sm:px-1"><span className="block text-[10px] text-white/75 sm:text-xs">Your</span><span className="block text-xs font-bold sm:text-sm">Orders</span></Link>
            <Link to="/cart" aria-label={`Cart, ${totalCount} items`} className="relative flex items-center gap-1 px-1 hover:outline hover:outline-1 hover:outline-white">
              <span className="relative"><ShoppingCart className="h-7 w-7" /><span className="absolute -right-1 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#D9771E] px-1 text-[10px] font-extrabold text-white">{totalCount}</span></span><span className="hidden text-sm font-bold sm:inline">Cart</span>
            </Link>
          </div>
        </div>
      </div>

      <nav className="flex h-10 w-full items-center gap-3 bg-[#093530] px-2 text-xs sm:px-3 sm:text-sm" aria-label="Store categories">
        <Link to="/shop" className="flex shrink-0 items-center gap-1 font-bold hover:text-saki-orange"><Menu className="h-4 w-4" /> All</Link>
        <ul className="scrollbar-hidden flex min-w-0 flex-1 items-center gap-4 overflow-x-auto whitespace-nowrap">
          {categories.map((c) => <li key={c.id} className="shrink-0"><Link to={`/shop?category=${c.slug}`} className="hover:text-saki-orange">{c.name}</Link></li>)}
          {!categories.length && <li className="shrink-0"><Link to="/shop" className="hover:text-saki-orange">Shop all groceries</Link></li>}
        </ul>
        <Link to="/shop?sort=discount" className="hidden shrink-0 items-center gap-1 rounded bg-[#D9771E] px-2 py-1 text-[11px] font-extrabold text-white sm:flex"><PackageCheck className="h-3.5 w-3.5" /> TODAY&apos;S DEALS</Link>
      </nav>
    </header>
  );
}
