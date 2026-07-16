import { Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const API_BASE = 'http://127.0.0.1:8000/api';

function Sidebar() {
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Dashboard', shortLabel: 'Rumah', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4" />
      </svg>
    )},
    { to: '/tagihan', label: 'Tagihan Bulanan', shortLabel: 'Tagihan', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    )},
    { to: '/expenses', label: 'Buku Pengeluaran', shortLabel: 'Keluar', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
      </svg>
    )},
    { to: '/reports', label: 'Laporan Keuangan', shortLabel: 'Laporan', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6m4 0v-4a2 2 0 00-2-2h-2a2 2 0 00-2 2v4a2 2 0 002 2h2a2 2 0 002-2z" />
      </svg>
    )},
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };
  
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col shrink-0">
        <div className="p-8">
          <div className="text-xl font-bold text-indigo-600 tracking-tight">RT_MANAGEMENT</div>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map(item => (
            <Link 
              key={item.to}
              to={item.to} 
              className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition ${isActive(item.to) ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 md:hidden">
        <div className="flex justify-around items-center h-16 px-1">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-lg mx-0.5 transition ${isActive(item.to) ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {item.icon}
              <span className="text-[10px] font-semibold mt-0.5 leading-tight">{item.shortLabel}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}

function Dashboard() {
  const [houses, setHouses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const [newHouse, setNewHouse] = useState({ house_number: '', status: 'tidak dihuni' });
  const [editHouse, setEditHouse] = useState({ id: '', house_number: '', status: '' });

  useEffect(() => {
    fetchHouses();
  }, []);

  const fetchHouses = () => {
    axios.get(`${API_BASE}/houses`)
      .then(response => setHouses(response.data))
      .catch(error => console.error(error));
  };

  const handleCreateHouse = (e) => {
    e.preventDefault();
    axios.post(`${API_BASE}/houses`, newHouse)
      .then(() => {
        setIsModalOpen(false);
        setNewHouse({ house_number: '', status: 'tidak dihuni' });
        fetchHouses();
      })
      .catch(error => alert("Gagal menyimpan rumah: " + (error.response?.data?.message || error.message)));
  };

  const handleUpdateHouse = (e) => {
    e.preventDefault();
    axios.put(`${API_BASE}/houses/${editHouse.id}`, editHouse)
      .then(() => {
        setIsEditModalOpen(false);
        fetchHouses();
      })
      .catch(error => alert("Gagal mengupdate rumah: " + (error.response?.data?.message || error.message)));
  };

  const handleDeleteHouse = (id) => {
    if (window.confirm("Yakin ingin menghapus rumah ini beserta datanya?")) {
      axios.delete(`${API_BASE}/houses/${id}`)
        .then(() => fetchHouses())
        .catch(error => alert("Gagal menghapus rumah."));
    }
  };

  const openEditModal = (house) => {
    setEditHouse({ id: house.id, house_number: house.house_number, status: house.status });
    setIsEditModalOpen(true);
  };

  const filteredHouses = houses.filter(house => 
    house.house_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    house.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 pb-16 md:pb-0">
      <Sidebar />

      <div className="flex-1 overflow-x-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Dashboard</h2>
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
          >
            + Tambah Rumah
          </button>
        </header>

        <main className="p-4 md:p-8">
          <div className="mb-6">
            <input 
              type="text" 
              placeholder="Cari nomor rumah atau status..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:max-w-md border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 shadow-sm transition"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHouses.length > 0 ? (
              filteredHouses.map((house) => (
                <div key={house.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md uppercase">
                      {house.house_number}
                    </div>
                    <span className={`h-2 w-2 rounded-full ${house.status === 'dihuni' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-1">{house.house_number}</h3>
                  <p className="text-sm text-slate-500 mb-6 capitalize">{house.status}</p>
                  
                  <div className="flex gap-2">
                    <Link 
                      to={`/house/${house.id}`} 
                      className="flex-1 py-2 border border-slate-200 rounded-lg text-xs font-semibold hover:bg-slate-50 transition text-center"
                    >
                      Detail
                    </Link>
                    <button 
                      onClick={() => openEditModal(house)}
                      className="flex-1 py-2 border border-indigo-200 text-indigo-600 rounded-lg text-xs font-semibold hover:bg-indigo-50 transition"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteHouse(house.id)}
                      className="flex-1 py-2 border border-red-200 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-50 transition"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-2xl border border-slate-200 border-dashed">
                Rumah tidak ditemukan.
              </div>
            )}
          </div>
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Tambah Rumah Baru</h2>
            <form onSubmit={handleCreateHouse}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Rumah</label>
                <input 
                  type="text" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" 
                  value={newHouse.house_number} onChange={e => setNewHouse({...newHouse, house_number: e.target.value})} 
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-1">Status Rumah</label>
                <select 
                  className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                  value={newHouse.status} onChange={e => setNewHouse({...newHouse, status: e.target.value})}
                >
                  <option value="tidak dihuni">Tidak Dihuni</option>
                  <option value="dihuni">Dihuni</option>
                </select>
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition">Batal</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Edit Rumah</h2>
            <form onSubmit={handleUpdateHouse}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Rumah</label>
                <input 
                  type="text" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" 
                  value={editHouse.house_number} onChange={e => setEditHouse({...editHouse, house_number: e.target.value})} 
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-1">Status Rumah</label>
                <select 
                  className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                  value={editHouse.status} onChange={e => setEditHouse({...editHouse, status: e.target.value})}
                >
                  <option value="tidak dihuni">Tidak Dihuni</option>
                  <option value="dihuni">Dihuni</option>
                </select>
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition">Batal</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Update</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newExpense, setNewExpense] = useState({ 
    description: '', 
    amount: '', 
    expense_date: new Date().toISOString().split('T')[0] 
  });

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = () => {
    axios.get(`${API_BASE}/expenses`)
      .then(res => setExpenses(res.data))
      .catch(err => console.error(err));
  };

  const handleSaveExpense = (e) => {
    e.preventDefault();
    axios.post(`${API_BASE}/expenses`, newExpense)
      .then(() => {
        setIsModalOpen(false);
        setNewExpense({ description: '', amount: '', expense_date: new Date().toISOString().split('T')[0] });
        fetchExpenses();
        alert('Pengeluaran berhasil dicatat!');
      })
      .catch(err => alert('Gagal mencatat pengeluaran.'));
  };

  const handleDeleteExpense = (id) => {
    if (window.confirm("Yakin ingin menghapus catatan pengeluaran ini?")) {
      axios.delete(`${API_BASE}/expenses/${id}`)
        .then(() => fetchExpenses())
        .catch(error => alert("Gagal menghapus pengeluaran."));
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 pb-16 md:pb-0">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Buku Pengeluaran</h2>
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
          >
            + Catat Pengeluaran
          </button>
        </header>

        <main className="p-4 md:p-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-6">Daftar Pengeluaran RT</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    <th className="pb-3 px-2">Tanggal</th>
                    <th className="pb-3 px-2">Keterangan</th>
                    <th className="pb-3 px-2">Nominal</th>
                    <th className="pb-3 px-2 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {expenses.length > 0 ? (
                    expenses.map((expense) => (
                      <tr key={expense.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                        <td className="py-3 px-2 text-slate-600">{expense.expense_date}</td>
                        <td className="py-3 px-2 text-slate-800 font-medium">{expense.description}</td>
                        <td className="py-3 px-2 text-red-600 font-medium">Rp {Number(expense.amount).toLocaleString('id-ID')}</td>
                        <td className="py-3 px-2 text-right">
                          <button 
                            onClick={() => handleDeleteExpense(expense.id)}
                            className="text-xs text-red-500 hover:text-red-700 font-semibold px-3 py-1 border border-red-200 rounded-lg hover:bg-red-50 transition"
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="py-8 text-center text-slate-400 italic">Belum ada data pengeluaran.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Catat Pengeluaran</h2>
            <form onSubmit={handleSaveExpense}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Keterangan / Tujuan</label>
                <input 
                  type="text" required placeholder="Cth: Perbaikan Selokan" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" 
                  value={newExpense.description} onChange={e => setNewExpense({...newExpense, description: e.target.value})} 
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Nominal (Rp)</label>
                <input 
                  type="number" required min="0" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" 
                  value={newExpense.amount} onChange={e => setNewExpense({...newExpense, amount: e.target.value})} 
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal</label>
                <input 
                  type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" 
                  value={newExpense.expense_date} onChange={e => setNewExpense({...newExpense, expense_date: e.target.value})} 
                />
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition">Batal</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Reports() {
  const [reportData, setReportData] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [detailModal, setDetailModal] = useState(null); // { month, month_name, year, ... }
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    axios.get(`${API_BASE}/dashboard?year=${selectedYear}`)
      .then(res => setReportData(res.data.reports))
      .catch(err => console.error(err));
  }, [selectedYear]);

  const openMonthDetail = (monthNumber, monthName) => {
    setDetailLoading(true);
    axios.get(`${API_BASE}/dashboard/month-detail?year=${selectedYear}&month=${monthNumber}`)
      .then(res => {
        setDetailModal(res.data);
        setDetailLoading(false);
      })
      .catch(err => {
        console.error(err);
        setDetailLoading(false);
      });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 pb-16 md:pb-0">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Laporan Keuangan</h2>
          <select 
            className="border border-slate-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-indigo-600 text-sm font-medium bg-slate-50"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="2025">Tahun 2025</option>
            <option value="2026">Tahun 2026</option>
            <option value="2027">Tahun 2027</option>
          </select>
        </header>

        <main className="p-4 md:p-8">
          {/* Chart Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-6">
            <h2 className="text-lg font-bold text-slate-800 mb-6">Grafik Arus Kas Tahun {selectedYear}</h2>
            <div className="h-80 w-full text-sm">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reportData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month_name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(value) => `Rp ${(value/1000)}k`} />
                  <Tooltip 
                    formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px' }} />
                  <Bar dataKey="income" name="Pemasukan" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expense" name="Pengeluaran" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="balance" name="Saldo Sisa" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Table Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-6">Detail Saldo Per Bulan</h2>
            <p className="text-xs text-slate-400 mb-4">Klik baris bulan untuk melihat detail pemasukan & pengeluaran.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    <th className="pb-3 px-2">Bulan</th>
                    <th className="pb-3 px-2 text-right">Pemasukan</th>
                    <th className="pb-3 px-2 text-right">Pengeluaran</th>
                    <th className="pb-3 px-2 text-right">Saldo Sisa</th>
                    <th className="pb-3 px-2 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {reportData.map((row, index) => (
                    <tr key={index} className="border-b border-slate-50 hover:bg-slate-50 transition cursor-pointer" onClick={() => openMonthDetail(row.month_number, row.month_name)}>
                      <td className="py-3 px-2 text-slate-800 font-semibold">{row.month_name}</td>
                      <td className="py-3 px-2 text-right text-emerald-600 font-medium">Rp {row.income.toLocaleString('id-ID')}</td>
                      <td className="py-3 px-2 text-right text-red-500 font-medium">Rp {row.expense.toLocaleString('id-ID')}</td>
                      <td className={`py-3 px-2 text-right font-bold ${row.balance >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
                        Rp {row.balance.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-2 text-center">
                        <button className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold px-3 py-1 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition">
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Monthly Detail Modal */}
      {detailModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Detail Keuangan</h2>
                  <p className="text-sm text-slate-500 mt-1">{detailModal.month_name} {detailModal.year}</p>
                </div>
                <button onClick={() => setDetailModal(null)} className="text-slate-400 hover:text-slate-600 text-xl font-bold">×</button>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-emerald-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-emerald-600 font-medium uppercase tracking-wider">Pemasukan</p>
                  <p className="text-lg font-bold text-emerald-700 mt-1">Rp {detailModal.total_income?.toLocaleString('id-ID')}</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-red-600 font-medium uppercase tracking-wider">Pengeluaran</p>
                  <p className="text-lg font-bold text-red-700 mt-1">Rp {detailModal.total_expense?.toLocaleString('id-ID')}</p>
                </div>
                <div className={`p-4 rounded-xl text-center ${detailModal.balance >= 0 ? 'bg-indigo-50' : 'bg-rose-50'}`}>
                  <p className={`text-xs font-medium uppercase tracking-wider ${detailModal.balance >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>Saldo</p>
                  <p className={`text-lg font-bold mt-1 ${detailModal.balance >= 0 ? 'text-indigo-700' : 'text-rose-700'}`}>Rp {detailModal.balance?.toLocaleString('id-ID')}</p>
                </div>
              </div>

              {/* Detail Pemasukan */}
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-3">Detail Pemasukan</h3>
              <div className="mb-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-slate-400 uppercase border-b border-slate-100">
                      <th className="pb-2 px-2">Keterangan</th>
                      <th className="pb-2 px-2 text-right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailModal.incomes && detailModal.incomes.length > 0 ? (
                      detailModal.incomes.map((item, i) => (
                        <tr key={i} className="border-b border-slate-50">
                          <td className="py-2.5 px-2 text-slate-700">{item.description}</td>
                          <td className="py-2.5 px-2 text-right text-emerald-600 font-medium">Rp {Number(item.amount).toLocaleString('id-ID')}</td>
                        </tr>
                      ))
                    ) : (
                      <tr><td colSpan="2" className="py-4 text-center text-slate-400 italic">Tidak ada pemasukan.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Detail Pengeluaran */}
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-3">Detail Pengeluaran</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-slate-400 uppercase border-b border-slate-100">
                      <th className="pb-2 px-2">Keterangan</th>
                      <th className="pb-2 px-2">Tanggal</th>
                      <th className="pb-2 px-2 text-right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailModal.expenses && detailModal.expenses.length > 0 ? (
                      detailModal.expenses.map((item, i) => (
                        <tr key={i} className="border-b border-slate-50">
                          <td className="py-2.5 px-2 text-slate-700">{item.description}</td>
                          <td className="py-2.5 px-2 text-slate-500">{item.date}</td>
                          <td className="py-2.5 px-2 text-right text-red-600 font-medium">Rp {Number(item.amount).toLocaleString('id-ID')}</td>
                        </tr>
                      ))
                    ) : (
                      <tr><td colSpan="3" className="py-4 text-center text-slate-400 italic">Tidak ada pengeluaran.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function HouseDetail() {
  const { id } = useParams();
  const [houseData, setHouseData] = useState(null);
  
  const [isResidentModal, setIsResidentModal] = useState(false);
  const [resident, setResident] = useState({ 
    full_name: '', 
    status: 'tetap', 
    phone_number: '', 
    is_married: 0,
    ktp_photo_file: null
  });

  const [isPaymentModal, setIsPaymentModal] = useState(false);
  const [payment, setPayment] = useState({ 
    fee_type: 'satpam', 
    amount: 100000,
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    pay_until_month: '',
    status: 'lunas'
  });

  useEffect(() => {
    fetchHouseDetail();
  }, [id]);

  const fetchHouseDetail = () => {
    axios.get(`${API_BASE}/houses/${id}`)
      .then(res => setHouseData(res.data))
      .catch(err => console.error(err));
  };

  const openResidentModal = () => {
    if (houseData?.resident) {
      setResident({
        id: houseData.resident.id,
        full_name: houseData.resident.full_name,
        status: houseData.resident.status,
        phone_number: houseData.resident.phone_number,
        is_married: houseData.resident.is_married,
        ktp_photo_file: null
      });
    } else {
      setResident({ full_name: '', status: 'tetap', phone_number: '', is_married: 0, ktp_photo_file: null });
    }
    setIsResidentModal(true);
  };

  const handleSaveResident = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('full_name', resident.full_name);
    formData.append('status', resident.status);
    formData.append('phone_number', resident.phone_number);
    formData.append('is_married', resident.is_married);
    if (resident.ktp_photo_file) {
      formData.append('ktp_photo', resident.ktp_photo_file);
    }

    if (resident.id) {
      formData.append('_method', 'PUT'); 
      axios.post(`${API_BASE}/residents/${resident.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
        .then(() => {
          setIsResidentModal(false);
          alert('Data penghuni berhasil diubah!');
          fetchHouseDetail();
        })
        .catch(err => alert('Gagal mengedit: ' + (err.response?.data?.message || err.message)));
    } else {
      formData.append('house_id', id);
      axios.post(`${API_BASE}/residents`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
        .then(() => {
          setIsResidentModal(false);
          alert('Data penghuni berhasil ditambah!');
          fetchHouseDetail();
        })
        .catch(err => alert('Gagal menyimpan: ' + (err.response?.data?.message || err.message)));
    }
  };

  const handleSavePayment = (e) => {
    e.preventDefault();
    
    if (!houseData?.resident?.id) {
      alert("Rumah ini belum memiliki data penghuni. Tambahkan penghuni terlebih dahulu.");
      return;
    }

    const paymentData = {
      ...payment,
      resident_id: houseData.resident.id,
      pay_until_month: payment.pay_until_month ? parseInt(payment.pay_until_month) : null,
    };

    axios.post(`${API_BASE}/payments`, paymentData)
      .then((res) => {
        setIsPaymentModal(false);
        alert(res.data.message || 'Pembayaran berhasil dicatat!');
        setPayment({
          fee_type: 'satpam',
          amount: 100000,
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear(),
          pay_until_month: '',
          status: 'lunas'
        });
        fetchHouseDetail();
      })
      .catch(err => alert('Gagal menyimpan: ' + (err.response?.data?.message || err.message)));
  };

  const handleRemoveResident = () => {
    if (!window.confirm('Yakin ingin mengeluarkan penghuni dari rumah ini? Status rumah akan berubah menjadi "Tidak Dihuni".')) return;
    
    axios.post(`${API_BASE}/houses/${id}/remove-resident`)
      .then(() => {
        alert('Penghuni berhasil dikeluarkan. Status rumah sekarang "Tidak Dihuni".');
        fetchHouseDetail();
      })
      .catch(err => alert('Gagal: ' + (err.response?.data?.message || err.message)));
  };

  const monthNames = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];

  return (
    <div className="min-h-screen bg-slate-50 p-4 pb-20 md:p-8">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-indigo-600 mb-6 inline-block font-medium transition">&larr; Kembali ke Dashboard</Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            {/* Info Rumah */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">Info Rumah</h2>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">{houseData?.house_number || `Rumah ID: ${id}`}</h1>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${houseData?.status === 'dihuni' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'} capitalize`}>
                {houseData?.status || 'Loading...'}
              </span>
            </div>

            {/* Penghuni Saat Ini */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-800">Penghuni Saat Ini</h2>
                <div className="flex gap-2">
                  {houseData?.status === 'dihuni' && (
                    <>
                      <button onClick={openResidentModal} className="text-xs bg-indigo-50 text-indigo-700 font-bold px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition">
                        Edit
                      </button>
                      <button onClick={handleRemoveResident} className="text-xs bg-red-50 text-red-600 font-bold px-3 py-1.5 rounded-lg hover:bg-red-100 transition">
                        Keluarkan
                      </button>
                    </>
                  )}
                  {houseData?.status === 'tidak dihuni' && (
                    <button onClick={openResidentModal} className="text-xs bg-emerald-50 text-emerald-700 font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition">
                      + Tambah Penghuni
                    </button>
                  )}
                </div>
              </div>
              
              {houseData?.resident ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Nama Lengkap</p>
                    <p className="font-semibold text-slate-800">{houseData.resident.full_name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Status Penghuni</p>
                    <p className="font-semibold text-slate-800 capitalize">{houseData.resident.status}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Status Pernikahan</p>
                    <p className="font-semibold text-slate-800">
                      {houseData.resident.is_married ? 'Sudah Menikah' : 'Belum Menikah'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Nomor Telepon</p>
                    <p className="font-semibold text-slate-800">{houseData.resident.phone_number}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-2">Foto KTP</p>
                    {houseData.resident.ktp_photo ? (
                      <img src={`http://127.0.0.1:8000/storage/${houseData.resident.ktp_photo}`} alt="KTP" className="w-full h-32 object-cover rounded-lg border border-slate-200 shadow-sm" />
                    ) : (
                      <div className="w-full h-32 bg-slate-100 rounded-lg flex items-center justify-center text-xs text-slate-400 border border-slate-200 border-dashed">
                        Belum ada KTP
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-slate-400 text-sm italic">Rumah ini tidak memiliki penghuni saat ini.</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {/* History Penghuni */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4">Catatan Historis Penghuni</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[400px]">
                  <thead>
                    <tr className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      <th className="pb-3 px-2">Nama Penghuni</th>
                      <th className="pb-3 px-2">Status</th>
                      <th className="pb-3 px-2">Mulai</th>
                      <th className="pb-3 px-2">Selesai</th>
                      <th className="pb-3 px-2">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {houseData?.resident_histories && houseData.resident_histories.length > 0 ? (
                      houseData.resident_histories.map((h, index) => (
                        <tr key={index} className="border-b border-slate-50 hover:bg-slate-50 transition">
                          <td className="py-3 px-2 text-slate-800 font-medium">{h.resident_name}</td>
                          <td className="py-3 px-2 text-slate-600 capitalize">{h.resident_status}</td>
                          <td className="py-3 px-2 text-slate-600">{h.start_date || '-'}</td>
                          <td className="py-3 px-2 text-slate-600">{h.end_date || '-'}</td>
                          <td className="py-3 px-2">
                            {h.is_active ? (
                              <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Aktif</span>
                            ) : (
                              <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-500">Selesai</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-slate-400 italic">Belum ada catatan penghuni.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* History Pembayaran */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-800">History Pembayaran</h2>
                {houseData?.status === 'dihuni' && (
                  <button onClick={() => setIsPaymentModal(true)} className="bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-emerald-600 transition">
                    + Catat Pembayaran
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      <th className="pb-3 px-2">Bulan/Tahun</th>
                      <th className="pb-3 px-2">Penghuni</th>
                      <th className="pb-3 px-2">Jenis Iuran</th>
                      <th className="pb-3 px-2">Nominal</th>
                      <th className="pb-3 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {houseData?.payments && houseData.payments.length > 0 ? (
                      houseData.payments.map((p, index) => (
                        <tr key={index} className="border-b border-slate-50 hover:bg-slate-50 transition">
                          <td className="py-3 px-2 text-slate-600">{monthNames[p.month] || p.month} / {p.year}</td>
                          <td className="py-3 px-2 text-slate-800 font-medium">{p.resident_name || '-'}</td>
                          <td className="py-3 px-2 text-slate-800 capitalize">{p.fee_type}</td>
                          <td className="py-3 px-2 text-slate-600">Rp {Number(p.amount).toLocaleString('id-ID')}</td>
                          <td className="py-3 px-2">
                            {p.status === 'lunas' ? (
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Lunas</span>
                            ) : (
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">Belum Lunas</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-slate-400 italic">Belum ada history pembayaran.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Resident Modal */}
        {isResidentModal && (
          <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSaveResident} className="bg-white p-6 md:p-8 rounded-2xl w-full max-w-lg shadow-xl grid grid-cols-2 gap-4 max-h-[90vh] overflow-y-auto">
              <h2 className="col-span-2 text-xl font-bold text-slate-800 mb-2">Data Penghuni</h2>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" value={resident.full_name} onChange={e => setResident({...resident, full_name: e.target.value})} />
              </div>
              
              <div className="col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">Status Penghuni</label>
                <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" value={resident.status} onChange={e => setResident({...resident, status: e.target.value})}>
                  <option value="tetap">Tetap</option>
                  <option value="kontrak">Kontrak</option>
                </select>
              </div>

              <div className="col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">Status Menikah</label>
                <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" value={resident.is_married} onChange={e => setResident({...resident, is_married: parseInt(e.target.value)})}>
                  <option value="0">Belum Menikah</option>
                  <option value="1">Sudah Menikah</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Telepon</label>
                <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600" value={resident.phone_number} onChange={e => setResident({...resident, phone_number: e.target.value})} />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Upload Foto KTP</label>
                <input type="file" accept="image/*" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-600 text-sm" onChange={e => setResident({...resident, ktp_photo_file: e.target.files[0]})} />
                <p className="text-xs text-slate-500 mt-1">Maksimal ukuran file 2MB (Format: JPG, PNG)</p>
              </div>

              <div className="col-span-2 flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setIsResidentModal(false)} className="px-5 py-2.5 text-sm font-medium bg-slate-100 rounded-lg hover:bg-slate-200 transition">Batal</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Simpan Penghuni</button>
              </div>
            </form>
          </div>
        )}

        {/* Payment Modal */}
        {isPaymentModal && (
          <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSavePayment} className="bg-white p-6 md:p-8 rounded-2xl w-full max-w-sm shadow-xl">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Catat Pembayaran</h2>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Iuran</label>
                <select 
                  className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500" 
                  value={payment.fee_type}
                  onChange={e => {
                    const selectedType = e.target.value;
                    const amount = selectedType === 'satpam' ? 100000 : 15000;
                    setPayment({...payment, fee_type: selectedType, amount: amount});
                  }}
                >
                  <option value="satpam">Iuran Satpam (Rp 100.000)</option>
                  <option value="kebersihan">Iuran Kebersihan (Rp 15.000)</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Nominal per Bulan</label>
                <input type="number" readOnly value={payment.amount} className="w-full border border-slate-300 rounded-lg p-2.5 outline-none bg-slate-50 text-slate-500" />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Dari Bulan</label>
                  <select 
                    required
                    value={payment.month} 
                    className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500" 
                    onChange={e => setPayment({...payment, month: parseInt(e.target.value)})}
                  >
                    {[...Array(12)].map((_, i) => (
                      <option key={i+1} value={i+1}>{['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'][i]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tahun</label>
                  <input type="number" required value={payment.year} className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500" onChange={e => setPayment({...payment, year: parseInt(e.target.value)})} />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-1">Sampai Bulan <span className="text-slate-400 font-normal">(opsional, untuk bayar multi-bulan)</span></label>
                <select 
                  value={payment.pay_until_month} 
                  className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500" 
                  onChange={e => setPayment({...payment, pay_until_month: e.target.value})}
                >
                  <option value="">-- Hanya 1 bulan --</option>
                  {[...Array(12)].map((_, i) => (
                    <option key={i+1} value={i+1} disabled={i+1 < payment.month}>{['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'][i]}</option>
                  ))}
                </select>
                {payment.pay_until_month && parseInt(payment.pay_until_month) >= payment.month && (
                  <p className="text-xs text-emerald-600 mt-1 font-medium">
                    Akan membayar {parseInt(payment.pay_until_month) - payment.month + 1} bulan 
                    = Rp {((parseInt(payment.pay_until_month) - payment.month + 1) * payment.amount).toLocaleString('id-ID')}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setIsPaymentModal(false)} className="px-4 py-2 text-sm font-medium bg-slate-100 rounded-lg hover:bg-slate-200 transition">Batal</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition">Simpan Transaksi</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function TagihanBulanan() {
  const [data, setData] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);

  const monthNames = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const fetchTagihan = () => {
    setLoading(true);
    axios.get(`${API_BASE}/tagihan?month=${selectedMonth}&year=${selectedYear}`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTagihan();
  }, [selectedMonth, selectedYear]);

  const handleQuickPay = (residentId, feeType) => {
    if (!window.confirm(`Catat pembayaran iuran ${feeType} untuk bulan ${monthNames[selectedMonth]} ${selectedYear}?`)) return;
    
    axios.post(`${API_BASE}/payments`, {
      resident_id: residentId,
      fee_type: feeType,
      amount: feeType === 'satpam' ? 100000 : 15000,
      month: selectedMonth,
      year: selectedYear,
      status: 'lunas'
    })
      .then(() => {
        alert('Pembayaran berhasil dicatat!');
        fetchTagihan();
      })
      .catch(err => alert('Gagal: ' + (err.response?.data?.message || err.message)));
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 pb-16 md:pb-0">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Tagihan Bulanan</h2>
          <div className="flex gap-2 items-center">
            <select
              className="border border-slate-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-indigo-600 text-sm font-medium bg-slate-50"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            >
              {monthNames.slice(1).map((name, i) => (
                <option key={i+1} value={i+1}>{name}</option>
              ))}
            </select>
            <select
              className="border border-slate-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-indigo-600 text-sm font-medium bg-slate-50"
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            >
              <option value="2025">2025</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
            </select>
          </div>
        </header>

        <main className="p-4 md:p-8">
          {/* Summary Cards */}
          {data?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Rumah</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{data.summary.total_houses}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Harus Ditagih</p>
                <p className="text-2xl font-bold text-indigo-600 mt-1">{data.summary.billable_houses}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Target Pemasukan</p>
                <p className="text-lg font-bold text-slate-800 mt-1">Rp {data.summary.expected_income?.toLocaleString('id-ID')}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Sudah Terkumpul</p>
                <p className="text-lg font-bold text-emerald-600 mt-1">Rp {data.summary.actual_income?.toLocaleString('id-ID')}</p>
              </div>
            </div>
          )}

          {/* Progress Bars */}
          {data?.summary && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-semibold text-slate-700">Iuran Satpam (Rp 100.000)</p>
                  <p className="text-xs font-medium text-slate-500">{data.summary.satpam_lunas}/{data.summary.billable_houses} lunas</p>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div
                    className="bg-emerald-500 h-2.5 rounded-full transition-all"
                    style={{ width: `${data.summary.billable_houses > 0 ? (data.summary.satpam_lunas / data.summary.billable_houses) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-semibold text-slate-700">Iuran Kebersihan (Rp 15.000)</p>
                  <p className="text-xs font-medium text-slate-500">{data.summary.kebersihan_lunas}/{data.summary.billable_houses} lunas</p>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div
                    className="bg-emerald-500 h-2.5 rounded-full transition-all"
                    style={{ width: `${data.summary.billable_houses > 0 ? (data.summary.kebersihan_lunas / data.summary.billable_houses) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {/* Info */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6">
            <p className="text-sm text-indigo-700">
              <strong>Aturan Penagihan:</strong> Penghuni <strong>tetap</strong> ditagih setiap bulan. Penghuni <strong>kontrak</strong> ditagih hanya saat rumah dihuni. Rumah <strong>kosong</strong> tidak ditagih.
            </p>
          </div>

          {/* Table */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-2">Daftar Tagihan - {monthNames[selectedMonth]} {selectedYear}</h2>
            <p className="text-xs text-slate-400 mb-6">Klik tombol "Bayar" untuk mencatat pembayaran langsung.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    <th className="pb-3 px-2">Rumah</th>
                    <th className="pb-3 px-2">Penghuni</th>
                    <th className="pb-3 px-2">Tipe</th>
                    <th className="pb-3 px-2 text-center">Satpam (100k)</th>
                    <th className="pb-3 px-2 text-center">Kebersihan (15k)</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {data?.tagihan && data.tagihan.length > 0 ? (
                    data.tagihan.map((t, index) => (
                      <tr key={index} className={`border-b border-slate-50 transition ${!t.should_be_billed ? 'opacity-40' : 'hover:bg-slate-50'}`}>
                        <td className="py-3 px-2 font-semibold text-slate-800">{t.house_number}</td>
                        <td className="py-3 px-2 text-slate-600">
                          {t.should_be_billed ? t.resident_name : (
                            <span className="italic text-slate-400">Kosong</span>
                          )}
                        </td>
                        <td className="py-3 px-2">
                          {t.resident_status ? (
                            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${t.resident_status === 'tetap' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                              {t.resident_status}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="py-3 px-2 text-center">
                          {t.should_be_billed ? (
                            t.satpam_status === 'lunas' ? (
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">✓ Lunas</span>
                            ) : (
                              <button
                                onClick={() => handleQuickPay(t.resident_id, 'satpam')}
                                className="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition cursor-pointer"
                              >
                                Belum — Bayar
                              </button>
                            )
                          ) : '-'}
                        </td>
                        <td className="py-3 px-2 text-center">
                          {t.should_be_billed ? (
                            t.kebersihan_status === 'lunas' ? (
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">✓ Lunas</span>
                            ) : (
                              <button
                                onClick={() => handleQuickPay(t.resident_id, 'kebersihan')}
                                className="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition cursor-pointer"
                              >
                                Belum — Bayar
                              </button>
                            )
                          ) : '-'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-slate-400 italic">
                        {loading ? 'Memuat data...' : 'Tidak ada data rumah.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/house/:id" element={<HouseDetail />} />
      <Route path="/tagihan" element={<TagihanBulanan />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
}

export default App;