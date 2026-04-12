import { motion } from 'framer-motion';
import { Check, Clock } from 'lucide-react';

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function TagihanChecklist({ tagihan, onToggle }) {
  const isPaid = tagihan.sudah_dibayar;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.01 }}
      className={`relative flex items-center p-4 rounded-xl border transition-all duration-300 backdrop-blur-md ${
        isPaid 
          ? 'bg-slate-900/30 border-white/5 opacity-50 grayscale hover:grayscale-0' 
          : 'bg-slate-900/50 border-white/10 hover:border-cyan-400/30 shadow-lg'
      }`}
    >
      <button 
        onClick={() => onToggle(tagihan.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-md border flex items-center justify-center mr-4 transition-colors ${
          isPaid 
            ? 'bg-cyan-500 border-cyan-500 text-white shadow-[0_0_10px_rgba(34,211,238,0.5)]' 
            : 'border-slate-500 hover:border-cyan-400 text-transparent'
        }`}
      >
        <Check size={14} className={isPaid ? 'opacity-100' : 'opacity-0'} />
      </button>

      <div className={`flex-1 ${isPaid ? 'line-through text-slate-500' : 'text-white'}`}>
        <h4 className="font-semibold text-sm md:text-base">{tagihan.nama}</h4>
        <div className="flex items-center gap-1.5 text-xs mt-1 text-slate-400">
          <Clock size={12} />
          <span>Jatuh tempo: {formatDate(tagihan.jatuh_tempo)}</span>
        </div>
      </div>

      <div className={`text-right ${isPaid ? 'text-slate-500' : 'text-white font-bold'}`}>
        {formatRupiah(tagihan.jumlah)}
      </div>

    </motion.div>
  );
}
