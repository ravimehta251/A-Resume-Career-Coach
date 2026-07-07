import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { FiHome, FiUser, FiFileText, FiMessageSquare, FiBriefcase, FiMap, FiShield } from 'react-icons/fi';

const mobileNav = [
  { to: '/dashboard', label: 'Overview', icon: FiHome },
  { to: '/profile', label: 'Profile', icon: FiUser },
  { to: '/resume', label: 'Resume', icon: FiFileText },
  { to: '/career-coach', label: 'Coach', icon: FiMessageSquare },
  { to: '/interview', label: 'Interview', icon: FiBriefcase },
  { to: '/roadmap', label: 'Roadmap', icon: FiMap },
  { to: '/admin', label: 'Admin', icon: FiShield }
];

export const AppLayout = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-slate-100 lg:flex">
      <Sidebar />

      <div className="flex min-h-screen flex-1 flex-col overflow-hidden">
        <Header onMenuClick={() => setMenuOpen((v) => !v)} />

        {/* Mobile menu */}
        {menuOpen ? (
          <div className="border-b border-slate-800 bg-slate-950 px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {mobileNav.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    location.pathname === to
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        <main
          key={location.pathname}
          className="flex-1 px-4 py-6 md:px-8 md:py-8 max-w-7xl w-full mx-auto"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};
