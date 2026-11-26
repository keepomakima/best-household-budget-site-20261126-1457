// DompetKeluarga — satu sumber kebenaran angka situs anggaran rumah tangga.
// Semua total dihitung dari larik di bawah ini (pemasukan, transaksi, tagihan,
// tabungan, riwayat bulanan), jadi angka di ketujuh halaman selalu sama.
// Bulan berjalan: November 2026. Mata uang: Rupiah (Rp).

export const SITE = {
  name: 'DompetKeluarga',
  tagline: 'Anggaran rumah tangga Keluarga Andi & Sari',
  monthLabel: 'November 2026',
  household: 'Keluarga Andi & Sari — 2 dewasa, 1 anak',
};

export const CATEGORIES = [
  { id: 'makanan', name: 'Makanan', budget: 4500000, color: '#0f766e' },
  { id: 'transport', name: 'Transport', budget: 1800000, color: '#2563eb' },
  { id: 'hunian', name: 'Hunian', budget: 3200000, color: '#7c3aed' },
  { id: 'tagihan', name: 'Tagihan', budget: 2400000, color: '#d97706' },
  { id: 'hiburan', name: 'Hiburan', budget: 900000, color: '#db2777' },
  { id: 'kesehatan', name: 'Kesehatan', budget: 1200000, color: '#059669' },
  { id: 'pendidikan', name: 'Pendidikan', budget: 1500000, color: '#0891b2' },
  { id: 'lainnya', name: 'Lainnya', budget: 800000, color: '#64748b' },
];

// Pemasukan November 2026 — total Rp24.185.000.
export const INCOME = [
  { id: 'inc-1', source: 'Gaji Andi', amount: 12500000, date: '2026-11-01', note: 'Gaji bulanan, PT Nusantara' },
  { id: 'inc-2', source: 'Gaji Sari', amount: 8750000, date: '2026-11-01', note: 'Gaji bulanan, guru SD' },
  { id: 'inc-3', source: 'Freelance desain', amount: 2300000, date: '2026-11-14', note: 'Proyek logo klien' },
  { id: 'inc-4', source: 'Bunga tabungan', amount: 185000, date: '2026-11-20', note: 'Bunga deposito bulanan' },
  { id: 'inc-5', source: 'Jual barang bekas', amount: 450000, date: '2026-11-22', note: 'Sepeda anak + rak buku' },
];

// Transaksi pengeluaran November 2026 — total Rp12.896.000.
// Per kategori: Makanan 4.027.000, Transport 1.099.000, Hunian 3.125.000,
// Tagihan 1.928.000, Hiburan 658.000, Kesehatan 630.000,
// Pendidikan 969.000, Lainnya 460.000.
export const TRANSACTIONS = [
  // Makanan — 12 transaksi, Rp4.027.000
  { id: 'tx-001', date: '2026-11-02', desc: 'Belanja mingguan Super Indo', category: 'makanan', amount: 612000 },
  { id: 'tx-002', date: '2026-11-04', desc: 'Pasar tradisional', category: 'makanan', amount: 285000 },
  { id: 'tx-003', date: '2026-11-06', desc: 'GoFood makan siang', category: 'makanan', amount: 78000 },
  { id: 'tx-004', date: '2026-11-09', desc: 'Belanja mingguan Super Indo', category: 'makanan', amount: 598000 },
  { id: 'tx-005', date: '2026-11-11', desc: 'Kopi & sarapan', category: 'makanan', amount: 45000 },
  { id: 'tx-006', date: '2026-11-13', desc: 'Pasar tradisional', category: 'makanan', amount: 312000 },
  { id: 'tx-007', date: '2026-11-15', desc: 'GoFood makan malam', category: 'makanan', amount: 92000 },
  { id: 'tx-008', date: '2026-11-16', desc: 'Belanja mingguan Super Indo', category: 'makanan', amount: 640000 },
  { id: 'tx-009', date: '2026-11-19', desc: 'Restoran keluarga', category: 'makanan', amount: 425000 },
  { id: 'tx-010', date: '2026-11-21', desc: 'Pasar tradisional', category: 'makanan', amount: 268000 },
  { id: 'tx-011', date: '2026-11-23', desc: 'Belanja mingguan Super Indo', category: 'makanan', amount: 585000 },
  { id: 'tx-012', date: '2026-11-25', desc: 'GoFood makan siang', category: 'makanan', amount: 87000 },
  // Transport — 8 transaksi, Rp1.099.000
  { id: 'tx-013', date: '2026-11-03', desc: 'Bensin Pertalite', category: 'transport', amount: 200000 },
  { id: 'tx-014', date: '2026-11-05', desc: 'Parkir & tol', category: 'transport', amount: 85000 },
  { id: 'tx-015', date: '2026-11-10', desc: 'Bensin Pertalite', category: 'transport', amount: 200000 },
  { id: 'tx-016', date: '2026-11-12', desc: 'Ojek online', category: 'transport', amount: 64000 },
  { id: 'tx-017', date: '2026-11-17', desc: 'Bensin Pertalite', category: 'transport', amount: 200000 },
  { id: 'tx-018', date: '2026-11-19', desc: 'Parkir & tol', category: 'transport', amount: 92000 },
  { id: 'tx-019', date: '2026-11-22', desc: 'Ojek online', category: 'transport', amount: 58000 },
  { id: 'tx-020', date: '2026-11-24', desc: 'Bensin Pertalite', category: 'transport', amount: 200000 },
  // Hunian — 3 transaksi, Rp3.125.000
  { id: 'tx-021', date: '2026-11-01', desc: 'Cicilan KPR', category: 'hunian', amount: 2800000 },
  { id: 'tx-022', date: '2026-11-07', desc: 'Iuran kebersihan & keamanan', category: 'hunian', amount: 150000 },
  { id: 'tx-023', date: '2026-11-14', desc: 'Perbaikan keran bocor', category: 'hunian', amount: 175000 },
  // Tagihan — 6 transaksi, Rp1.928.000 (tagihan yang sudah lunas)
  { id: 'tx-024', date: '2026-11-04', desc: 'BPJS Kesehatan', category: 'tagihan', amount: 350000 },
  { id: 'tx-025', date: '2026-11-07', desc: 'Pulsa & paket data', category: 'tagihan', amount: 150000 },
  { id: 'tx-026', date: '2026-11-09', desc: 'Listrik PLN', category: 'tagihan', amount: 685000 },
  { id: 'tx-027', date: '2026-11-11', desc: 'Air PDAM', category: 'tagihan', amount: 245000 },
  { id: 'tx-028', date: '2026-11-14', desc: 'Internet rumah', category: 'tagihan', amount: 349000 },
  { id: 'tx-029', date: '2026-11-17', desc: 'Langganan streaming', category: 'tagihan', amount: 149000 },
  // Hiburan — 5 transaksi, Rp658.000
  { id: 'tx-030', date: '2026-11-02', desc: 'Langganan musik', category: 'hiburan', amount: 59000 },
  { id: 'tx-031', date: '2026-11-08', desc: 'Tiket bioskop', category: 'hiburan', amount: 120000 },
  { id: 'tx-032', date: '2026-11-09', desc: 'Langganan game', category: 'hiburan', amount: 89000 },
  { id: 'tx-033', date: '2026-11-16', desc: 'Buku & majalah', category: 'hiburan', amount: 150000 },
  { id: 'tx-034', date: '2026-11-21', desc: 'Tiket bioskop keluarga', category: 'hiburan', amount: 240000 },
  // Kesehatan — 3 transaksi, Rp630.000
  { id: 'tx-035', date: '2026-11-06', desc: 'Apotek — vitamin', category: 'kesehatan', amount: 185000 },
  { id: 'tx-036', date: '2026-11-13', desc: 'Dokter gigi anak', category: 'kesehatan', amount: 350000 },
  { id: 'tx-037', date: '2026-11-20', desc: 'Apotek — obat flu', category: 'kesehatan', amount: 95000 },
  // Pendidikan — 3 transaksi, Rp969.000
  { id: 'tx-038', date: '2026-11-04', desc: 'Les piano anak', category: 'pendidikan', amount: 450000 },
  { id: 'tx-039', date: '2026-11-11', desc: 'Buku sekolah', category: 'pendidikan', amount: 220000 },
  { id: 'tx-040', date: '2026-11-18', desc: 'Kursus online Sari', category: 'pendidikan', amount: 299000 },
  // Lainnya — 3 transaksi, Rp460.000
  { id: 'tx-041', date: '2026-11-10', desc: 'Hadiah ulang tahun', category: 'lainnya', amount: 250000 },
  { id: 'tx-042', date: '2026-11-15', desc: 'Laundry', category: 'lainnya', amount: 120000 },
  { id: 'tx-043', date: '2026-11-22', desc: 'Potong rambut', category: 'lainnya', amount: 90000 },
];

// Tagihan & jadwal. Tagihan lunas terikat ke transaksi (txnId) di atas;
// menandai lunas menambah transaksi Tagihan, membatalkan menghapusnya.
export const BILLS = [
  { id: 'bill-1', name: 'BPJS Kesehatan', amount: 350000, due: '2026-11-05', status: 'lunas', paidDate: '2026-11-04', txnId: 'tx-024' },
  { id: 'bill-2', name: 'Pulsa & paket data', amount: 150000, due: '2026-11-08', status: 'lunas', paidDate: '2026-11-07', txnId: 'tx-025' },
  { id: 'bill-3', name: 'Listrik PLN', amount: 685000, due: '2026-11-10', status: 'lunas', paidDate: '2026-11-09', txnId: 'tx-026' },
  { id: 'bill-4', name: 'Air PDAM', amount: 245000, due: '2026-11-12', status: 'lunas', paidDate: '2026-11-11', txnId: 'tx-027' },
  { id: 'bill-5', name: 'Internet rumah', amount: 349000, due: '2026-11-15', status: 'lunas', paidDate: '2026-11-14', txnId: 'tx-028' },
  { id: 'bill-6', name: 'Langganan streaming', amount: 149000, due: '2026-11-18', status: 'lunas', paidDate: '2026-11-17', txnId: 'tx-029' },
  { id: 'bill-7', name: 'Cicilan motor', amount: 1275000, due: '2026-11-25', status: 'belum', paidDate: null, txnId: null },
  { id: 'bill-8', name: 'Iuran RT', amount: 50000, due: '2026-11-30', status: 'belum', paidDate: null, txnId: null },
  { id: 'bill-9', name: 'Listrik PLN (Desember)', amount: 685000, due: '2026-12-10', status: 'belum', paidDate: null, txnId: null },
  { id: 'bill-10', name: 'Internet rumah (Desember)', amount: 349000, due: '2026-12-15', status: 'belum', paidDate: null, txnId: null },
];

// Target tabungan — total terkumpul Rp88.350.000.
export const GOALS = [
  { id: 'goal-1', name: 'Dana Darurat', target: 50000000, saved: 32750000, note: 'Target 6 bulan pengeluaran' },
  { id: 'goal-2', name: 'Liburan Keluarga', target: 12000000, saved: 7400000, note: 'Liburan ke Yogyakarta, Desember' },
  { id: 'goal-3', name: 'DP Rumah', target: 150000000, saved: 48200000, note: 'Rumah kedua untuk orang tua' },
];

// Setoran tabungan November 2026 — total Rp6.000.000.
export const DEPOSITS = [
  { id: 'dep-1', goalId: 'goal-1', amount: 2000000, date: '2026-11-05' },
  { id: 'dep-2', goalId: 'goal-2', amount: 1000000, date: '2026-11-12' },
  { id: 'dep-3', goalId: 'goal-3', amount: 3000000, date: '2026-11-20' },
];

// Riwayat bulanan Juni–Oktober 2026 (per kategori, jumlahnya = total bulan itu).
// November dihitung langsung dari INCOME dan TRANSACTIONS di atas.
export const HISTORY = [
  { month: 'Juni 2026', income: 23900000, expense: 12450000, byCategory: { makanan: 3850000, transport: 1050000, hunian: 3125000, tagihan: 1925000, hiburan: 620000, kesehatan: 580000, pendidikan: 940000, lainnya: 360000 } },
  { month: 'Juli 2026', income: 24050000, expense: 13120000, byCategory: { makanan: 4100000, transport: 1180000, hunian: 3125000, tagihan: 1935000, hiburan: 710000, kesehatan: 720000, pendidikan: 980000, lainnya: 370000 } },
  { month: 'Agustus 2026', income: 24185000, expense: 11980000, byCategory: { makanan: 3720000, transport: 1020000, hunian: 3125000, tagihan: 1905000, hiburan: 540000, kesehatan: 410000, pendidikan: 900000, lainnya: 360000 } },
  { month: 'September 2026', income: 24400000, expense: 12760000, byCategory: { makanan: 3980000, transport: 1140000, hunian: 3125000, tagihan: 1915000, hiburan: 680000, kesehatan: 640000, pendidikan: 920000, lainnya: 360000 } },
  { month: 'Oktober 2026', income: 24185000, expense: 12540000, byCategory: { makanan: 3900000, transport: 1080000, hunian: 3125000, tagihan: 1920000, hiburan: 590000, kesehatan: 560000, pendidikan: 1000000, lainnya: 365000 } },
];
