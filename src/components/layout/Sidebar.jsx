import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PiggyBank, CreditCard, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/transaksi', label: 'Transaksi', icon: <Receipt size={20} /> },
  { path: '/tabungan', label: 'Tabungan', icon: <PiggyBank size={20} /> },
  { path: '/tagihan', label: 'Tagihan', icon: <CreditCard size={20} /> },
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen bg-slate-900/50 backdrop-blur-xl border-r border-white/10 sticky top-0 border-r-cyan-400/20">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
            <span className="text-3xl">✨</span> MoneyVibe
          </h1>
          <p className="text-xs text-slate-400 mt-1 pl-1 tracking-widest uppercase">Platinum Edition</p>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-400/20 to-purple-500/20 text-cyan-400 border border-cyan-400/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`
              }
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mt-auto mb-2">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-300"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-900/80 backdrop-blur-xl border-t border-white/10 z-50 flex items-center justify-around px-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-300 ${
                isActive ? 'text-cyan-400' : 'text-slate-400'
              }`
            }
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
            {/* Active indicator dot */}
            {/* isActive flag is not directly accessible here without a child render prop or wrapping it, so we'll just let the color do the talking. */}
          </NavLink>
        ))}
        
        <button
          onClick={logout}
          className="flex flex-col items-center gap-1 p-2 rounded-lg text-slate-400 hover:text-red-400 transition-all duration-300"
        >
          <LogOut size={20} />
          <span className="text-[10px] font-medium">Logout</span>
        </button>
      </nav>
    </>
  );
}
