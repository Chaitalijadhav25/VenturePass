import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [open,setOpen]=useState(false);
  const {user,logout}=useAuth();
  const navigate=useNavigate();
  const links=user?.role==='admin'
    ? [['Home','/'],['Competitions','/competitions'],['Workshops','/workshops'],['About','/#about'],['Admin Dashboard','/admin']]
    : user?.role==='user'
      ? [['Home','/'],['Competitions','/competitions'],['Workshops','/workshops'],['About','/#about'],['Dashboard','/dashboard']]
      : [['Home','/'],['Competitions','/competitions'],['Workshops','/workshops'],['About','/#about']];
  const handleLogout=()=>{logout();setOpen(false);navigate('/')};
  return <motion.header initial={{y:-30,opacity:0}} animate={{y:0,opacity:1}} className="sticky top-0 z-50 border-b border-white/8 bg-[#0B1020]/85 backdrop-blur-xl"><nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"><Link to="/" className="flex items-center gap-2.5 font-bold text-white"><span className="grid size-10 place-items-center rounded-xl bg-violet-500"><Sparkles size={21}/></span><span>Venture<span className="text-violet-400">Pass</span></span></Link><div className="hidden items-center gap-7 lg:flex">{links.map(([label,to])=>to.startsWith('/#')?<a key={to} href={to} className="text-sm font-medium text-slate-300 transition hover:text-white">{label}</a>:<NavLink key={to} to={to} className={({isActive})=>`text-sm font-medium transition ${isActive?'text-violet-300':'text-slate-300 hover:text-white'}`}>{label}</NavLink>)}</div><div className="hidden items-center gap-3 lg:flex">{!user?<><Link to="/login" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/5">Login</Link><Link to="/register" className="rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white">Register</Link></>:<>{user.role==='admin'&&<Link to="/admin" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/5">Admin</Link>}<button onClick={handleLogout} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold">Logout</button></>}</div><button onClick={()=>setOpen(!open)} className="text-white lg:hidden" aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></nav>{open&&<motion.div initial={{height:0}} animate={{height:'auto'}} className="border-t border-white/8 px-5 pb-5 lg:hidden">{links.map(([label,to])=>to.startsWith('/#')?<a key={to} href={to} onClick={()=>setOpen(false)} className="block py-3 text-slate-200">{label}</a>:<NavLink key={to} to={to} onClick={()=>setOpen(false)} className="block py-3 text-slate-200">{label}</NavLink>)}{!user?<><Link to="/login" onClick={()=>setOpen(false)} className="block py-3">Login</Link><Link to="/register" onClick={()=>setOpen(false)} className="mt-2 block rounded-xl bg-violet-500 px-4 py-3 text-center font-semibold">Register</Link></>:<>{user.role==='admin'&&<Link to="/admin" onClick={()=>setOpen(false)} className="block py-3">Admin</Link>}<button onClick={handleLogout} className="mt-2 w-full rounded-xl border border-white/10 py-3 text-left">Logout</button></>}</motion.div>}</motion.header>
}
