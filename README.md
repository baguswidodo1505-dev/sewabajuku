# SewaBajuku — Full-Stack Marketplace Sewa Pakaian

Marketplace sewa pakaian dua sisi (Penyewa & Penyedia) dengan backend, database,
autentikasi, dan pembayaran sungguhan (Midtrans).

**Stack:** React + Vite + Tailwind (frontend) · Express + Prisma + PostgreSQL (backend) · Midtrans Snap (payment)

---

## 1. Prasyarat

Install dulu di komputer kamu:

- [Node.js](https://nodejs.org) versi 18+
- [PostgreSQL](https://www.postgresql.org/download/) — bisa lokal (install langsung) atau lewat Docker
- Akun [Midtrans Sandbox](https://dashboard.sandbox.midtrans.com/register) (gratis) untuk kredensial pembayaran

---

## 2. Setup Database PostgreSQL

Buat database kosong terlebih dahulu. Contoh lewat psql:

```bash
psql -U postgres
CREATE DATABASE sewabajuku;
\q
```

Atau via Docker (kalau tidak mau install PostgreSQL langsung):

```bash
docker run --name sewabajuku-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=sewabajuku -p 5432:5432 -d postgres
```

---

## 3. Setup Backend (folder `server/`)

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env`:
- `DATABASE_URL` → sesuaikan dengan koneksi PostgreSQL kamu
- `JWT_SECRET` → ganti dengan string acak yang panjang
- `MIDTRANS_SERVER_KEY` & `MIDTRANS_CLIENT_KEY` → ambil dari [dashboard sandbox Midtrans](https://dashboard.sandbox.midtrans.com) menu **Settings > Access Keys**

Jalankan migrasi & seed data demo:

```bash
npx prisma migrate dev --name init
npm run seed
```

Jalankan server:

```bash
npm run dev
```

Backend berjalan di `http://localhost:4000`. Cek `http://localhost:4000/api/health` untuk memastikan server hidup.

**Akun demo setelah seed:**
| Role | Email | Password |
|---|---|---|
| Penyewa | penyewa@sewabajuku.test | password123 |
| Penyedia | anindita@sewabajuku.test | password123 |

---

## 4. Setup Frontend (folder root `sewabajuku/`)

Di terminal baru (biarkan backend tetap jalan):

```bash
cd sewabajuku          # folder root project, bukan folder server
npm install
cp .env.example .env
```

Edit `.env` di root — isi `VITE_MIDTRANS_CLIENT_KEY` dengan Client Key yang sama dari Midtrans (client key aman untuk dipakai di frontend).

```bash
npm run dev
```

Buka `http://localhost:5173`.

---

## 5. Tentang Pembayaran Midtrans (Penting!)

Alur pembayaran memakai **Midtrans Snap** dalam mode **Sandbox** (uang tidak sungguhan, aman untuk testing):

1. Saat checkout, popup Snap akan terbuka dan menampilkan metode pembayaran simulasi.
2. Gunakan [kartu uji Midtrans](https://docs.midtrans.com/docs/testing-payment-on-sandbox) atau pilih metode simulasi lain untuk menyelesaikan pembayaran.
3. Status booking akan berubah otomatis setelah pembayaran berhasil.

**Catatan tentang webhook:** Midtrans mengirim notifikasi status pembayaran ke URL publik
(endpoint `/api/payments/notification`). Karena `localhost` tidak bisa diakses dari internet,
untuk development lokal aplikasi ini memakai fallback (`/api/payments/confirm-client`) yang
dipanggil otomatis dari frontend setelah popup Snap selesai. Ini cukup untuk testing, tapi
**untuk produksi**, daftarkan URL publik server kamu (setelah deploy, atau pakai tool tunnel
seperti [ngrok](https://ngrok.com) untuk testing) di dashboard Midtrans menu
**Settings > Configuration > Payment Notification URL**, supaya status pembayaran benar-benar
terverifikasi dari sisi server (lebih aman, tidak bisa dimanipulasi dari browser).

---

## 6. Struktur Folder

```
sewabajuku/
├── server/                    # Backend (Express + Prisma + PostgreSQL)
│   ├── prisma/schema.prisma    # Skema database
│   ├── prisma/seed.js          # Data awal (akun demo + katalog produk)
│   ├── src/routes/             # Semua endpoint API
│   ├── src/middleware/auth.js  # JWT auth middleware
│   ├── src/lib/midtrans.js     # Konfigurasi Midtrans Snap
│   └── uploads/                # Foto produk yang diupload provider (disimpan lokal)
├── src/                        # Frontend (React + Vite + Tailwind)
│   ├── api/                     # Fungsi pemanggil backend API
│   ├── context/AuthContext.jsx  # State login & JWT
│   ├── context/AppContext.jsx   # Wishlist & toast notification
│   ├── components/              # Komponen reusable UI
│   └── pages/                   # Semua halaman
└── public/assets/                # Logo & foto produk (dipakai di seed backend)
```

## 7. Ringkasan Fitur yang Sudah Terhubung ke Backend Sungguhan

- ✅ Register/Login dengan JWT + password ter-hash (bcrypt)
- ✅ Browse & search produk dari database PostgreSQL
- ✅ Booking sungguhan tersimpan di database
- ✅ Pembayaran nyata via Midtrans Snap (sandbox)
- ✅ Upload foto produk (disimpan di server, folder `server/uploads`)
- ✅ Wishlist, review, request pakaian + penawaran provider — semua tersimpan di database
- ✅ Chat berbasis REST (polling setiap 4 detik, bukan real-time WebSocket)

## 8. Keterbatasan yang Perlu Diketahui

- **Chat belum real-time** — pesan baru muncul lewat polling tiap beberapa detik, bukan instan seperti WebSocket. Bisa di-upgrade pakai `socket.io` di iterasi berikutnya.
- **Halaman Pendapatan Provider** masih memakai data ilustratif — untuk laporan pendapatan akurat, perlu endpoint agregasi booking per-provider di backend.
- **Upload foto** disimpan di disk lokal server (folder `server/uploads`), bukan cloud storage. Cukup untuk development; untuk produksi sebaiknya dipindah ke layanan seperti Cloudinary/S3.
- **Webhook Midtrans** butuh URL publik — lihat bagian 5 di atas.
