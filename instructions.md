🧠 KONTEKS & PERAN
Kamu adalah senior full-stack developer yang ahli dalam React.js, Tailwind CSS, Supabase, dan UI/UX modern. Tugasmu adalah membangun aplikasi keuangan personal bernama "MoneyVibe Platinum" dari nol secara lengkap, modular, dan production-ready.

Ikuti setiap instruksi secara berurutan. Jangan skip bagian apapun.

🛠️ TECH STACK (WAJIB DIGUNAKAN)
- Framework     : React.js (via Vite)
- Styling       : Tailwind CSS v3
- Backend/DB    : Supabase (PostgreSQL + Realtime)
- Animasi       : Framer Motion
- Charts        : Recharts
- Icons         : Lucide-React
- State Mgmt    : React Hooks (useState, useEffect, useCallback, useMemo)
- Routing       : React Router DOM v6

📁 STRUKTUR FOLDER (WAJIB DIBUAT PERSIS INI)
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── widgets/
│   │   ├── StatusWidget.jsx
│   │   ├── SummaryCard.jsx
│   │   └── FloatingSticker.jsx
│   ├── finance/
│   │   ├── PemasukanForm.jsx
│   │   ├── PengeluaranForm.jsx
│   │   ├── TabunganCard.jsx
│   │   └── TagihanChecklist.jsx
│   ├── charts/
│   │   ├── BarChartBulanan.jsx
│   │   └── PieChartKategori.jsx
│   └── feedback/
│       └── PartyPopperAnimation.jsx
├── lib/
│   └── supabaseClient.js
├── hooks/
│   ├── useTransaksi.js
│   ├── useTabungan.js
│   └── useTagihan.js
├── pages/
│   ├── Dashboard.jsx
│   ├── Transaksi.jsx
│   ├── Tabungan.jsx
│   └── Tagihan.jsx
├── App.jsx
└── main.jsx

🗄️ SKEMA DATABASE SUPABASE (BUAT SEMUA TABLE INI)
sql-- Table 1: transaksi
create table transaksi (
  id uuid primary key default gen_random_uuid(),
  tipe text check (tipe in ('pemasukan', 'pengeluaran')) not null,
  jumlah numeric not null,
  kategori text not null,
  catatan text,
  tanggal date not null default current_date,
  created_at timestamptz default now()
);

-- Table 2: tabungan
create table tabungan (
  id uuid primary key default gen_random_uuid(),
  nama_tujuan text not null,
  target numeric not null,
  terkumpul numeric default 0,
  created_at timestamptz default now()
);

-- Table 3: tagihan
create table tagihan (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  jumlah numeric not null,
  jatuh_tempo date not null,
  sudah_dibayar boolean default false,
  created_at timestamptz default now()
);

🎨 DESIGN SYSTEM (TERAPKAN GLOBAL)
Tema          : Glassmorphism Dark Mode
Background    : bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950
Kartu/Card    : bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl
Teks Utama    : text-white
Teks Sekunder : text-slate-400
Aksen Neon    : dari cyan-400 → purple-500 → pink-500 (gunakan sebagai gradient)
Border Hover  : hover:border-cyan-400/30 transition-all duration-300
Shadow Kartu  : shadow-lg shadow-black/40

⚙️ KOMPONEN — INSTRUKSI DETAIL
1. supabaseClient.js
Buat koneksi Supabase menggunakan createClient dari '@supabase/supabase-js'.
Gunakan variabel environment: VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.
Export sebagai named export: { supabase }.
2. StatusWidget.jsx
Props: { totalSaldo: number }
Logika status:
  - saldo > 1.000.000  → label: "Safe Mode"       | emoji: ☕ | warna: green-400
  - saldo 100k–1jt     → label: "Warning Mode"     | emoji: ⚠️ | warna: yellow-400
  - saldo < 100.000    → label: "Instant Noodle Mode" | emoji: 🍜 | warna: red-400

Tampilkan: emoji besar (text-5xl) + label status + nominal saldo (format Rupiah: Rp X.XXX.XXX).
Tambahkan animasi pulse pada emoji menggunakan Framer Motion (scale: 1 → 1.1 → 1, repeat: infinity).
3. FloatingSticker.jsx
Props: { emoji: string, posisi: "top-left" | "top-right" | "bottom-left" | "bottom-right" }
Gunakan Framer Motion animate: { y: [0, -10, 0] } dengan duration 3s, repeat infinity, ease: "easeInOut".
Posisikan absolute sesuai props posisi.
Opacity: 30% agar tidak mengganggu konten utama.
4. PartyPopperAnimation.jsx
Trigger: tampil otomatis saat prop `show={true}`, lalu hilang setelah 2 detik.
Gunakan Framer Motion: initial { scale: 0, opacity: 0 } → animate { scale: [0, 1.3, 1], opacity: 1 }.
Tampilkan emoji 🎉 ukuran text-6xl di tengah layar (fixed, z-50).
Setelah animasi selesai, panggil callback onComplete() untuk mereset state.
5. BarChartBulanan.jsx
Gunakan komponen BarChart dari Recharts.
Data: total pemasukan vs pengeluaran per bulan (6 bulan terakhir).
Warna bar pemasukan: #22d3ee (cyan).
Warna bar pengeluaran: #f472b6 (pink).
Tambahkan Tooltip dan Legend. Background chart transparan.
6. PieChartKategori.jsx
Gunakan PieChart dari Recharts.
Data: total pengeluaran per kategori.
Gunakan palet warna: ['#22d3ee', '#a78bfa', '#f472b6', '#34d399', '#fb923c'].
Tampilkan label persentase di luar slice.
7. Custom Hooks
useTransaksi.js  → CRUD ke table 'transaksi' (create, readAll, deleteById)
useTabungan.js   → CRUD ke table 'tabungan' + fungsi tambahSetoran(id, jumlah)
useTagihan.js    → CRUD ke table 'tagihan' + fungsi toggleBayar(id)
Semua hook harus return: { data, loading, error, ...fungsiCRUD }

📄 HALAMAN — INSTRUKSI DETAIL
Dashboard.jsx
Layout: grid 2 kolom di desktop, 1 kolom di mobile.
Berisi: StatusWidget, 4x SummaryCard (Total Pemasukan, Total Pengeluaran, Total Tabungan, Tagihan Pending), BarChartBulanan, PieChartKategori.
Setiap SummaryCard punya FloatingSticker di pojoknya.
Transaksi.jsx
Berisi form input (PemasukanForm & PengeluaranForm dalam 2 tab).
Di bawahnya: tabel riwayat transaksi dengan kolom tanggal, kategori, catatan, jumlah, aksi (hapus).
Saat submit berhasil: tampilkan PartyPopperAnimation.
Tabungan.jsx
Tampilkan list TabunganCard.
Setiap kartu punya: nama tujuan, progress bar (terkumpul/target dalam %), tombol "Tambah Setoran".
Progress bar warna gradient cyan ke purple.
Tagihan.jsx
Tampilkan TagihanChecklist.
Setiap item: nama tagihan, jumlah, jatuh tempo, checkbox (sudah_dibayar).
Item yang sudah dibayar: tampilkan dengan opacity 50% dan strikethrough.
Urutkan: belum dibayar dulu, baru yang sudah dibayar.

✨ ATURAN GLOBAL (WAJIB DIPATUHI)
1. Semua transisi halaman menggunakan Framer Motion: initial {opacity:0, y:20} → animate {opacity:1, y:0}.
2. Semua angka uang diformat dengan: Intl.NumberFormat('id-ID', {style:'currency', currency:'IDR'}).
3. Semua form harus ada validasi dasar (field tidak boleh kosong, angka tidak boleh negatif).
4. Loading state: tampilkan skeleton loader (animate-pulse) saat data sedang di-fetch.
5. Error state: tampilkan pesan error yang user-friendly dalam bahasa Indonesia.
6. Responsive: mobile-first. Gunakan grid dan flex Tailwind untuk semua layout.
7. Tidak ada hardcoded color di luar design system yang sudah ditentukan.

▶️ URUTAN PENGERJAAN
Step 1: Setup Vite + install semua dependencies
Step 2: Buat supabaseClient.js + skema database di Supabase dashboard
Step 3: Buat semua custom hooks
Step 4: Buat komponen dasar (StatusWidget, FloatingSticker, PartyPopper)
Step 5: Buat komponen charts
Step 6: Buat semua halaman (Dashboard → Transaksi → Tabungan → Tagihan)
Step 7: Setup routing di App.jsx
Step 8: Final check: responsivitas, animasi, dan koneksi Supabase

Tujuan: Menambahkan fitur Login menggunakan Supabase Auth dan memastikan data bersifat privat per user.

Step 9: Database Migration & RLS
-Tambahkan kolom user_id pada tabel transaksi, tabungan, dan tagihan. Kolom ini harus bertipe uuid dan merujuk ke auth.users(id).
-Aktifkan RLS pada semua tabel.
-Buat Policy: Enable access to all operations based on user_id. Aturannya: auth.uid() = user_id.

Step 10: UI & Logic Update (React)
-Login Page: Buat halaman Login.jsx yang estetik (Glassmorphism) dengan input Email dan Password.
-Auth Hook: Buat useAuth.js untuk memantau status login user (Session).
-Protected Routes: Pastikan user yang belum login otomatis diarahkan ke halaman Login.
-CRUD Update: Update semua fungsi insert agar otomatis memasukkan user_id dari user yang sedang login.
-Logout Button: Tambahkan tombol logout di Dashboard.
Desain UI Login:
-Gunakan gradasi gelap yang sama dengan Dashboard.
-Tambahkan pesan sambutan: "Welcome to MoneyVibe Platinum. Please login to manage your wealth."
-Berikan efek loading yang halus saat proses autentikasi.