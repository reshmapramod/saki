import { Link } from 'react-router-dom';
import { formatPrice, unitSuffix } from '../utils/format.js';

// Small product thumbnail used inside the deal cards
export default function MiniTile({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="flex flex-col gap-1 rounded-lg border border-saki-border bg-saki-ivory p-2 text-saki-ink hover:shadow-md"
    >
      <div className="grid h-20 place-items-center rounded-md bg-saki-beige text-saki-slate">
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M6 7h12l1 13H5L6 7z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
      </div>
      <span className="line-clamp-2 min-h-8 text-xs font-semibold">{product.name}</span>
      <span className="text-sm font-bold text-saki-teal">
        {formatPrice(product.sellingPrice)}{unitSuffix(product.unit)}
      </span>
      {product.discountPercent > 0 && (
        <span className="text-xs font-bold text-saki-badge">{Math.round(product.discountPercent)}% off</span>
      )}
    </Link>
  );
}
