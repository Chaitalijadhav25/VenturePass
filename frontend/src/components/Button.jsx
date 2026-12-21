import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  const variants = {
    primary: 'bg-violet-500 hover:bg-violet-400 text-white shadow-[0_10px_30px_rgba(139,92,246,.25)]',
    secondary: 'bg-white/8 hover:bg-white/12 text-white border border-white/10',
    ghost: 'text-slate-300 hover:text-white hover:bg-white/5',
  };
  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: .97 }} type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`} {...props}>
      {children}
    </motion.button>
  );
}
