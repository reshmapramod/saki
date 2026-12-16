import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MiniTile from './MiniTile.jsx';

const themes = [
  { bg: 'from-saki-teal to-saki-teal-dark', text: 'text-saki-ivory', strip: 'bg-saki-orange text-saki-ink' },
  { bg: 'from-saki-orange to-saki-orange-hover', text: 'text-saki-ink', strip: 'bg-saki-ivory text-saki-teal' },
  { bg: 'from-saki-teal-dark to-saki-teal', text: 'text-saki-ivory', strip: 'bg-saki-orange text-saki-ink' },
  { bg: 'from-saki-beige to-saki-border', text: 'text-saki-teal', strip: 'bg-saki-teal text-saki-ivory' },
];

const Chevron = ({ flip }) => (
  <svg viewBox="0 0 24 24" className={`h-6 w-6 ${flip ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <path d="M9 5l7 7-7 7" />
  </svg>
);

// Edge-to-edge row of tall deal cards with floating arrows and no visible scrollbar
export default function DealCarousel({ deals }) {
  const scroller = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = scroller.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [deals]);

  const scrollBy = (dir) => {
    const el = scroller.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const arrow =
    'absolute top-1/2 z-10 grid h-24 w-10 -translate-y-1/2 place-items-center rounded-lg bg-saki-ivory/95 text-saki-ink shadow-lg hover:bg-white';

  return (
    <section className="relative w-full px-2 pt-2 sm:px-3" aria-label="Featured deals">
      <div ref={scroller} onScroll={update} className="no-scrollbar flex gap-2.5 overflow-x-auto scroll-smooth">
        {deals.map((d, i) => {
          const t = themes[i % themes.length];
          const best = Math.max(0, ...d.products.map((p) => p.discountPercent));
          return (
            <div
              key={d.id}
              className={`deal-card flex min-h-[430px] flex-col gap-3 rounded-xl bg-gradient-to-b p-4 ${t.bg} ${t.text}`}
            >
              <h3 className="font-heading text-2xl font-bold leading-tight">
                <Link to={d.to}>{d.title}</Link>
              </h3>
              <div className="grid flex-1 grid-cols-2 content-start gap-2">
                {d.products.map((p) => <MiniTile key={p.id} product={p} />)}
              </div>
              <Link to={d.to} className={`rounded-lg px-3 py-2 text-center text-sm font-bold ${t.strip}`}>
                {best > 0 ? `Up to ${Math.round(best)}% off` : 'See all offers'}
              </Link>
            </div>
          );
        })}
      </div>
      {!atEnd && (
        <button type="button" onClick={() => scrollBy(1)} aria-label="Scroll deals right" className={`${arrow} right-3 sm:right-4`}>
          <Chevron />
        </button>
      )}
      {!atStart && (
        <button type="button" onClick={() => scrollBy(-1)} aria-label="Scroll deals left" className={`${arrow} left-3 sm:left-4`}>
          <Chevron flip />
        </button>
      )}
    </section>
  );
}
