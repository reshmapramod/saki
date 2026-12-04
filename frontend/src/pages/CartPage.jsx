import { Link } from 'react-router-dom';
import { Minus, Package, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    mrpTotal,
    subtotal,
    totalSavings,
    deliveryFee,
    grandTotal,
    amountForFreeDelivery,
    freeDeliveryThreshold,
  } = useCart();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-slate-300" />
        <h1 className="mt-4 font-display text-2xl font-bold text-saki-navy">Your cart is empty</h1>
        <p className="mt-2 text-sm text-slate-500">
          Explore packaged rice, dhals, biscuits, snacks, beverages, and daily household essentials.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-lg bg-saki-orange px-6 py-3 text-sm font-bold text-white hover:bg-saki-orange-hover"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-saki-navy">Shopping Cart</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          {items.map((item) => {
            const maxQty = Math.min(Number(item.stock_quantity || 10), 10);
            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-saki-cream">
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} className="h-14 w-14 object-contain" />
                    ) : (
                      <Package className="h-7 w-7 text-saki-navy/35" />
                    )}
                  </div>
                  <div>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-display text-sm font-bold text-saki-navy hover:text-saki-orange"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {item.brand_name ? `${item.brand_name} · ` : ''}
                      {item.pack_size}
                    </p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-sm font-bold text-saki-navy">
                        ₹{item.selling_price.toFixed(0)}
                      </span>
                      {item.selling_price < item.mrp && (
                        <span className="text-xs text-slate-400 line-through">
                          ₹{item.mrp.toFixed(0)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-lg border border-slate-300">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-1.5 text-slate-600 hover:bg-slate-100"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-saki-navy">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      disabled={item.quantity >= maxQty}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="w-20 text-right font-display text-sm font-bold text-saki-navy">
                    ₹{(item.selling_price * item.quantity).toFixed(0)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4 lg:self-start">
          <div className="rounded-lg bg-saki-cream p-3">
            <p className="text-xs font-semibold text-saki-navy">
              {amountForFreeDelivery > 0
                ? `Add ₹${amountForFreeDelivery.toFixed(0)} more to unlock FREE Delivery!`
                : 'You unlocked FREE Delivery!'}
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-saki-green transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <h2 className="mt-5 font-display text-base font-bold text-saki-navy">Order Summary</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Total MRP</dt>
              <dd>₹{mrpTotal.toFixed(2)}</dd>
            </div>
            {totalSavings > 0 && (
              <div className="flex justify-between text-saki-green">
                <dt>Product Discount</dt>
                <dd>- ₹{totalSavings.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <dt>Delivery Fee</dt>
              <dd>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 font-display text-base font-extrabold text-saki-navy">
              <dt>Total Payable</dt>
              <dd>₹{grandTotal.toFixed(2)}</dd>
            </div>
          </dl>

          {user ? (
            <Link
              to="/checkout"
              className="mt-6 block w-full rounded-lg bg-saki-orange py-3 text-center text-sm font-bold text-white hover:bg-saki-orange-hover"
            >
              Proceed to Checkout
            </Link>
          ) : (
            <Link
              to="/login?redirect=/cart"
              className="mt-6 block w-full rounded-lg bg-saki-navy py-3 text-center text-sm font-bold text-white hover:bg-slate-800"
            >
              Login to Checkout
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
