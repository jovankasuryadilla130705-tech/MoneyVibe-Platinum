import { useState } from 'react';
import { motion } from 'framer-motion';

export default function PengeluaranForm({ onSubmit, loading }) {
  const [jumlah, setJumlah] = useState('');
  const [kategori, setKategori] = useState('Makanan');
  const [catatan, setCatatan] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jumlah || Number(jumlah) <= 0) {
      setError('Jumlah harus lebih dari 0');
      return;
    }
    setError('');
    onSubmit({ tipe: 'pengeluaran', jumlah: Number(jumlah), kategori, catatan });
    setJumlah('');
    setCatatan('');
  };

  return (
    <motion.form 
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      onSubmit={handleSubmit} className="flex flex-col gap-4"
    >
      {error && <p className="text-red-400 text-sm">{error}</p>}
      
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Jumlah (Rp)</label>
        <input type="number" value={jumlah} onChange={(e) => setJumlah(e.target.value)}
          className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-400/50 focus:ring-1 focus:ring-pink-400/50 transition-all font-semibold"
          placeholder="0" disabled={loading}
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Kategori</label>
        <select value={kategori} onChange={(e) => setKategori(e.target.value)} disabled={loading}
          className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-400/50 transition-all appearance-none"
        >
          <option value="Makanan">Makanan</option>
          <option value="Transportasi">Transportasi</option>
          <option value="Hiburan">Hiburan</option>
          <option value="Belanja">Belanja</option>
          <option value="Tagihan">Tagihan</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Catatan</label>
        <input type="text" value={catatan} onChange={(e) => setCatatan(e.target.value)} disabled={loading}
          className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-pink-400/50 transition-all"
          placeholder="Opsional"
        />
      </div>

      <button type="submit" disabled={loading}
        className="mt-2 w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold shadow-lg shadow-pink-500/25 transition-all disabled:opacity-50"
      >
        {loading ? 'Menyimpan...' : '- Catat Pengeluaran'}
      </button>
    </motion.form>
  );
}
