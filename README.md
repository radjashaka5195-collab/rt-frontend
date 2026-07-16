# RT Management - Frontend

Aplikasi frontend untuk sistem manajemen administrasi RT. Dibangun menggunakan **React** dengan build tool **Vite**.

## Fitur

- **Dashboard Rumah** - Melihat dan mengelola semua data rumah
- **Detail Rumah** - Melihat penghuni saat ini, catatan historis penghuni, dan history pembayaran
- **Kelola Penghuni** - Tambah/edit data penghuni dengan upload foto KTP
- **Pembayaran Iuran** - Mencatat pembayaran iuran satpam & kebersihan (termasuk bayar multi-bulan)
- **Buku Pengeluaran** - Mencatat dan mengelola pengeluaran RT
- **Laporan Keuangan** - Grafik bar chart pemasukan vs pengeluaran per tahun, dengan detail breakdown per bulan

## Prasyarat

Pastikan sistem kamu sudah terinstall:

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Git**
- Backend API sudah berjalan di `http://127.0.0.1:8000` (lihat repository backend)

## Panduan Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/radjashaka5195-collab/rt-frontend.git rt-frontend
cd rt-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi API URL (Opsional)

Secara default, aplikasi ini terhubung ke backend di `http://127.0.0.1:8000/api`. Jika backend berjalan di port berbeda, ubah variabel `API_BASE` di file `src/App.jsx`:

```javascript
const API_BASE = 'http://127.0.0.1:8000/api';
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### 5. Build untuk Production (Opsional)

```bash
npm run build
```

Hasil build akan tersedia di folder `dist/`.

## Halaman Aplikasi

| Halaman | Path | Keterangan |
|---------|------|------------|
| Dashboard | `/` | List semua rumah, bisa tambah/edit/hapus |
| Detail Rumah | `/house/:id` | Info rumah, penghuni, history penghuni, history pembayaran |
| Buku Pengeluaran | `/expenses` | Daftar pengeluaran RT |
| Laporan Keuangan | `/reports` | Grafik arus kas & detail per bulan |

## Tech Stack

- **Library**: React 19
- **Build Tool**: Vite 8
- **Routing**: React Router DOM 7
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Styling**: Tailwind CSS 4

## Catatan

- Pastikan backend API sudah berjalan sebelum menjalankan frontend
- Pastikan `php artisan storage:link` sudah dijalankan di backend agar foto KTP bisa ditampilkan
