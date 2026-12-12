import { Link } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';

export default function ProductRow({ title, products, to }) {
  if (!products?.length) return null;
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-saki-teal">{title}</h2>
        {to && <Link to={to} className="text-sm font-semibold text-saki-teal underline">View all</Link>}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
