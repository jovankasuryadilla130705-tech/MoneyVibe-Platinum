import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Transaksi from './pages/Transaksi';
import Tabungan from './pages/Tabungan';
import Tagihan from './pages/Tagihan';

function App() {
  return (
    <div className="flex bg-slate-950 text-white min-h-screen selection:bg-cyan-500/30">
      <Sidebar />
      <main className="flex-1 overflow-y-auto h-screen relative">
        {/* Ambient background glow */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-900/20 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 w-full min-h-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transaksi" element={<Transaksi />} />
            <Route path="/tabungan" element={<Tabungan />} />
            <Route path="/tagihan" element={<Tagihan />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
