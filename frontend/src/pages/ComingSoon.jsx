import { Link } from 'react-router-dom';

export default function ComingSoon() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="font-heading text-2xl font-bold text-saki-teal">This page is coming soon</h1>
      <p className="mt-2 text-saki-slate">We are building it in the next parts of Phase 4.</p>
      <Link to="/" className="mt-6 inline-block font-semibold text-saki-teal underline">Back to home</Link>
    </div>
  );
}
