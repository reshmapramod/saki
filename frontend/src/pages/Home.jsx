import { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getProducts } from '../services/catalogService.js';

const promoCards = [
  { title: 'Deals under ₹199', kicker: 'Small prices. Big value.', offer: 'SAVE UP TO 40%', art: '🥫 🥛 🍪', tone: 'from-[#f4b95f] to-[#e77a30]' },
  { title: 'Daily Staples Sale', kicker: 'Everyday pantry heroes', offer: 'BULK BUY SAVINGS', art: '🌾 🫘 🫙', tone: 'from-[#d1b37b] to-[#9a6a36]' },
  { title: 'Fresh Produce Picks', kicker: 'Brighten up your basket', offer: 'FRESH DEALS DAILY', art: '🥑 🍅 🍋', tone: 'from-[#a5c978] to-[#37824e]' },
  { title: 'Snacks & Beverages', kicker: 'Treat time starts here', offer: 'MIX, MATCH & SAVE', art: '🥤 🍿 🍫', tone: 'from-[#f3a1a0] to-[#c8494f]' },
  { title: 'Home Care Favourites', kicker: 'Keep every corner fresh', offer: 'UP TO 30% OFF', art: '🧼 🧽 🧴', tone: 'from-[#85c6c2] to-[#308b87]' },
  { title: 'Breakfast Club', kicker: 'Make mornings delicious', offer: 'START FROM ₹49', art: '🥣 🍯 🥐', tone: 'from-[#d3a7d3] to-[#855b9c]' },
];

const panels = [
  { title: 'Trending deals under ₹499', to: '/shop?sort=discount', tint: 'bg-[#F4E1C8]' },
  { title: 'Daily Essentials', to: '/shop?category=household-essentials', tint: 'bg-[#E3ECDD]' },
  { title: 'Lowest prices on SAKI', to: '/shop?sort=discount', tint: 'bg-[#F1DFD4]' },
  { title: 'Pantry Bestsellers', to: '/shop?sort=popularity', tint: 'bg-[#E9E2CF]' },
];

const fallbackItems = [
  { name: 'Pantry staples', category_name: 'Essentials', art: '🌾' },
  { name: 'Fresh picks', category_name: 'Produce', art: '🥑' },
  { name: 'Snacks & treats', category_name: 'Snacks', art: '🍪' },
  { name: 'Home essentials', category_name: 'Household', art: '🧴' },
];

function MiniProduct({ product, index, tint }) {
  const emoji = fallbackItems[index % fallbackItems.length].art;
  return (
    <Link to={product.slug ? `/product/${product.slug}` : '/shop'} className="group min-w-0 rounded-md bg-saki-cream/55 p-2 transition hover:bg-saki-cream">
      <div className={`grid aspect-[1.28] place-items-center overflow-hidden rounded ${tint}`}>
        {(product.imageUrl || product.image_url) ? <img src={product.imageUrl || product.image_url} alt={product.name} loading="lazy" className="h-full w-full object-contain p-1 transition group-hover:scale-105" /> : <span className="text-4xl" aria-hidden="true">{emoji}</span>}
      </div>
      <p className="mt-1.5 line-clamp-2 min-h-8 text-[11px] font-semibold leading-4 text-saki-ink">{product.name || fallbackItems[index % fallbackItems.length].name}</p>
      {(product.sellingPrice != null || product.selling_price != null) && <p className="text-xs font-extrabold text-saki-teal">₹{Number(product.sellingPrice ?? product.selling_price).toFixed(0)}</p>}
    </Link>
  );
}

export default function Home() {
  const { categories = [] } = useOutletContext();
  const [products, setProducts] = useState([]);
  const [catalogOffline, setCatalogOffline] = useState(false);
  const carouselRef = useRef(null);

  useEffect(() => {
    let active = true;
    getProducts({ limit: 16, sort: 'popularity' })
      .then((result) => { if (active) setProducts(result.items || []); })
      .catch(() => { if (active) setCatalogOffline(true); });
    return () => { active = false; };
  }, []);

  const scrollDeals = () => carouselRef.current?.scrollBy({ left: carouselRef.current.clientWidth * 0.82, behavior: 'smooth' });

  return (
    <div className="w-full overflow-x-hidden bg-saki-cream">
      <section className="relative w-full px-2 pb-1 pt-2 sm:px-3" aria-label="Promotional deals">
        <div ref={carouselRef} className="scrollbar-hidden flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-smooth pb-2">
          {promoCards.map((card, index) => (
            <Link key={card.title} to={index === 0 ? '/shop?sort=discount' : '/shop'} className={`group relative flex h-[250px] w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-gradient-to-br ${card.tone} p-4 text-white shadow-sm sm:h-[270px] sm:w-[38%] lg:h-[290px] lg:w-[18%]`}>
              <span className="relative z-10 text-[10px] font-extrabold uppercase tracking-[.16em] text-white/85">SAKI SUPERMARKET</span>
              <h1 className="relative z-10 mt-2 max-w-[180px] font-heading text-xl font-extrabold leading-tight sm:text-2xl">{card.title}</h1>
              <p className="relative z-10 mt-1 text-xs font-medium text-white/90">{card.kicker}</p>
              <div className="absolute inset-x-0 bottom-8 flex h-24 items-center justify-center gap-2 text-4xl drop-shadow sm:h-28 sm:text-5xl" aria-hidden="true">{card.art.split(' ').map((item, i) => <span key={`${item}-${i}`} className={`transition-transform group-hover:-translate-y-1 ${i === 1 ? 'mt-5' : ''}`}>{item}</span>)}</div>
              <span className="absolute inset-x-0 bottom-0 bg-white/95 px-3 py-2 text-center text-[10px] font-extrabold tracking-wider text-saki-teal">{card.offer}</span>
            </Link>
          ))}
        </div>
        <button type="button" onClick={scrollDeals} aria-label="Show more deals" className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-saki-ivory text-saki-teal shadow-lg transition hover:bg-white"><ChevronRight className="h-6 w-6" /></button>
      </section>

      <section className="w-full px-2 pb-4 pt-1 sm:px-3" aria-label="Featured shopping departments">
        {catalogOffline && <p className="mb-2 rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900">Showing popular departments. Live products will appear when the catalog is available.</p>}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {panels.map((panel, panelIndex) => {
            const items = products.length ? products.slice(panelIndex * 4, panelIndex * 4 + 4) : fallbackItems;
            return (
              <article key={panel.title} className="min-w-0 rounded-lg border border-[#E5DCCB] bg-[#FFFDF9] p-3 shadow-sm sm:p-3.5">
                <Link to={panel.to} className="mb-2.5 flex min-h-10 items-start justify-between gap-1 text-saki-ink hover:text-saki-orange">
                  <h2 className="font-heading text-[15px] font-extrabold leading-5 sm:text-base">{panel.title}</h2><ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-saki-orange" />
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  {items.map((product, index) => <MiniProduct key={product.id || `${panel.title}-${index}`} product={product} index={index + panelIndex} tint={panel.tint} />)}
                </div>
                <Link to={panel.to} className="mt-2 block text-xs font-semibold text-saki-teal hover:text-saki-orange">See more <span aria-hidden="true">›</span></Link>
              </article>
            );
          })}
        </div>
      </section>

      {categories.length > 0 && <section className="w-full px-2 pb-5 sm:px-3">
        <div className="flex items-center justify-between rounded-t-lg bg-[#0E4D45] px-3 py-2 text-white"><h2 className="font-heading text-sm font-bold">Shop by category</h2><Link to="/shop" className="text-xs font-semibold">Browse all ›</Link></div>
        <div className="scrollbar-hidden flex gap-2 overflow-x-auto bg-[#FFFDF9] p-2">
          {categories.map((category) => <Link key={category.id} to={`/shop?category=${category.slug}`} className="shrink-0 rounded-full border border-saki-border px-3 py-1.5 text-xs font-semibold text-saki-teal hover:border-saki-orange">{category.name}</Link>)}
        </div>
      </section>}
    </div>
  );
}
