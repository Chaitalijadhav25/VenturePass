import { useState } from 'react';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { mockAuthService } from '../services/mockAuthService';

export default function Register() {
 const [show,setShow]=useState(false);
 const [values,setValues]=useState({email:'',password:'',confirm:''});
 const [errors,setErrors]=useState({});
 const [message,setMessage]=useState('');
 const navigate=useNavigate();
 const submit=e=>{
  e.preventDefault(); const next={}; setMessage('');
  if(!/\S+@\S+\.\S+/.test(values.email.trim())) next.email='Enter a valid email';
  if(values.password.length<6) next.password='Use at least 6 characters';
  if(values.password!==values.confirm) next.confirm='Passwords do not match';
  setErrors(next);
  if(Object.keys(next).length) return;
  try {
   mockAuthService.registerStudent({email:values.email,password:values.password});
   navigate('/login',{replace:true});
  } catch(error) {
   setMessage(error.message);
  }
 };
 return <div className="grid min-h-screen place-items-center bg-[#080d20] px-5 py-10 text-white"><div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[.045] p-8"><Link to="/" className="flex items-center justify-center gap-2 text-xl font-bold"><span className="grid size-10 place-items-center rounded-xl bg-violet-500"><Sparkles size={20}/></span>VenturePass</Link><h1 className="mt-8 text-3xl font-bold">Create account</h1><p className="mt-2 text-sm text-slate-400">Create your VenturePass sign-in.</p><form onSubmit={submit} noValidate className="mt-7 space-y-4">{[['email','Email address','email'],['password','Create password','password'],['confirm','Confirm password','password']].map(([key,label,type])=><div key={key}><label className="text-sm text-slate-300">{label}</label><div className="mt-2 flex rounded-xl border border-white/10 bg-white/[.05] pr-3"><input type={(key==='password'||key==='confirm')&&show?'text':type} value={values[key]} onChange={e=>setValues({...values,[key]:e.target.value})} className="w-full bg-transparent px-4 py-3 outline-none"/>{(key==='password'||key==='confirm')&&<button type="button" onClick={()=>setShow(!show)} className="text-slate-400">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button>}</div>{errors[key]&&<p className="mt-1 text-xs text-rose-400">{errors[key]}</p>}</div>)}{message&&<p className="text-sm text-rose-400">{message}</p>}<button className="w-full rounded-xl bg-violet-500 py-3 font-semibold">Create account</button></form><p className="mt-5 text-center text-sm text-slate-400">Already registered? <Link to="/login" className="text-violet-300">Sign in</Link></p></div></div>
}
