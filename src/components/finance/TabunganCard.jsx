import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export default function TabunganCard({ tabungan, onTambahSetoran }) {
  const [isAdding, setIsAdding] = useState(false);
  const [jumlah, setJumlah] = useState('');

  const persentase = Math.min((Number(tabungan.terkumpul) / Number(tabungan.target)) * 100, 100);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (jumlah > 0) {
      onTambahSetoran(tabungan.id, jumlah);
      setJumlah('');
      setIsAdding(false);
    }
  };

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-lg relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-white">{tabungan.nama_tujuan}</h3>
          <p className="text-xs text-slate-400 mt-1">Target: {formatRupiah(tabungan.target)}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {persentase.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-4 w-full bg-slate-950/50 rounded-full overflow-hidden mb-4 border border-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${persentase}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 relative"
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </motion.div>
      </div>

      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-white">{formatRupiah(tabungan.terkumpul)}</span>
        
        {!isAdding ? (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors"
          >
            <Plus size={16} /> Setor
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
              type="number" 
              value={jumlah} 
              onChange={e => setJumlah(e.target.value)} 
              placeholder="Jumlah..."
              className="w-24 bg-slate-950/50 border border-white/10 rounded-lg px-2 py-1 text-white text-xs focus:outline-none focus:border-cyan-400/50"
              autoFocus
            />
            <button type="submit" className="px-3 py-1 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg text-xs font-bold shadow-lg shadow-cyan-500/25">
              OK
            </button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs">
              Batal
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );
}
