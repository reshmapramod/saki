import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 bg-saki-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-saki.png"
              alt="SAKI SUPERMARKET"
              className="h-10 w-10 rounded-full bg-white object-cover"
            />
            <span className="font-display text-lg font-bold text-white">SAKI SUPERMARKET</span>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Your everyday packaged grocery store for rice, dhals, biscuits, chocolates, snacks,
            beverages, personal care, and household supplies.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Popular Aisles
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-saki-orange">Rice, Dhals & Staples</Link></li>
            <li><Link to="/shop" className="hover:text-saki-orange">Biscuits, Chocolates & Snacks</Link></li>
            <li><Link to="/shop" className="hover:text-saki-orange">Beverages & Cooking Oils</Link></li>
            <li><Link to="/shop" className="hover:text-saki-orange">Soaps, Shampoos & Detergents</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Customer Care
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/login" className="hover:text-saki-orange">My Account</Link></li>
            <li><Link to="/cart" className="hover:text-saki-orange">Shopping Cart</Link></li>
            <li><Link to="/admin" className="hover:text-saki-orange">Store Admin</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Delivery Promise
          </h3>
          <p className="mt-3 text-sm text-slate-400">
            Flat ₹40 delivery fee on small baskets. Enjoy <strong className="text-white">Free Delivery</strong> on all orders ₹499 and above.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} SAKI SUPERMARKET. All rights reserved.
      </div>
    </footer>
  );
}
