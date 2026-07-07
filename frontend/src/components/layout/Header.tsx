import { FiMenu, FiLogOut, FiBell } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export const Header = ({ onMenuClick }: { onMenuClick?: () => void }) => {
  const { user, logout } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3 backdrop-blur-xl md:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        {onMenuClick ? (
          <button
            onClick={onMenuClick}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            <FiMenu size={16} />
          </button>
        ) : null}
        <div>
          <p className="text-sm font-semibold text-white leading-none">
            {user?.name || 'User'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">{user?.email || ''}</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:text-white"
          aria-label="Notifications"
        >
          <FiBell size={15} />
        </button>

        {/* Avatar */}
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 text-xs font-bold text-white select-none">
          {initials}
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
        >
          <FiLogOut size={13} />
          <span className="hidden sm:block">Logout</span>
        </button>
      </div>
    </header>
  );
};
