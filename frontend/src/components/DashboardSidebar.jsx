import { Award, BriefcaseBusiness, LayoutDashboard, Settings } from 'lucide-react';
export default function DashboardSidebar({ items = ['Overview','My competitions','Workshops','Profile'], active, onChange }) {
  const icons=[LayoutDashboard,Award,BriefcaseBusiness,Settings];
  return <aside className="rounded-2xl border border-white/8 bg-white/[.035] p-3 md:w-56">{items.map((item,i)=>{const Icon=icons[i]||Users;return <button key={item} onClick={()=>onChange?.(item)} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm ${active===item?'bg-violet-500 text-white':'text-slate-400 hover:bg-white/5 hover:text-white'}`}><Icon size={18}/>{item}</button>})}</aside>
}
