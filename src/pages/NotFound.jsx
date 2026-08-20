import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <p className="font-display text-7xl font-extrabold text-navy-900/10">404</p>
      <h1 className="font-display text-2xl font-bold text-navy-950 mt-2">Page not found</h1>
      <p className="text-navy-600 mt-2">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-navy-950 px-8 py-3 font-semibold text-white hover:bg-lime-400 hover:text-navy-950 transition-colors">
        Back to Home
      </Link>
    </div>
  );
}
