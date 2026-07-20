import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, CircleDot, FolderKanban, LogOut, Settings, VideoIcon } from 'lucide-react';
import clsx from 'clsx';
import { Button } from '../ui/Button.jsx';
import { useAuthStore } from '../../store/authStore.js';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { to: '/recorder', label: 'Recorder', icon: CircleDot },
  { to: '/recordings', label: 'Recordings', icon: FolderKanban },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export function AppLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const usedPercent = Math.min(100, Math.round(((user?.storageUsed || 0) / (user?.storageLimit || 1)) * 100));

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#06111d_0%,#0b1220_45%,#09101b_100%)] text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/8 bg-slate-950/84 px-5 py-6 shadow-[24px_0_60px_rgba(2,6,23,0.35)] backdrop-blur lg:block">
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-md bg-cyan-300 text-slate-950 shadow-[0_12px_30px_rgba(34,211,238,0.22)]">
            <VideoIcon size={22} />
          </div>
          <div>
            <p className="text-base font-semibold text-white">{import.meta.env.VITE_APP_NAME || 'Screen Recorder'}</p>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Control center</p>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-white/8 bg-white/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Workspace summary</p>
          <p className="mt-3 text-2xl font-semibold text-white">{usedPercent}%</p>
          <p className="mt-1 text-sm text-slate-400">of your account storage is allocated</p>
          <div className="mt-4 h-2 rounded-full bg-white/8">
            <div className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-teal-300 to-amber-200" style={{ width: `${usedPercent}%` }} />
          </div>
        </div>

        <nav className="mt-8 grid gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'focus-ring flex items-center gap-3 rounded-md border px-3 py-3 text-sm font-semibold transition',
                  isActive
                    ? 'border-cyan-300/25 bg-cyan-300/12 text-cyan-100'
                    : 'border-transparent text-slate-400 hover:border-white/8 hover:bg-white/5 hover:text-white'
                )
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-8">
          <div className="rounded-lg border border-white/8 bg-slate-900/80 p-4">
            <p className="text-sm font-semibold text-white">{user?.username}</p>
            <p className="mt-1 text-sm text-slate-400">{user?.email}</p>
            <Button variant="secondary" onClick={handleLogout} className="mt-4 w-full justify-center">
              <LogOut size={16} />
              Log out
            </Button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/8 bg-slate-950/70 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav className="flex gap-2 overflow-x-auto lg:hidden">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    clsx(
                      'focus-ring inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold',
                      isActive
                        ? 'border-cyan-300/25 bg-cyan-300/12 text-cyan-100'
                        : 'border-white/8 bg-white/5 text-slate-300'
                    )
                  }
                >
                  <item.icon size={16} />
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-3 rounded-full border border-white/8 bg-white/5 px-3 py-2">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-white">{user?.username}</p>
                <p className="text-xs text-slate-400">{user?.email}</p>
              </div>
              <Button variant="ghost" onClick={handleLogout} aria-label="Log out" className="size-10 px-0">
                <LogOut size={18} />
              </Button>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
