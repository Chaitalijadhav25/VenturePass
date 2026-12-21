import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Download } from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function CompetitionConfirmation() {
 const {state}=useLocation();
 if(!state) return <div className="min-h-screen bg-[#080d20] text-white"><Navbar/><p className="p-20 text-center">No registration data found.</p></div>;
 return <div className="min-h-screen bg-[#080d20] text-white"><Navbar/><main className="mx-auto max-w-3xl px-5 py-16 text-center"><CheckCircle2 className="mx-auto size-16 text-emerald-400"/><h1 className="mt-5 text-4xl font-bold">Registration reserved</h1><p className="mt-3 text-slate-400">This is a frontend demo confirmation; payment has not been processed or verified.</p><div className="mt-8 rounded-2xl border border-white/10 bg-white/[.035] p-6 text-left"><p className="text-sm text-slate-400">Registration ID</p><p className="mt-1 text-2xl font-bold text-violet-300">{state.registrationId}</p><div className="mt-5 border-t border-white/8 pt-5"><p className="font-semibold">{state.competition.name}</p><p className="mt-2 text-sm text-slate-400">{state.type==='team'?`Team: ${state.teamName}`:'Individual registration'} • Demo fee ₹{state.totalFee}</p></div></div><div className="mt-6 flex flex-wrap justify-center gap-3"><button onClick={()=>window.print()} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3"><Download size={18}/>Print confirmation</button><Link to="/dashboard" className="rounded-xl bg-violet-500 px-5 py-3 font-semibold">View dashboard</Link></div></main></div>
}
