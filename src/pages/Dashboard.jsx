import { motion } from 'framer-motion';
import { Wallet, Target, ReceiptText, ArrowUpCircle, ArrowDownCircle, AlertCircle } from 'lucide-react';
import { useTransaksi } from '../hooks/useTransaksi';
import { useTabungan } from '../hooks/useTabungan';
import { useTagihan } from '../hooks/useTagihan';

import StatusWidget from '../components/widgets/StatusWidget';
import SummaryCard from '../components/widgets/SummaryCard';
import BarChartBulanan from '../components/charts/BarChartBulanan';
import PieChartKategori from '../components/charts/PieChartKategori';

export default function Dashboard() {
  const { data: transaksi, loading: loadingTrans, error: errorTrans } = useTransaksi();
  const { data: tabungan, loading: loadingTab, error: errorTab } = useTabungan();
  const { data: tagihan, loading: loadingTag, error: errorTag } = useTagihan();

  const loading = loadingTrans || loadingTab || loadingTag;
  const error = errorTrans || errorTab || errorTag;

  // Calculate summaries
  const totalPemasukan = transaksi.filter(t => t.tipe === 'pemasukan').reduce((acc, curr) => acc + Number(curr.jumlah), 0);
  const totalPengeluaran = transaksi.filter(t => t.tipe === 'pengeluaran').reduce((acc, curr) => acc + Number(curr.jumlah), 0);
  const totalSaldo = totalPemasukan - totalPengeluaran;
  
  const totalTabungan = tabungan.reduce((acc, curr) => acc + Number(curr.terkumpul), 0);
  const tagihanPending = tagihan.filter(t => !t.sudah_dibayar).reduce((acc, curr) => acc + Number(curr.jumlah), 0);

  if (loading) {
    return (
      <div className="flex-1 p-6 flex flex-col gap-6 animate-pulse">
        <div className="h-40 bg-slate-900/50 rounded-2xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-28 bg-slate-900/50 rounded-2xl"></div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-64 bg-slate-900/50 rounded-2xl"></div>
          <div className="h-64 bg-slate-900/50 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-2xl flex flex-col items-center gap-4 max-w-md text-center">
          <AlertCircle className="w-12 h-12" />
          <div>
            <h3 className="font-bold text-lg mb-1">Gagal Memuat Data</h3>
            <p className="text-sm text-red-300">Harap periksa koneksi internet Anda atau hubungi dukungan admin.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-7xl mx-auto w-full space-y-6"
    >
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">Dashboard</h2>
        <p className="text-slate-400 text-sm">Ringkasan finansial Anda bulan ini.</p>
      </header>

      {/* Top Status Widget */}
      <StatusWidget totalSaldo={totalSaldo} />

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard 
          label="Total Pemasukan" value={totalPemasukan} 
          icon={<ArrowUpCircle size={24} />} emoji="📈" stickerPos="top-right" 
          gradient="from-cyan-400 to-blue-500" index={0}
        />
        <SummaryCard 
          label="Total Pengeluaran" value={totalPengeluaran} 
          icon={<ArrowDownCircle size={24} />} emoji="💸" stickerPos="bottom-right" 
          gradient="from-pink-400 to-rose-500" index={1}
        />
        <SummaryCard 
          label="Total Tabungan" value={totalTabungan} 
          icon={<Target size={24} />} emoji="🎯" stickerPos="top-left" 
          gradient="from-purple-400 to-indigo-500" index={2}
        />
        <SummaryCard 
          label="Tagihan Pending" value={tagihanPending} 
          icon={<ReceiptText size={24} />} emoji="⚠️" stickerPos="bottom-left" 
          gradient="from-amber-400 to-orange-500" index={3}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChartBulanan transaksi={transaksi} />
        <PieChartKategori transaksi={transaksi} />
      </div>
    </motion.div>
  );
}
