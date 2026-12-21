import { useEffect, useState } from 'react';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockAuthService } from '../services/mockAuthService';

export default function AdminLogin() {
  const [show,setShow]=useState(false);
  const [values,setValues]=useState({email:'',password:''});
  const [error,setError]=useState('');
  const [loading,setLoading]=useState(false);
  const { user,login }=useAuth();
  const navigate=useNavigate();

  useEffect(()=>{
    if(user?.role==='admin') navigate('/admin',{replace:true});
  },[navigate,user]);

  const submit=(event)=>{
    event.preventDefault();
    setError('');
    if(!/\S+@\S+\.\S+/.test(values.email)) return setError('Enter a valid email.');
    if(!values.password) return setError('Enter your password.');
    setLoading(true);
    setTimeout(()=>{
      try {
        const admin=mockAuthService.authenticateAdmin(values.email,values.password);
        login(admin,true);
      } catch(authError) {
        setError(authError.message);
      } finally {
        setLoading(false);
      }
    },450);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#080d20] px-5 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[.045] p-8 shadow-2xl">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold"><ShieldCheck className="text-violet-400"/>VenturePass Admin</Link>
        <h1 className="mt-8 text-3xl font-bold">Super Admin login</h1>
        <p className="mt-2 text-sm text-slate-400">Authorized owner access only. This is a mock frontend login.</p>
        <form onSubmit={submit} className="mt-7 space-y-5">
          <div><label className="text-sm text-slate-300">Email address</label><input value={values.email} onChange={e=>setValues({...values,email:e.target.value})} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.05] px-4 py-3 outline-none focus:border-violet-400"/></div>
          <div><label className="text-sm text-slate-300">Password</label><div className="mt-2 flex items-center rounded-xl border border-white/10 bg-white/[.05] pr-3"><input type={show?'text':'password'} value={values.password} onChange={e=>setValues({...values,password:e.target.value})} className="w-full bg-transparent px-4 py-3 outline-none"/><button type="button" onClick={()=>setShow(!show)} className="text-slate-400">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></div>
          {error&&<p className="text-sm text-rose-400">{error}</p>}
          <button disabled={loading} className="w-full rounded-xl bg-violet-500 py-3 font-semibold disabled:opacity-60">{loading?'Signing in...':'Sign in'}</button>
        </form>
        <p className="mt-5 text-xs leading-5 text-slate-500">Frontend-only mock: real passwords and authorization must be enforced by the future backend.</p>
      </div>
    </div>
  );
}
