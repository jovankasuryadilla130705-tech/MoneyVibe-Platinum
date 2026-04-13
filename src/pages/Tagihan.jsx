import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTagihan } from '../hooks/useTagihan';
import { Plus, AlertCircle } from 'lucide-react';

import TagihanChecklist from '../components/finance/TagihanChecklist';
import PartyPopperAnimation from '../components/feedback/PartyPopperAnimation';

export default function Tagihan() {
  const { data: tagihanList, loading, error, createTagihan, toggleBayar } = useTagihan();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: '', jumlah: '', jatuh_tempo: '' });
  const [showParty, setShowParty] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (form.nama && Number(form.jumlah) > 0 && form.jatuh_tempo) {
      await createTagihan({ 
        nama: form.nama, 
        jumlah: Number(form.jumlah), 
        jatuh_tempo: form.jatuh_tempo, 
        sudah_dibayar: false 
      });
      setForm({ nama: '', jumlah: '', jatuh_tempo: '' });
      setShowForm(false);
    }
  };

  const handleToggle = async (id) => {
    const item = tagihanList.find(t => t.id === id);
    const res = await toggleBayar(id);
    if (res.success && !item.sudah_dibayar) {
      // Show party only when marking as paid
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
      className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-4xl mx-auto w-full"
    >
      <PartyPopperAnimation show={showParty} onComplete={() => setShowParty(false)} />

      <header className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Tagihan</h2>
          <p className="text-slate-400 text-sm">Jangan sampai terlewat bayar tagihan bulan ini.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white rounded-xl font-semibold shadow-lg shadow-amber-500/25 transition-all focus:outline-none"
        >
          <Plus size={18} /> {showForm ? 'Batal' : 'Tambah'}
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Nama Tagihan</label>
                <input type="text" value={form.nama} onChange={e => setForm({...form, nama: e.target.value})} required
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400/50 transition-all"
                  placeholder="Contoh: Listrik" disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Jumlah (Rp)</label>
                <input type="number" value={form.jumlah} onChange={e => setForm({...form, jumlah: e.target.value})} required
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white font-semibold focus:outline-none focus:border-amber-400/50 transition-all"
                  placeholder="0" disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Jatuh Tempo</label>
                <div className="flex gap-2">
                  <input type="date" value={form.jatuh_tempo} onChange={e => setForm({...form, jatuh_tempo: e.target.value})} required
                    className="flex-1 bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400/50 transition-all [color-scheme:dark]"
                    disabled={loading}
                  />
                  <button type="submit" disabled={loading} className="px-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold transition-all shadow-lg shadow-orange-500/20 disabled:opacity-50">
                    OK
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {loading && tagihanList.length === 0 ? (
          [1,2,3].map(i => <div key={i} className="h-16 bg-slate-900/50 rounded-xl animate-pulse"></div>)
        ) : tagihanList.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            Hore! Tidak ada tagihan bulan ini.
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {tagihanList.map(tagihan => (
              <TagihanChecklist 
                key={tagihan.id} 
                tagihan={tagihan} 
                onToggle={handleToggle} 
              />
            ))}
          </AnimatePresence>
        )}
      </div>

    </motion.div>
  );
}
