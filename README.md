# Website Resmi Sekolah — Node.js + Express + SQLite (Database Lokal)

Fondasi website sekolah profesional dibangun dengan **Node.js, Express, EJS, Tailwind CSS, Alpine.js**, dan **SQLite** sebagai database lokal (tanpa perlu install MySQL/PostgreSQL server terpisah).

## ✅ Yang Sudah Tersedia

- **Arsitektur MVC** rapi: `models/`, `controllers/`, `routes/`, `views/`
- **19 tabel database** lengkap dengan relasi (users, roles, teachers, students, majors, news, categories, announcements, gallery, albums, achievements, events, downloads, ppdb, settings, contacts, testimonials, industry_partners, activity_logs)
- **Autentikasi & Role Based Access Control** (admin, operator, guru, kepala_sekolah)
- **Halaman publik**: Home (hero, statistik counter, sambutan kepsek, keunggulan, jurusan, berita, prestasi, testimoni, mitra industri, lokasi/maps), Tentang, Berita (list + detail + search + pagination), PPDB (form online + upload dokumen + cek status)
- **Dashboard Admin**: statistik, CRUD Berita, CRUD Pengumuman, Kelola PPDB (verifikasi status pendaftar)
- **Desain**: warna sesuai brief (`#2563EB` / `#F59E0B` / `#F8FAFC`), font Poppins & Inter, icon Lucide, card radius 16px, dark mode, animasi scroll & hover, responsive mobile-first
- **Keamanan dasar**: password hashing (bcrypt), session tersimpan di database, CSRF-safe form pattern, validasi upload file

## 🧩 Modul yang Bisa Dikembangkan Lanjutan (pola sama seperti modul Berita)

Galeri & Album, Guru, Siswa, Prestasi, Agenda/Event, Download, Users & Roles Management, Pengaturan Website, Backup Database, Log Aktivitas, Export PDF/Excel, Email Notification. Semua modul ini tinggal mengikuti pola: Model → Controller (index/create/store/edit/update/destroy) → Route → View — persis seperti modul Berita yang sudah jadi.

## 🚀 Cara Menjalankan (Lokal)

**Prasyarat:** Node.js versi 18 ke atas.

```bash
# 1. Masuk ke folder project
cd school-website

# 2. Install dependencies
npm install

# 3. Copy file environment
cp .env.example .env

# 4. Jalankan seeder (membuat tabel + data awal + akun admin)
npm run seed

# 5. Jalankan server (mode development, auto-reload)
npm run dev
# atau mode biasa:
npm start
```

Website akan berjalan di **http://localhost:3000**

## 🔐 Login Admin

```
URL   : http://localhost:3000/login
Email : admin@sekolah.sch.id
Pass  : Admin12345!
```
*(bisa diubah di file `.env` sebelum menjalankan `npm run seed`)*

## 🗄️ Database

Menggunakan **SQLite** — database tersimpan sebagai satu file `database.sqlite` di root project, otomatis dibuat saat pertama kali dijalankan. Tidak perlu instalasi server database terpisah, cocok untuk development maupun hosting skala kecil-menengah.

Jika ke depannya butuh MySQL (misal untuk trafik besar / multi-server), cukup ubah `config/database.js`:

```js
const sequelize = new Sequelize('nama_db', 'user', 'password', {
  host: 'localhost',
  dialect: 'mysql',
});
```

Seluruh model & relasi (`models/`) tidak perlu diubah karena menggunakan Sequelize ORM.

## 📁 Struktur Folder

```
school-website/
├── app.js                 # entry point
├── config/database.js     # koneksi database
├── models/                # 19 model Sequelize + relasi
├── controllers/           # logic aplikasi (public & admin)
├── routes/                # web.js (publik) & admin.js (dashboard)
├── middleware/             # auth.js (RBAC), upload.js (multer)
├── views/                 # EJS templates
│   ├── partials/          # layout, navbar, footer
│   ├── admin/              # dashboard & CRUD admin
│   └── ...
├── public/                 # CSS, JS, hasil upload
└── seeders/seed.js         # data awal (role, admin, sample data)
```

## ⚠️ Catatan Penting

- Jalankan `npm run seed` **hanya sekali di awal** — perintah ini akan **mereset seluruh tabel** (drop & recreate). Jangan jalankan ulang setelah ada data produksi.
- Untuk deploy ke hosting, cukup upload seluruh folder, jalankan `npm install --production`, set `.env`, lalu `npm start` (disarankan pakai process manager seperti PM2).
- Gambar hero/jurusan/berita saat ini memakai placeholder dari Unsplash — ganti dengan foto asli sekolah di halaman admin (fitur upload sudah aktif untuk Berita & Pengumuman).
