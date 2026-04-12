import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#22d3ee', '#a78bfa', '#f472b6', '#34d399', '#fb923c'];

const formatRupiah = (v) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0, notation: 'compact' }).format(v);

function buildKategoriData(transaksi = []) {
  const map = {};
  transaksi.forEach((t) => {
    if (t.tipe !== 'pengeluaran') return;
    map[t.kategori] = (map[t.kategori] || 0) + Number(t.jumlah);
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 1.3;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#cbd5e1" textAnchor="middle" dominantBaseline="central" fontSize={11}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/90 backdrop-blur-md p-3 text-sm shadow-xl">
      <p className="font-semibold" style={{ color: d.payload.fill }}>{d.name}</p>
      <p className="text-white">{formatRupiah(d.value)}</p>
    </div>
  );
};

export default function PieChartKategori({ transaksi = [] }) {
  const data = useMemo(() => buildKategoriData(transaksi), [transaksi]);

  const isEmpty = data.length === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md shadow-lg shadow-black/40 p-5"
    >
      <div className="mb-4">
        <h3 className="text-white font-semibold text-sm">Pengeluaran per Kategori</h3>
        <p className="text-slate-400 text-xs">Distribusi pengeluaran bulan ini</p>
      </div>

      {isEmpty ? (
        <div className="flex items-center justify-center h-[220px] text-slate-500 text-sm">
          Belum ada data pengeluaran
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              innerRadius={40}
              dataKey="value"
              labelLine={false}
              label={renderCustomLabel}
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(val) => <span style={{ color: '#94a3b8', fontSize: 11 }}>{val}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}
