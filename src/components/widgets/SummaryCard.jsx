import { motion } from 'framer-motion';
import FloatingSticker from './FloatingSticker';

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export default function SummaryCard({
  label,
  value = 0,
  icon,
  gradient = 'from-cyan-400 to-purple-500',
  emoji = '✨',
  stickerPos = 'top-right',
  index = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, borderColor: 'rgba(34,211,238,0.3)' }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md shadow-lg shadow-black/40 p-5 transition-all duration-300 hover:border-cyan-400/30"
    >
      <FloatingSticker emoji={emoji} posisi={stickerPos} />

      {/* Subtle gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5 pointer-events-none`} />

      <div className="relative flex items-start gap-4">
        {/* Icon container */}
        {icon && (
          <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${gradient} bg-opacity-20 shadow-inner`}>
            <span className="text-white">{icon}</span>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-1 truncate">{label}</p>
          <motion.p
            key={value}
            initial={{ opacity: 0.5, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`text-xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent truncate`}
          >
            {formatRupiah(value)}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
