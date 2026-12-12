import { Link } from 'react-router-dom';

const col = 'flex flex-col gap-2 text-sm';

export default function Footer() {
  return (
    <footer className="mt-10 bg-saki-teal-dark text-saki-ivory">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className={col}>
          <b className="font-heading text-base">SAKI SUPERMARKET</b>
          <span>Shop Smart... Live Better...</span>
        </div>
        <div className={col}>
          <b>Shop</b>
          <Link to="/shop">All Products</Link>
          <Link to="/shop?sort=discount">Offers</Link>
          <Link to="/shop?sort=newest">New Arrivals</Link>
        </div>
        <div className={col}>
          <b>Help</b>
          <Link to="/contact">Contact</Link>
          <Link to="/delivery-info">Delivery Information</Link>
          <Link to="/cancellations">Cancellations</Link>
        </div>
        <div className={col}>
          <b>Account</b>
          <Link to="/orders">My Orders</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">
        © {new Date().getFullYear()} SAKI SUPERMARKET. All rights reserved.
      </p>
    </footer>
  );
}
