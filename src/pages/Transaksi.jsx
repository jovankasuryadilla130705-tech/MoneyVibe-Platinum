import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, AlertCircle } from 'lucide-react';
import { useTransaksi } from '../hooks/useTransaksi';

import PemasukanForm from '../components/finance/PemasukanForm';
import PengeluaranForm from '../components/finance/PengeluaranForm';
import PartyPopperAnimation from '../components/feedback/PartyPopperAnimation';

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function Transaksi() {
  const { data: transaksi, loading, error, createTransaksi, deleteById } = useTransaksi();
  const [activeTab, setActiveTab] = useState('pengeluaran');
  const [showParty, setShowParty] = useState(false);

  const handleSubmit = async (data) => {
    const res = await createTransaksi(data);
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
      className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-5xl mx-auto w-full"
    >
      <PartyPopperAnimation show={showParty} onComplete={() => setShowParty(false)} />

      <header className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">Transaksi</h2>
        <p className="text-slate-400 text-sm">Catat pemasukan dan pengeluaran Anda.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-1 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-lg h-fit">
          <div className="flex gap-2 mb-6 bg-slate-950/50 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('pengeluaran')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'pengeluaran' ? 'bg-pink-500/20 text-pink-400 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Pengeluaran
            </button>
            <button 
              onClick={() => setActiveTab('pemasukan')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'pemasukan' ? 'bg-cyan-500/20 text-cyan-400 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Pemasukan
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'pemasukan' ? (
                <PemasukanForm onSubmit={handleSubmit} loading={loading} />
              ) : (
                <PengeluaranForm onSubmit={handleSubmit} loading={loading} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* History Section */}
        <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-lg overflow-hidden flex flex-col">
          <h3 className="text-lg font-bold text-white mb-4">Riwayat Transaksi</h3>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Catatan</th>
                  <th className="py-3 px-4 text-right">Jumlah</th>
                  <th className="py-3 px-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loading && transaksi.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-8 text-slate-500 animate-pulse">Memuat...</td></tr>
                ) : transaksi.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-8 text-slate-500">Belum ada transaksi</td></tr>
                ) : (
                  transaksi.map((t) => (
                    <motion.tr 
                      key={t.id} 
                      layout
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-slate-300">{formatDate(t.tanggal)}</td>
                      <td className="py-3 px-4 text-sm text-slate-300">
                        <span className={`inline-block px-2 py-1 rounded text-xs ${
                          t.tipe === 'pemasukan' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-pink-500/10 text-pink-400'
                        }`}>
                          {t.kategori}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-400 truncate max-w-[150px]">{t.catatan || '-'}</td>
                      <td className={`py-3 px-4 text-sm font-semibold text-right ${
                        t.tipe === 'pemasukan' ? 'text-cyan-400' : 'text-pink-400'
                      }`}>
                        {t.tipe === 'pemasukan' ? '+' : '-'}{formatRupiah(t.jumlah)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button 
                          onClick={() => deleteById(t.id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
