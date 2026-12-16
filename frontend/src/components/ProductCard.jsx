import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart.js';
import { formatPrice, unitSuffix } from '../utils/format.js';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const out = product.stockQty <= 0;
  const low = !out && product.stockQty <= 5;
  const hasDiscount = product.discountPercent > 0;

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="flex h-full flex-col gap-2 rounded-xl border border-saki-border bg-saki-ivory p-3">
      <Link to={`/product/${product.id}`} className="flex flex-col gap-2">
        <div className="relative grid h-32 place-items-center rounded-lg bg-saki-beige text-saki-slate">
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M6 7h12l1 13H5L6 7z" />
            <path d="M9 7a3 3 0 0 1 6 0" />
          </svg>
          {hasDiscount && (
            <span className="absolute left-2 top-2 rounded-full bg-saki-tint px-2.5 py-1 text-xs font-bold text-saki-badge">
              {Math.round(product.discountPercent)}% OFF
            </span>
          )}
        </div>
        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold">{product.name}</h3>
      </Link>

      <p className="text-xs text-saki-slate">{product.packSize ?? product.categoryName}</p>

      <p className="flex items-baseline gap-2">
        <span className="text-base font-bold text-saki-teal">
          {formatPrice(product.sellingPrice)}{unitSuffix(product.unit)}
        </span>
        {hasDiscount && <s className="text-xs text-saki-slate">{formatPrice(product.mrp)}</s>}
      </p>

      {out && <p className="text-xs font-bold text-saki-danger">Out of stock</p>}
      {low && <p className="text-xs font-bold text-saki-badge">Only few left</p>}

      <button
        type="button"
        onClick={handleAdd}
        disabled={out}
        className="mt-auto min-h-11 rounded-lg bg-saki-orange px-4 text-sm font-bold text-saki-ink transition hover:bg-saki-orange-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {added ? 'Added ✓' : 'Add to Cart'}
      </button>
    </article>
  );
}
