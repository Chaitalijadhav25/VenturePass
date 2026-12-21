import { useState } from 'react';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockAuthService } from '../services/mockAuthService';

export default function Login() {
  const [show, setShow] = useState(false);
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    setMessage('');
    if (!/\S+@\S+\.\S+/.test(values.email.trim())) next.email = 'Enter a valid email';
    if (!values.password) next.password = 'Enter your password';
    setErrors(next);
    if (Object.keys(next).length) return;
    try {
      login(mockAuthService.authenticateStudent(values.email, values.password), remember);
      navigate('/', { replace: true });
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#080d20] px-5 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[.045] p-8 shadow-2xl">
        <Link to="/" className="flex items-center justify-center gap-2 text-xl font-bold">
          <span className="grid size-10 place-items-center rounded-xl bg-violet-500"><Sparkles size={20}/></span>VenturePass
        </Link>
        <h1 className="mt-8 text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-400">Sign in to manage competitions and workshops.</p>
        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div>
            <label className="text-sm text-slate-300">Email address</label>
            <input value={values.email} onChange={(event) => setValues({...values, email: event.target.value})} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.05] px-4 py-3 outline-none focus:border-violet-400"/>
            {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
          </div>
          <div>
            <label className="text-sm text-slate-300">Password</label>
            <div className="mt-2 flex items-center rounded-xl border border-white/10 bg-white/[.05] pr-3 focus-within:border-violet-400">
              <input type={show ? 'text' : 'password'} value={values.password} onChange={(event) => setValues({...values, password: event.target.value})} className="w-full bg-transparent px-4 py-3 outline-none"/>
              <button type="button" onClick={() => setShow(!show)} className="text-slate-400" aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password}</p>}
          </div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="accent-violet-500"/>Remember me</label>
            <button type="button" onClick={() => setMessage('Password recovery is a mock UI only.')} className="text-violet-300">Forgot password?</button>
          </div>
          {message && <p className="text-sm text-rose-300">{message}</p>}
          <button className="w-full rounded-xl bg-violet-500 py-3 font-semibold">Sign in</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">New here? <Link to="/register" className="text-violet-300">Create account</Link></p>
      </div>
    </div>
  );
}
