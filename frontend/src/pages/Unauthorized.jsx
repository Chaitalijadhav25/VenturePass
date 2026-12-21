import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function Unauthorized() {
  return <div className="min-h-screen bg-[#080d20] text-white"><Navbar/><main className="grid min-h-[70vh] place-items-center px-5 text-center"><div><ShieldAlert className="mx-auto size-14 text-violet-400"/><h1 className="mt-5 text-3xl font-bold">Unauthorized</h1><p className="mt-3 text-slate-400">Your account does not have permission to view this page.</p><Link to="/" className="mt-6 inline-block rounded-xl bg-violet-500 px-5 py-3 font-semibold">Return home</Link></div></main></div>;
}
