import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { mockCompetitions } from '../../data/mockCompetitions';

export default function Competitions() {
  const [search,setSearch]=useState('');
  const filtered=mockCompetitions.filter(c=>`${c.name} ${c.category}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="min-h-screen bg-[#080d20] text-white"><Navbar/><main className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><p className="text-sm font-semibold text-violet-300">Compete, collaborate and celebrate</p><h1 className="mt-2 text-4xl font-bold md:text-5xl">Competitions</h1><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search competitions" className="mt-8 w-full max-w-xl rounded-xl border border-white/10 bg-white/[.05] px-4 py-3 outline-none focus:border-violet-400"/><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map(c=><motion.article initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} key={c.id} className="overflow-hidden rounded-2xl border border-white/8 bg-white/[.045]"><Link to={`/competitions/${c.id}`}><img src={c.banner} alt="" className="h-52 w-full object-cover"/><div className="p-5"><span className={`rounded-full px-2.5 py-1 text-xs ${c.status==='OPEN'?'bg-emerald-400/15 text-emerald-300':'bg-rose-400/15 text-rose-300'}`}>{c.status==='OPEN'?'Registration open':'Registration closed'}</span><h2 className="mt-4 text-xl font-bold">{c.name}</h2><div className="mt-4 space-y-2 text-sm text-slate-400"><p className="flex gap-2"><CalendarDays size={16}/>{new Date(c.date).toLocaleDateString()} • {c.startTime}</p><p className="flex gap-2"><MapPin size={16}/>{c.venue}</p><p className="flex gap-2"><Users size={16}/>{Math.max(c.capacity-c.confirmedParticipants,0)} slots remaining</p></div></div></Link></motion.article>)}</div></main><Footer/></div>
}
