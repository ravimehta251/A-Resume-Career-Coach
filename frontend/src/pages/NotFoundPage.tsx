import { Link } from 'react-router-dom';

export const NotFoundPage = () => (
  <div className="grid min-h-screen place-items-center px-4 text-center">
    <div className="card max-w-lg">
      <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">404</p>
      <h1 className="mt-4 text-4xl font-black text-white">Page not found</h1>
      <p className="mt-4 text-slate-400">The page you requested does not exist.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/" className="btn-secondary">Go home</Link>
        <Link to="/dashboard" className="btn-primary">Dashboard</Link>
      </div>
    </div>
  </div>
);
