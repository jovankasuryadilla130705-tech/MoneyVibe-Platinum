import { motion } from 'framer-motion';

const STATUS_CONFIG = {
  safe: {
    label: 'Safe Mode',
    emoji: '☕',
    colorClass: 'text-green-400',
    glowClass: 'shadow-green-400/30',
    borderClass: 'border-green-400/30',
    bgClass: 'from-green-400/10 to-emerald-500/5',
  },
  warning: {
    label: 'Warning Mode',
    emoji: '⚠️',
    colorClass: 'text-yellow-400',
    glowClass: 'shadow-yellow-400/30',
    borderClass: 'border-yellow-400/30',
    bgClass: 'from-yellow-400/10 to-amber-500/5',
  },
  danger: {
    label: 'Instant Noodle Mode',
    emoji: '🍜',
    colorClass: 'text-red-400',
    glowClass: 'shadow-red-400/30',
    borderClass: 'border-red-400/30',
    bgClass: 'from-red-400/10 to-rose-500/5',
  },
};

function getStatus(saldo) {
  if (saldo > 1_000_000) return STATUS_CONFIG.safe;
  if (saldo >= 100_000) return STATUS_CONFIG.warning;
  return STATUS_CONFIG.danger;
}

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export default function StatusWidget({ totalSaldo = 0 }) {
  const status = getStatus(totalSaldo);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative overflow-hidden rounded-2xl border ${status.borderClass} bg-slate-900/50 backdrop-blur-md shadow-lg ${status.glowClass} p-6`}
    >
      {/* Background gradient highlight */}
      <div className={`absolute inset-0 bg-gradient-to-br ${status.bgClass} pointer-events-none`} />

      <div className="relative flex flex-col items-center gap-3 text-center">
        {/* Pulsing Emoji */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-5xl leading-none select-none"
        >
          {status.emoji}
        </motion.div>

        {/* Status Label */}
        <span className={`text-sm font-semibold uppercase tracking-widest ${status.colorClass}`}>
          {status.label}
        </span>

        {/* Saldo */}
        <div className="mt-1">
          <p className="text-xs text-slate-400 mb-1">Total Saldo Aktif</p>
          <p className={`text-3xl font-bold tracking-tight ${status.colorClass}`}>
            {formatRupiah(totalSaldo)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
