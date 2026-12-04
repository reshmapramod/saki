import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { totalCount } = useCart();

  function handleSearch(e) {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-saki-navy px-4 py-1.5 text-center text-xs font-medium text-white">
        Free Delivery on orders ₹499+ &nbsp;|&nbsp; Packaged Groceries & Daily Essentials Delivered Fast
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-saki-navy hover:bg-slate-100 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/logo-saki.png"
              alt="SAKI SUPERMARKET logo"
              className="h-11 w-11 rounded-full border border-saki-gold/40 object-cover"
            />
            <div className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight text-saki-navy">
                SAKI
              </span>
              <span className="block text-[11px] font-bold tracking-widest text-saki-orange">
                SUPERMARKET
              </span>
            </div>
          </Link>
        </div>

        <form className="hidden max-w-xl flex-1 md:flex" onSubmit={handleSearch}>
          <div className="relative w-full">
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search rice, biscuits, chocolates, soaps, detergents..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-11 text-sm text-slate-800 placeholder:text-slate-400 focus:border-saki-orange focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md bg-saki-orange p-1.5 text-white hover:bg-saki-orange-hover"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/shop"
            className="hidden text-sm font-semibold text-saki-navy hover:text-saki-orange lg:inline-block"
          >
            Shop Aisles
          </Link>

          {user ? (
            <div className="flex items-center gap-1.5">
              <span className="hidden rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-saki-navy sm:inline-block">
                Hi, {user.full_name.split(' ')[0]}
              </span>
              <button
                type="button"
                onClick={logout}
                title="Log out"
                className="flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-saki-navy hover:bg-slate-100"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Login</span>
            </Link>
          )}

          <Link
            to="/cart"
            className="flex items-center gap-2 rounded-lg bg-saki-orange px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-saki-orange-hover"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart</span>
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-xs font-bold">
              {totalCount}
            </span>
          </Link>
        </nav>
      </div>

      {/* Mobile search bar */}
      <form onSubmit={handleSearch} className="border-t border-slate-100 px-4 py-2 md:hidden">
        <div className="relative">
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search packaged groceries..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-10 text-sm focus:border-saki-orange focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-saki-orange"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>
      </form>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2 text-sm font-medium text-saki-navy">
            <Link to="/" onClick={() => setMobileOpen(false)} className="py-1.5">
              Home
            </Link>
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="py-1.5">
              Shop All Aisles
            </Link>
            {!user ? (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="py-1.5">
                Login / Register
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="py-1.5 text-left text-red-600"
              >
                Logout ({user.full_name})
              </button>
            )}
            <Link to="/admin" onClick={() => setMobileOpen(false)} className="py-1.5 text-slate-500">
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
