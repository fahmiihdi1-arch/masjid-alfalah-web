# Implementation Status — Status Implementasi

Dokumen ini memberikan gambaran status implementasi setiap fitur berdasarkan audit repository yang telah dilakukan.

## Ringkasan Status

| Kategori | Jumlah Fitur | Implemented | Partially Implemented | Not Implemented | Needs Verification |
|----------|-------------|-------------|----------------------|-----------------|-------------------|
| Fitur Publik | 10 | 10 | 0 | 0 | 0 |
| Fitur Admin | 5 | 5 | 0 | 0 | 0 |
| API Backend | 18 | 18 | 0 | 0 | 0 |
| Database | 12 | 12 | 0 | 0 | 0 |
| Fitur Kas Masjid | 4 | 0 | 0 | 4 | 0 |
| **Total** | **49** | **45** | **0** | **4** | **0** |

## Detail Status Fitur Publik

| ID | Fitur | Status | Bukti |
|----|-------|--------|-------|
| FP-01 | Halaman beranda | IMPLEMENTED | `frontend/app/page.js` |
| FP-02 | Halaman profil | IMPLEMENTED | `frontend/app/profil/page.js` |
| FP-03 | Program & layanan | IMPLEMENTED | `frontend/app/layanan/page.js` |
| FP-04 | Daftar berita | IMPLEMENTED | `frontend/app/berita/page.js` |
| FP-05 | Detail berita | IMPLEMENTED | `frontend/app/berita/[slug]/page.js` |
| FP-06 | Agenda kegiatan | IMPLEMENTED | `frontend/app/agenda/page.js` |
| FP-07 | Formulir kontak | IMPLEMENTED | `frontend/app/kontak/page.js` |
| FP-08 | Jadwal shalat | IMPLEMENTED | `frontend/components/BarisJadwalKhgt.jsx` |
| FP-09 | Kalender KHGT | IMPLEMENTED | `frontend/components/BarisJadwalKhgt.jsx` |
| FP-10 | Widget WhatsApp | IMPLEMENTED | `frontend/components/WidgetWhatsAppMengambang.jsx` |

## Detail Status Fitur Admin

| ID | Fitur | Status | Bukti |
|----|-------|--------|-------|
| FA-01 | Login admin | IMPLEMENTED | `frontend/app/kelola/login/page.js` |
| FA-02 | Dashboard admin | IMPLEMENTED | `frontend/app/kelola/page.js` |
| FA-03 | Kelola berita (CRUD) | IMPLEMENTED | `frontend/app/kelola/berita/page.js` |
| FA-04 | Kelola agenda (CRUD) | IMPLEMENTED | `frontend/app/kelola/agenda/page.js` |
| FA-05 | Kelola pesan masuk | IMPLEMENTED | `frontend/app/kelola/pesan/page.js` |

## Detail Status API Backend

| ID | Endpoint | Status | Bukti |
|----|----------|--------|-------|
| BA-01 | `GET /api/profil/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-02 | `GET /api/pengurus/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-03 | `GET /api/layanan/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-04 | `GET /api/berita/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-05 | `GET /api/berita/{slug}/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-06 | `GET /api/agenda/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-07 | `GET /api/tautan/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-08 | `POST /api/pesan/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-09 | `GET /api/jadwal-shalat/` | IMPLEMENTED | `backend/portal/api_ibadah.py` |
| BA-10 | `GET /api/khgt/` | IMPLEMENTED | `backend/portal/api_ibadah.py` |
| BA-11 | `GET /api/whatsapp/` | IMPLEMENTED | `backend/portal/api_ibadah.py` |
| BA-12 | `POST /api/auth/token/` | IMPLEMENTED | `backend/config/urls.py` |
| BA-13 | `POST /api/auth/token/refresh/` | IMPLEMENTED | `backend/config/urls.py` |
| BA-14 | `GET /api/kelola/berita/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-15 | `POST /api/kelola/berita/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-16 | `GET/PATCH/DELETE /api/kelola/berita/{slug}/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-17 | `GET /api/kelola/agenda/` | IMPLEMENTED | `backend/portal/views.py` |
| BA-18 | `POST /api/kelola/agenda/` | IMPLEMENTED | `backend/portal/views.py` |

## Detail Status Database

| ID | Tabel | Status | Bukti |
|----|-------|--------|-------|
| DB-01 | `profil` | IMPLEMENTED | `backend/portal/models.py` |
| DB-02 | `pengurus` | IMPLEMENTED | `backend/portal/models.py` |
| DB-03 | `layanan` | IMPLEMENTED | `backend/portal/models.py` |
| DB-04 | `berita` | IMPLEMENTED | `backend/portal/models.py` |
| DB-05 | `agenda` | IMPLEMENTED | `backend/portal/models.py` |
| DB-06 | `pesan_masuk` | IMPLEMENTED | `backend/portal/models.py` |
| DB-07 | `tautan_terkait` | IMPLEMENTED | `backend/portal/models.py` |
| DB-08 | `profil_masjid` (Supabase) | IMPLEMENTED | `backend/portal/models.py` |
| DB-09 | `berita` (Supabase) | IMPLEMENTED | `backend/portal/models.py` |
| DB-10 | `agenda` (Supabase) | IMPLEMENTED | `backend/portal/models.py` |
| DB-11 | `program` (Supabase) | IMPLEMENTED | `backend/portal/models.py` |
| DB-12 | `pesanjamaah` (Supabase) | IMPLEMENTED | `backend/portal/models.py` |

## Fitur Belum Diimplementasikan (Target State)

| ID | Fitur | Deskripsi | Prioritas |
|----|-------|-----------|-----------|
| NI-01 | Dashboard kas publik | Menampilkan saldo kas kepada publik | Sedang |
| NI-02 | Input transaksi admin | Admin mencatat pemasukan/pengeluaran | Sedang |
| NI-03 | Laporan keuangan | Laporan bulanan dan tahunan | Rendah |
| NI-04 | Audit trail | Catat semua perubahan transaksi | Sedang |

## Item Memerlukan Verifikasi

| ID | Item | Deskripsi |
|----|------|-----------|
| NV-01 | Koneksi Supabase | Tidak dapat memverifikasi langsung ke Supabase dashboard |
| NV-02 | `.env` di `.gitignore` | Perlu verifikasi apakah `.env` tidak di-commit ke git |
| NV-03 | Validasi judul berita | Pesan error tidak sesuai dengan validasi minimal 5 karakter |
| NV-04 | `PesanJamaahSupabaseSerializer` | Mereferensikan field `status` dan `balasan` yang tidak ada di model |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0