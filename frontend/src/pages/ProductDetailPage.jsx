import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Minus, Package, Plus, ShoppingCart, Zap } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/product/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setQuantity(1);
    setError('');

    axiosClient
      .get(`/products/${slug}`)
      .then((res) => {
        if (!active) return;
        setProduct(res.data?.data?.product || null);
        setRelated(res.data?.data?.related || []);
      })
      .catch(() => {
        if (!active) return;
        setError('Product not found or unavailable.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 animate-pulse rounded-2xl bg-slate-200" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-saki-navy">{error || 'Not Found'}</h1>
        <Link to="/shop" className="mt-4 inline-block rounded-lg bg-saki-orange px-5 py-2.5 text-sm font-bold text-white">
          Back to Shop
        </Link>
      </div>
    );
  }

  const mrp = Number(product.mrp);
  const sellingPrice = Number(product.selling_price ?? product.discount_price ?? mrp);
  const hasDiscount = sellingPrice < mrp;
  const discountPercent = hasDiscount ? Math.round(((mrp - sellingPrice) / mrp) * 100) : 0;
  const stock = Number(product.stock_quantity || 0);
  const maxQty = Math.min(stock, 10);

  function handleBuyNow() {
    addItem(product, quantity);
    navigate('/cart');
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 text-xs text-slate-500">
        <Link to="/" className="hover:text-saki-orange">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/category/${product.category_slug}`} className="hover:text-saki-orange">
          {product.category_name}
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-saki-navy">{product.name}</span>
      </nav>

      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8">
        <div className="flex aspect-square items-center justify-center rounded-xl bg-saki-cream p-6 lg:col-span-5">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="h-full w-full object-contain" />
          ) : (
            <div className="flex flex-col items-center text-saki-navy/35">
              <Package className="h-24 w-24 stroke-[1.25]" />
              <span className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                {product.pack_size}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-saki-orange">
                {product.brand_name || 'SAKI Choice'}
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                Pack: {product.pack_size}
              </span>
              <span className="text-xs text-slate-400">SKU: {product.sku}</span>
            </div>

            <h1 className="mt-2 font-display text-2xl font-extrabold text-saki-navy sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-saki-navy">
                ₹{sellingPrice.toFixed(0)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-slate-400 line-through">MRP ₹{mrp.toFixed(0)}</span>
                  <span className="rounded-md bg-saki-green px-2.5 py-0.5 text-xs font-bold text-white">
                    {discountPercent}% OFF
                  </span>
                </>
              )}
              <span className="text-xs text-slate-500">(Inclusive of all taxes)</span>
            </div>

            <p className="mt-3 text-sm font-semibold">
              {stock <= 0 ? (
                <span className="text-red-600">Currently Out of Stock</span>
              ) : stock <= Number(product.low_stock_threshold || 10) ? (
                <span className="text-amber-600">Hurry — only {stock} left in stock</span>
              ) : (
                <span className="text-saki-green">In Stock & Ready to Ship</span>
              )}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.description || 'Quality sealed packaged grocery item from SAKI SUPERMARKET.'}
            </p>
          </div>

          {stock > 0 && (
            <div className="mt-8 space-y-4 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-saki-navy">Quantity:</span>
                <div className="flex items-center rounded-lg border border-slate-300">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 text-slate-600 hover:bg-slate-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-saki-navy">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                    className="p-2 text-slate-600 hover:bg-slate-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => addItem(product, quantity)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-saki-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-saki-orange-hover"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-saki-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                >
                  <Zap className="h-4 w-4" />
                  Buy Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-saki-navy">Related Packaged Items</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
