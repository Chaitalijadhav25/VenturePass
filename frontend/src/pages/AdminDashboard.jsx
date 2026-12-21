import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Award, BriefcaseBusiness, ChevronRight, CreditCard, Download, TrendingUp, Users } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { useAuth } from '../context/AuthContext';

const overviewStats = [
  { label: 'Total Registrations', value: '1,284', change: '+12.5%', icon: Users, color: 'violet' },
  { label: 'Competitions', value: '18', change: '+3 this month', icon: Award, color: 'cyan' },
  { label: 'Workshops', value: '12', change: '+2 this month', icon: BriefcaseBusiness, color: 'pink' },
  { label: 'Revenue', value: '₹84,920', change: '+18.2%', icon: TrendingUp, color: 'green' },
];

const registrations = [
  { name: 'Aarav Sharma', email: 'aarav@example.com', event: 'Hackathon 2026', type: 'Competition', date: '19 Dec, 10:42 AM', amount: '₹499', status: 'Paid' },
  { name: 'Diya Mehta', email: 'diya@example.com', event: 'UI/UX Sprint', type: 'Competition', date: '19 Dec, 10:18 AM', amount: '₹299', status: 'Paid' },
  { name: 'Rohan Patel', email: 'rohan@example.com', event: 'AI Masterclass', type: 'Workshop', date: '19 Dec, 9:55 AM', amount: '₹699', status: 'Paid' },
  { name: 'Sara Khan', email: 'sara@example.com', event: 'Startup Pitch', type: 'Competition', date: '19 Dec, 9:31 AM', amount: '₹399', status: 'Pending' },
];

const colorClasses = {
  violet: 'border-violet-400/20 bg-violet-500/10 text-violet-300',
  cyan: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-300',
  pink: 'border-pink-400/20 bg-pink-400/10 text-pink-300',
  green: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300',
};

function downloadReport(format) {
  const headers = ['Name', 'Email', 'Event', 'Type', 'Date', 'Amount', 'Status'];
  const rows = registrations.map((item) => [item.name, item.email, item.event, item.type, item.date, item.amount, item.status]);
  const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
  const isExcel = format === 'excel';
  const blob = new Blob([isExcel ? `\ufeff${csv}` : csv], { type: isExcel ? 'application/vnd.ms-excel;charset=utf-8' : 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = isExcel ? 'venturepass-registrations.xls' : 'venturepass-registrations.csv';
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const timer = window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' }), 50);
    return () => window.clearTimeout(timer);
  }, [location]);

  return (
    <AdminLayout title="Admin Dashboard">
      <section id="overview" className="scroll-mt-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-sm text-violet-300">Dashboard overview</p><h2 className="heading mt-1 text-2xl font-bold sm:text-3xl">Welcome back, {user?.name || 'Admin'}</h2><p className="mt-1 text-sm text-slate-400">Here is what is happening across VenturePass today.</p></div>
          <button onClick={() => downloadReport('csv')} className="flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold shadow-lg shadow-violet-500/20"><Download size={17}/> Export report</button>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewStats.map(({ label, value, change, icon: Icon, color }) => (
            <article key={label} className="rounded-2xl border border-white/8 bg-white/[.035] p-5">
              <div className="flex items-start justify-between"><div className={`grid size-11 place-items-center rounded-xl border ${colorClasses[color]}`}><Icon size={21}/></div><span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[11px] font-semibold text-emerald-300">{change}</span></div>
              <p className="mt-5 text-sm text-slate-400">{label}</p><p className="heading mt-1 text-3xl font-bold">{value}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="competitions" className="mt-7 scroll-mt-24 grid gap-4 xl:grid-cols-2">
        <article className="rounded-2xl border border-violet-400/15 bg-gradient-to-br from-violet-500/10 to-transparent p-5">
          <div className="flex items-start justify-between"><div className="grid size-11 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Award/></div><span className="text-xs text-slate-500">18 active</span></div>
          <h3 className="heading mt-5 text-xl font-bold">Competition management</h3><p className="mt-2 text-sm text-slate-400">8 competitions currently open for registration with 824 total entries.</p>
          <Link to="/admin/competitions" className="mt-5 flex items-center gap-1 text-sm font-semibold text-violet-300">Open competitions <ChevronRight size={16}/></Link>
        </article>
        <article id="workshops" className="scroll-mt-24 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/10 to-transparent p-5">
          <div className="flex items-start justify-between"><div className="grid size-11 place-items-center rounded-xl bg-cyan-400/15 text-cyan-300"><BriefcaseBusiness/></div><span className="text-xs text-slate-500">12 scheduled</span></div>
          <h3 className="heading mt-5 text-xl font-bold">Workshop management</h3><p className="mt-2 text-sm text-slate-400">460 participants across upcoming workshops and 5 waitlists.</p>
          <Link to="/admin/workshops" className="mt-5 flex items-center gap-1 text-sm font-semibold text-cyan-300">Open workshops <ChevronRight size={16}/></Link>
        </article>
      </section>

      <section id="registrations" className="mt-7 scroll-mt-24 grid gap-4 xl:grid-cols-[1.55fr_.8fr]">
        <article className="overflow-hidden rounded-2xl border border-white/8 bg-white/[.035]">
          <div className="flex items-center justify-between border-b border-white/8 p-5"><div><h3 className="heading text-lg font-bold">Recent registrations</h3><p className="mt-1 text-xs text-slate-500">Latest participant activity</p></div><span className="text-xs text-slate-400">View all</span></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-white/[.025] text-xs text-slate-500"><tr><th className="px-5 py-3 font-medium">Participant</th><th className="px-5 py-3 font-medium">Event</th><th className="px-5 py-3 font-medium">Date</th><th className="px-5 py-3 font-medium">Amount</th><th className="px-5 py-3 font-medium">Status</th></tr></thead>
            <tbody>{registrations.map((item) => <tr key={item.email} className="border-t border-white/[.06]"><td className="px-5 py-4"><p className="font-medium">{item.name}</p><p className="text-xs text-slate-500">{item.email}</p></td><td className="px-5 py-4"><p>{item.event}</p><p className="text-xs text-slate-500">{item.type}</p></td><td className="px-5 py-4 text-slate-400">{item.date}</td><td className="px-5 py-4">{item.amount}</td><td className="px-5 py-4"><span className={`rounded-full px-2 py-1 text-xs ${item.status==='Paid'?'bg-emerald-400/10 text-emerald-300':'bg-amber-400/10 text-amber-300'}`}>{item.status}</span></td></tr>)}</tbody>
          </table></div>
        </article>
        <article id="payments" className="scroll-mt-24 rounded-2xl border border-white/8 bg-white/[.035] p-5">
          <div className="flex items-center justify-between"><h3 className="heading text-lg font-bold">Payment overview</h3><CreditCard className="text-cyan-300"/></div>
          <p className="mt-5 text-sm text-slate-400">Total revenue</p><p className="heading mt-1 text-3xl font-bold">₹84,920</p>
        </article>
      </section>
      <section id="reports" className="mt-7 scroll-mt-24 rounded-2xl border border-white/8 bg-white/[.035] p-5"><h3 className="heading text-lg font-bold">Reports & exports</h3><p className="mt-1 text-sm text-slate-400">Download participant and registration data.</p></section>
    </AdminLayout>
  );
}
