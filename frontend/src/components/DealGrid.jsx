import { Link } from 'react-router-dom';
import MiniTile from './MiniTile.jsx';

// Dense grid of cards, each with a title, a ">" link and a 2x2 block of products
export default function DealGrid({ sections }) {
  return (
    <section className="grid w-full grid-cols-1 gap-3 px-2 py-3 sm:grid-cols-2 sm:px-3 lg:grid-cols-4">
      {sections.map((s) => (
        <article key={s.id} className="flex flex-col gap-3 rounded-xl border border-saki-border bg-saki-ivory p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold leading-snug text-saki-teal">{s.title}</h2>
            <Link
              to={s.to}
              aria-label={`See all: ${s.title}`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-saki-teal hover:bg-saki-beige"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {s.products.map((p) => <MiniTile key={p.id} product={p} />)}
          </div>
          <Link to={s.to} className="mt-auto text-sm font-semibold text-saki-teal underline">See more</Link>
        </article>
      ))}
    </section>
  );
}
