import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function buildLast6Months(transaksi = []) {
  const now = new Date();
  const monthsData = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    monthsData.push({
      bulan: MONTHS_ID[d.getMonth()],
      year: d.getFullYear(),
      month: d.getMonth(),
      pemasukan: 0,
      pengeluaran: 0,
    });
  }

  transaksi.forEach((t) => {
    const tgl = new Date(t.tanggal);
    const entry = monthsData.find(
      (m) => m.month === tgl.getMonth() && m.year === tgl.getFullYear()
    );
    if (!entry) return;
    if (t.tipe === 'pemasukan') entry.pemasukan += Number(t.jumlah);
    else entry.pengeluaran += Number(t.jumlah);
  });

  return monthsData.map(({ bulan, pemasukan, pengeluaran }) => ({ bulan, pemasukan, pengeluaran }));
}

const formatRupiah = (v) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0, notation: 'compact' }).format(v);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/90 backdrop-blur-md p-3 text-sm shadow-xl">
      <p className="text-white font-semibold mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name === 'pemasukan' ? '💰 Pemasukan' : '💸 Pengeluaran'}: {formatRupiah(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function BarChartBulanan({ transaksi = [] }) {
  const data = useMemo(() => buildLast6Months(transaksi), [transaksi]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md shadow-lg shadow-black/40 p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-white font-semibold text-sm">Arus Kas Bulanan</h3>
          <p className="text-slate-400 text-xs">6 bulan terakhir</p>
        </div>
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
            <span className="text-slate-400">Pemasukan</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-400 inline-block" />
            <span className="text-slate-400">Pengeluaran</span>
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barCategoryGap="30%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="bulan"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatRupiah}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="pemasukan" name="pemasukan" fill="#22d3ee" radius={[6, 6, 0, 0]} />
          <Bar dataKey="pengeluaran" name="pengeluaran" fill="#f472b6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
