import { useState } from 'react';
import { Award, BriefcaseBusiness } from 'lucide-react';
import Navbar from '../components/Navbar';
import DashboardSidebar from '../components/DashboardSidebar';
import StatsCard from '../components/StatsCard';
import { useAuth } from '../context/AuthContext';

export default function UserDashboard() {
 const [active,setActive]=useState('Overview');
 const {user}=useAuth();
 return <div className="min-h-screen bg-[#080d20] text-white"><Navbar/><main className="mx-auto max-w-7xl px-5 py-10 lg:px-8"><div className="flex flex-col gap-6 md:flex-row"><DashboardSidebar items={['Overview','My competitions','Workshops','Profile']} active={active} onChange={setActive}/><div className="min-w-0 flex-1"><div className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-700 p-7"><p className="text-sm text-violet-100">Welcome back</p><h1 className="mt-1 break-all text-2xl font-bold">{user?.email}</h1></div>{active==='Overview'&&<><div className="mt-6 grid gap-4 sm:grid-cols-2"><StatsCard icon={Award} label="Competition registrations" value="2"/><StatsCard icon={BriefcaseBusiness} label="Workshop participation" value="—"/></div><div className="mt-6 rounded-2xl border border-white/8 p-6"><h2 className="font-bold">Your activity</h2> <p className="mt-3 text-sm text-slate-400">Competition and workshop activity will appear here.</p></div></>}{active!=='Overview'&&<div className="mt-6 rounded-2xl border border-white/8 p-6"><h2 className="text-xl font-bold">{active}</h2><p className="mt-3 text-sm text-slate-400">This dashboard section is preserved as a clean placeholder.</p></div>}</div></div></main></div>
}
