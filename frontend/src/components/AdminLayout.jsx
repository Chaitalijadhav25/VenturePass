import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  Bell,
  BriefcaseBusiness,
  CreditCard,
  FileText,
  LayoutDashboard,
  Menu,
  Search,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, path: '/admin' },
  { label: 'Competitions', icon: Award, path: '/admin/competitions' },
  { label: 'Workshops', icon: BriefcaseBusiness, path: '/admin/workshops' },
  { label: 'Registrations', icon: Users, path: '/admin/registrations' },
  { label: 'Payments', icon: CreditCard, path: '/admin', section: 'payments' },
  { label: 'Reports', icon: FileText, path: '/admin', section: 'reports' },
];

export default function AdminLayout({ title = 'Admin Dashboard', children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (item) => {
    setMobileNavOpen(false);
    if (location.pathname === item.path && item.section) {
      document.getElementById(item.section)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(item.section ? `${item.path}#${item.section}` : item.path);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link to="/admin" className="flex items-center gap-3 px-3 py-2">
        <span className="grid size-10 place-items-center rounded-xl bg-violet-500 font-bold shadow-lg shadow-violet-500/20">VP</span>
        <div>
          <p className="font-bold">VenturePass</p>
          <p className="text-xs text-slate-500">Admin Console</p>
        </div>
      </Link>
      <nav className="mt-8 space-y-1">
        {navItems.map(({ label, icon: Icon, path, section }) => {
          const active = location.pathname === path && (!section || location.hash === `#${section}`);
          return (
            <button
              key={label}
              onClick={() => handleNavigation({ path, section })}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${active ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Icon size={18} />{label}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-white/8 pt-4">
        <div className="mb-3 px-3">
          <p className="truncate text-sm font-semibold">{user?.name || 'Super Admin'}</p>
          <p className="truncate text-xs text-slate-500">{user?.email}</p>
        </div>
        <button onClick={handleLogout} className="w-full rounded-xl px-3 py-2 text-left text-sm text-slate-400 hover:bg-white/5 hover:text-white">Log out</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080d20] text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-white/8 bg-[#0b1020] p-4 lg:block">{sidebar}</aside>
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close navigation" className="absolute inset-0 bg-black/70" onClick={() => setMobileNavOpen(false)} />
          <aside className="relative h-full w-72 bg-[#0b1020] p-4">
            <button aria-label="Close" onClick={() => setMobileNavOpen(false)} className="absolute right-4 top-4 text-slate-400"><X /></button>
            {sidebar}
          </aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/8 bg-[#080d20]/90 px-5 backdrop-blur-xl lg:px-8">
          <div className="flex items-center gap-3">
            <button aria-label="Open navigation" onClick={() => setMobileNavOpen(true)} className="lg:hidden"><Menu /></button>
            <h1 className="heading text-xl font-bold sm:text-2xl">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-white/8 bg-white/[.03] px-3 py-2 md:flex">
              <Search size={16} className="text-slate-500" />
              <input aria-label="Search" placeholder="Search..." className="w-40 bg-transparent text-sm outline-none" />
            </div>
            <button aria-label="Notifications" className="relative grid size-10 place-items-center rounded-xl border border-white/8 bg-white/[.03]"><Bell size={18} /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-cyan-300" /></button>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 py-7 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
