import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#06091a]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div><div className="flex items-center gap-2 font-bold text-white"><span className="grid size-9 place-items-center rounded-lg bg-violet-500"><Sparkles size={18}/></span>VenturePass</div><p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">College Competition & Workshop Management System.</p></div>
        <FooterLinks title="Platform" links={[['Competitions','/competitions'],['Workshops','/workshops'],['About','/#about']]} />
        <FooterLinks title="Support" links={[['Contact','mailto:hello@venturepass.local'],['FAQs','/#about'],['Privacy Policy','/#about']]} />
        <FooterLinks title="Account" links={[['Login','/login'],['Register','/register']]} />
      </div>
      <div className="border-t border-white/8 py-6 text-center text-xs text-slate-500">
        © 2026 VenturePass. Developed by Chaitali Jadhav. All rights reserved.
      </div>
    </footer>
  );
}

function FooterLinks({title,links}) {
  return <div><h3 className="font-semibold">{title}</h3><div className="mt-4 space-y-3">{links.map(([label,to]) => to.startsWith('mailto:') ? <a key={label} href={to} className="block text-sm text-slate-400 hover:text-violet-300">{label}</a> : to.startsWith('/#') ? <a key={label} href={to} className="block text-sm text-slate-400 hover:text-violet-300">{label}</a> : <Link key={label} to={to} className="block text-sm text-slate-400 hover:text-violet-300">{label}</Link>)}</div></div>
}
