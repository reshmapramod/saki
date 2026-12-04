import { Link } from 'react-router-dom';
import { Minus, Package, Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { items, addItem, updateQuantity } = useCart();

  const mrp = Number(product.mrp);
  const sellingPrice = Number(product.selling_price ?? product.discount_price ?? mrp);
  const hasDiscount = sellingPrice < mrp;
  const discountPercent = hasDiscount ? Math.round(((mrp - sellingPrice) / mrp) * 100) : 0;

  const stock = Number(product.stock_quantity || 0);
  const lowThreshold = Number(product.low_stock_threshold || 10);
  const isOutOfStock = stock <= 0;
  const isLowStock = stock > 0 && stock <= lowThreshold;

  const cartItem = items.find((item) => item.id === product.id);
  const maxQty = Math.min(stock, 10);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="relative mb-3 flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-saki-cream">
          {hasDiscount && (
            <span className="absolute left-2 top-2 z-10 rounded-md bg-saki-green px-2 py-0.5 text-[11px] font-bold text-white">
              {discountPercent}% OFF
            </span>
          )}
          {product.is_featured === 1 && !hasDiscount && (
            <span className="absolute left-2 top-2 z-10 rounded-md bg-saki-gold px-2 py-0.5 text-[11px] font-bold text-white">
              Featured
            </span>
          )}

          <Link to={`/product/${product.slug}`} className="flex h-full w-full items-center justify-center p-3">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="h-full w-full object-contain transition duration-200 hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-saki-navy/40">
                <Package className="h-12 w-12 stroke-[1.5]" />
                <span className="mt-1.5 max-w-[120px] truncate text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  {product.category_name || 'Packaged Item'}
                </span>
              </div>
            )}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {product.brand_name || 'SAKI Choice'}
          </span>
          <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">
            {product.pack_size}
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1 line-clamp-2 min-h-[40px] font-display text-sm font-bold text-saki-navy hover:text-saki-orange"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-display text-lg font-extrabold text-saki-navy">
            ₹{sellingPrice.toFixed(0)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-slate-400 line-through">MRP ₹{mrp.toFixed(0)}</span>
          )}
        </div>

        <p className="mt-1 text-xs font-medium">
          {isOutOfStock ? (
            <span className="text-red-600">Out of Stock</span>
          ) : isLowStock ? (
            <span className="text-amber-600">Only {stock} left</span>
          ) : (
            <span className="text-saki-green">In Stock</span>
          )}
        </p>
      </div>

      <div className="mt-3">
        {isOutOfStock ? (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-lg bg-slate-100 py-2 text-xs font-semibold text-slate-400"
          >
            Out of Stock
          </button>
        ) : cartItem ? (
          <div className="flex items-center justify-between rounded-lg border border-saki-orange bg-saki-orange/5 px-2 py-1">
            <button
              type="button"
              onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
              aria-label="Decrease quantity"
              className="rounded-md p-1 text-saki-orange hover:bg-saki-orange hover:text-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-sm font-bold text-saki-navy">{cartItem.quantity}</span>
            <button
              type="button"
              disabled={cartItem.quantity >= maxQty}
              onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
              aria-label="Increase quantity"
              className="rounded-md p-1 text-saki-orange hover:bg-saki-orange hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addItem(product, 1)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-saki-orange py-2 text-xs font-bold text-white transition hover:bg-saki-orange-hover"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
