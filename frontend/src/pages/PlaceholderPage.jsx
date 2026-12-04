export default function PlaceholderPage({ title, description }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="rounded-full bg-saki-orange/10 px-3 py-1 text-xs font-semibold text-saki-orange">
          Scaffold Ready
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold text-saki-navy">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
      </div>
    </div>
  );
}
