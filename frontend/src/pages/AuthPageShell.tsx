import { Link } from 'react-router-dom';
import { ReactNode } from 'react';
import { FiZap, FiCheckCircle } from 'react-icons/fi';

const highlights = [
  'ATS resume analysis',
  'Mock interview scoring',
  'Skill gap detection',
  'Weekly learning plans'
];

export const AuthPageShell = ({
  title,
  subtitle,
  children,
  footerLink,
  footerText
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footerLink: string;
  footerText: string;
}) => {
  return (
    <div className="min-h-screen bg-[#0a0f1e] lg:grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="relative hidden overflow-hidden border-r border-slate-800 bg-slate-950 p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_30%_40%,rgba(52,211,153,0.06),transparent)]" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        </div>

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500">
            <FiZap className="text-white text-sm" />
          </div>
          <span className="text-sm font-semibold text-white">Career OS</span>
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl font-black text-white leading-tight xl:text-5xl">
            Your personal{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              AI career coach
            </span>
          </h1>
          <p className="mt-4 text-slate-400 leading-relaxed text-sm xl:text-base">
            Resume analysis, interview prep, skill roadmaps, and career guidance — built for modern students and developers.
          </p>
          <ul className="mt-8 space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-sm text-slate-300">
                <FiCheckCircle className="text-emerald-400 shrink-0" size={15} />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 text-xs text-slate-700">
          Powered by Mistral AI
        </div>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center px-4 py-16 sm:px-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500">
              <FiZap className="text-white text-xs" />
            </div>
            <span className="text-sm font-semibold text-white">Career OS</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">{title}</h2>
            <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
          </div>

          <div className="card">
            {children}
          </div>

          <p className="mt-5 text-center text-sm text-slate-500">
            {footerText}{' '}
            <Link to={footerLink} className="font-medium text-emerald-400 transition hover:text-emerald-300">
              {footerLink === '/register' ? 'Create account' : 'Sign in'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
