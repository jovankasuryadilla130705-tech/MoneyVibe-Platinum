import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTabungan } from '../hooks/useTabungan';
import { Plus, AlertCircle } from 'lucide-react';

import TabunganCard from '../components/finance/TabunganCard';
import PartyPopperAnimation from '../components/feedback/PartyPopperAnimation';

export default function Tabungan() {
  const { data: tabunganList, loading, error, createTabungan, tambahSetoran } = useTabungan();
  const [showForm, setShowForm] = useState(false);
  const [namaTujuan, setNamaTujuan] = useState('');
  const [target, setTarget] = useState('');
  const [showParty, setShowParty] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (namaTujuan && Number(target) > 0) {
      await createTabungan({ nama_tujuan: namaTujuan, target: Number(target), terkumpul: 0 });
      setNamaTujuan('');
      setTarget('');
      setShowForm(false);
    }
  };

  const handleTambahSetoran = async (id, jumlah) => {
    const res = await tambahSetoran(id, jumlah);
    if (res.success) {
      setShowParty(true);
    }
  };

  if (error) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-2xl flex flex-col items-center gap-4 max-w-md text-center">
          <AlertCircle className="w-12 h-12" />
          <div>
            <h3 className="font-bold text-lg mb-1">Gagal Memuat Data</h3>
            <p className="text-sm text-red-300">Terjadi kesalahan pada server atau koneksi terputus.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-6xl mx-auto w-full"
    >
      <PartyPopperAnimation show={showParty} onComplete={() => setShowParty(false)} />

      <header className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Tabungan</h2>
          <p className="text-slate-400 text-sm">Kelola tujuan finansial masa depan Anda.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/25 transition-all focus:outline-none"
        >
          <Plus size={18} /> {showForm ? 'Batal' : 'Buat Target Baru'}
        </button>
      </header>

      <AnimatePresence>
        {showForm && (
          <motion.form 
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-lg overflow-hidden"
            onSubmit={handleCreate}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Nama Tujuan</label>
                <input type="text" value={namaTujuan} onChange={(e) => setNamaTujuan(e.target.value)} required
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-all"
                  placeholder="Contoh: Dana Darurat" disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Target (Rp)</label>
                <div className="flex gap-4">
                  <input type="number" value={target} onChange={(e) => setTarget(e.target.value)} required
                    className="flex-1 bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white font-semibold focus:outline-none focus:border-cyan-400/50 transition-all"
                    placeholder="0" disabled={loading}
                  />
                  <button type="submit" disabled={loading} className="px-6 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-bold transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50">
                    Simpan
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {loading && tabunganList.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1,2,3].map(i => <div key={i} className="h-32 bg-slate-900/50 rounded-2xl"></div>)}
        </div>
      ) : tabunganList.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          Belum ada target tabungan. Yuk buat sekarang!
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {tabunganList.map(tab => (
              <motion.div key={tab.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <TabunganCard 
                  tabungan={tab} 
                  onTambahSetoran={handleTambahSetoran} 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
