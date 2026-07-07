import { NavLink } from 'react-router-dom';
import { FiHome, FiUser, FiFileText, FiMessageSquare, FiBriefcase, FiMap, FiShield, FiZap } from 'react-icons/fi';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: FiHome },
  { to: '/profile', label: 'Profile', icon: FiUser },
  { to: '/resume', label: 'Resume', icon: FiFileText },
  { to: '/career-coach', label: 'Career Coach', icon: FiMessageSquare },
  { to: '/interview', label: 'Interview', icon: FiBriefcase },
  { to: '/roadmap', label: 'Roadmap', icon: FiMap },
  { to: '/admin', label: 'Admin', icon: FiShield }
];

export const Sidebar = () => {
  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-slate-800 bg-slate-950 lg:flex lg:sticky lg:top-0">
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500">
          <FiZap className="text-white text-sm" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white leading-none">Career OS</p>
          <p className="text-[11px] text-slate-500 mt-0.5">AI Resume Coach</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-600">Menu</p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive ? 'nav-active' : 'nav-idle'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={isActive ? 'text-emerald-400' : 'text-slate-500'} size={15} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 px-4 py-4">
        <p className="text-[11px] text-slate-600">AI Resume & Career Coach</p>
        <p className="text-[11px] text-slate-700 mt-0.5">Powered by Mistral AI</p>
      </div>
    </aside>
  );
};
