# Scope and Boundaries — Cakupan dan Batasan Proyek

## Cakupan yang Diimplementasikan (In-Scope)

### Frontend Publik

1. **Halaman Beranda (`/`)**
   - Hero slideshow dengan foto masjid dan animasi Vanta.js.
   - Baris jadwal salat dan kalender KHGT.
   - Statistik, fitur & program, berita terbaru, agenda terdekat.
2. **Halaman Profil (`/profil`)**
   - Informasi organisasi, sejarah, visi, misi.
   - Struktur pengurus dari API dan data susunan statis.
3. **Halaman Program & Layanan (`/layanan`)**
   - Daftar program dan layanan dari API.
   - Daftar agenda kegiatan (data statis dalam komponen).
4. **Halaman Berita (`/berita`, `/berita/[slug]`)**
   - Daftar berita dengan pencarian dan paginasi.
   - Halaman detail berita dengan konten lengkap.
5. **Halaman Agenda (`/agenda`)**
   - Daftar kegiatan masjid.
6. **Halaman Kontak (`/kontak`)**
   - Formulir pengiriman pesan ke backend.
   - Informasi sekretariat.
7. **Widget WhatsApp**
   - Tombol WhatsApp mengambang di sudut kanan bawah.
   - Tautan WhatsApp di komponen terpisah.

### Frontend Admin (`/kelola/*`)

1. **Login (`/kelola/login`)**
   - Formulir login username dan password.
   - Penyimpanan token JWT di sessionStorage.
2. **Dashboard (`/kelola/`)**
   - Kartu navigasi untuk kelola berita, agenda, dan pesan.
3. **Kelola Berita (`/kelola/berita`)**
   - CRUD berita (create, read, update, delete) dengan unggah gambar.
   - Atur status publikasi (terbit / draf).
4. **Kelola Agenda (`/kelola/agenda`)**
   - CRUD agenda kegiatan.
5. **Kelola Pesan (`/kelola/pesan`)**
   - Daftar pesan masuk.
   - Tandai pesan sebagai sudah dibaca.

### Backend API (Django)

1. **Endpoint Publik (tanpa autentikasi)**
   - `GET /api/profil/` — Data profil organisasi.
   - `GET /api/pengurus/` — Daftar pengurus.
   - `GET /api/layanan/` — Daftar program & layanan.
   - `GET /api/berita/` — Daftar berita yang diterbitkan.
   - `GET /api/berita/{slug}/` — Detail berita.
   - `GET /api/agenda/` — Daftar agenda (dengan filter waktu).
   - `GET /api/tautan/` — Daftar tautan terkait.
   - `POST /api/pesan/` — Kirim pesan kontak.
   - `GET /api/jadwal-shalat/` — Jadwal shalat harian.
   - `GET /api/khgt/` — Kalender Hijriyah/Gregorian.
   - `GET /api/whatsapp/` — Data kontak WhatsApp.
   - `GET /api/profil-masjid/` — Profil masjid dari Supabase.
   - `GET /api/berita-supabase/` — Berita dari Supabase.
   - `GET /api/agenda-supabase/` — Agenda dari Supabase.
   - `GET /api/program/` — Program dari Supabase.
   - `GET /api/pesan-jamaah/` — Pesan jamaah dari Supabase.
2. **Endpoint Admin (memerlukan autentikasi staff)**
   - `GET/POST /api/kelola/berita/` — Kelola berita.
   - `GET/PATCH/DELETE /api/kelola/berita/{slug}/` — Detail dan modifikasi berita.
   - `GET/POST /api/kelola/agenda/` — Kelola agenda.
   - `GET/PATCH/DELETE /api/kelola/agenda/{id}/` — Detail dan modifikasi agenda.
   - `GET /api/kelola/pesan/` — Daftar pesan masuk.
   - `POST /api/kelola/pesan/{id}/tandai-dibaca/` — Tandai pesan sudah dibaca.
3. **Autentikasi**
   - `POST /api/auth/token/` — Mendapatkan access dan refresh token JWT.
   - `POST /api/auth/token/refresh/` — Refresh access token.
4. **Dokumentasi API**
   - `GET /api/schema/` — OpenAPI schema.
   - `GET /api/docs/` — Swagger UI.

### Database

- PostgreSQL (dikonfigurasi untuk Supabase di `.env` backend).
- Tabel bawaan Django: `profil`, `pengurus`, `layanan`, `berita`, `agenda`, `pesan_masuk`, `tautan_terkait`, serta tabel auth Django.
- Tabel Supabase (unmanaged): `profil_masjid`, `berita`, `agenda`, `program`, `pesanjamaah`.

## Batasan Proyek (Out-of-Scope)

Berikut adalah hal-hal yang **tidak** termasuk dalam cakupan proyek saat ini:

| ID | Item | Alasan |
|----|------|--------|
| OOS-01 | Sistem pembayaran online / donasi digital | Belum ada kebutuhan bisnis yang dikonfirmasi. |
| OOS-02 | Aplikasi mobile native | Fokus saat ini adalah website responsif. |
| OOS-03 | Livestreaming shalat / kajian | Membutuhkan infrastruktur streaming yang terpisah. |
| OOS-04 | Manajemen keanggotaan jamaah | Belum ada spesifikasi data anggota yang jelas. |
| OOS-05 | Integrasi media sosial otomatis (auto-post) | Tidak ada API sosial media yang terintegrasi. |
| OOS-06 | Sistem Informasi Kas Masjid | Direncanakan untuk fase pengembangan mendatang. |

## Keterbatasan Teknis yang Diketahui

1. **Gambar disimpan secara lokal:** File media disimpan di folder `media/` Django dan disajikan melalui Django development server. Untuk produksi, disarankan menggunakan object storage (S3 / Supabase Storage).
2. **Autentikasi menggunakan Django built-in user:** Tidak menggunakan Supabase Auth meskipun database dikonfigurasi untuk Supabase.
3. **Tidak ada unit test:** Belum ada suit pengujian terautomasi untuk backend maupun frontend.
4. **Konfigurasi `wsgi.py` path-khusus:** File `config/wsgi.py` menambahkan path `/home/alfalah/masjid-alfalah-web/backend` secara hardcoded, yang memerlukan penyesuaian saat di-deploy ke lingkungan lain.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0