import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
export default function Modal({ open, onClose, title, children, className = 'max-w-lg' }) {
  return <AnimatePresence>{open && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm" onMouseDown={onClose}><motion.div initial={{scale:.94,y:20}} animate={{scale:1,y:0}} exit={{scale:.96,y:10}} onMouseDown={e=>e.stopPropagation()} className={`my-4 w-full ${className} rounded-2xl border border-white/10 bg-[#11172d] p-6 shadow-2xl`}><div className="flex items-center justify-between"><h2 className="text-xl font-bold text-white">{title}</h2><button onClick={onClose} className="text-slate-400 hover:text-white"><X/></button></div><div className="mt-5">{children}</div></motion.div></motion.div>}</AnimatePresence>
}
