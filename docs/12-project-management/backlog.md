# Backlog — Daftar Tugas Pending

Dokumen ini mencantumkan tugas-tugas yang belum diselesaikan untuk Website Profil Masjid Al-Falah Baluwarti, dikelompokkan berdasarkan prioritas.

## Backlog Prioritas Tinggi

| ID | Tugas | Deskripsi | Estimasi |
|----|-------|-----------|----------|
| BL-01 | Verifikasi integrasi frontend-backend | Pastikan semua halaman publik dapat mengambil data dari API backend dengan benar | 2 hari |
| BL-02 | Perbaiki `wsgi.py` hardcoded path | Path `/home/alfalah/masjid-alfalah-web/backend` perlu disesuaikan untuk lingkungan produksi | 1 hari |
| BL-03 | Verifikasi koneksi database Supabase | Pastikan konfigurasi `SUPABASE_DB_*` dapat terhubung ke database production | 1 hari |
| BL-04 | Setup monitoring dan logging | Aktifkan error logging, uptime monitoring, dan access logging | 3 hari |
| BL-05 | Backup strategy | Siapkan strategi backup database dan file media rutin | 2 hari |

## Backlog Prioritas Sedang

| ID | Tugas | Deskripsi | Estimasi |
|----|-------|-----------|----------|
| BL-06 | Perbaiki validasi judul berita | Pesan error "Judul minimal 1 karakter" tidak sesuai dengan validasi 5 karakter di serializer | 0.5 hari |
| BL-07 | Verifikasi `PesanJamaahSupabaseSerializer` | Field `status` dan `balasan` direferensikan tetapi tidak ada di model | 1 hari |
| BL-08 | Tambah rate limiting pada login | Endpoint `/api/auth/token/` saat ini tidak dibatasi | 1 hari |
| BL-09 | Sanitasi output frontend | Tambah sanitasi HTML untuk mencegah XSS | 2 hari |
| BL-10 | UX admin improvements | Perbaiki antarmuka admin untuk lebih ramah pengguna | 3 hari |
| BL-11 | Role-based access control | Tambah level akses yang lebih granular (editor, viewer) | 3 hari |

## Backlog Prioritas Rendah

| ID | Tugas | Deskripsi | Estimasi |
|----|-------|-----------|----------|
| BL-12 | Export/import data | Fitur ekspor data berita dan agenda | 3 hari |
| BL-13 | Notifikasi jadwal shalat | Notifikasi jadwal shalat harian | 2 hari |
| BL-14 | Widget jadwal shalat | Widget untuk dipasang di situs lain | 2 hari |
| BL-15 | Laporan keuangan | Laporan bulanan dan tahunan (kas masjid) | 3 hari |

## Backlog Fitur Kas Masjid (Baru)

| ID | Tugas | Deskripsi | Estimasi |
|----|-------|-----------|----------|
| BL-16 | Database design kas | Desain tabel transaksi kas, saldo, kategori | 2 hari |
| BL-17 | Backend API kas | Endpoint untuk CRUD transaksi kas | 4 hari |
| BL-18 | Admin dashboard kas | Halaman admin untuk manajemen kas | 5 hari |
| BL-19 | Public cash dashboard | Halaman publik untuk menampilkan saldo kas | 3 hari |
| BL-20 | Audit trail kas | Catat semua perubahan transaksi | 3 hari |

## Total Estimasi Backlog

| Prioritas | Jumlah Tugas | Estimasi Total |
|-----------|-------------|----------------|
| Tinggi | 5 | 9 hari |
| Sedang | 6 | 10.5 hari |
| Rendah | 4 | 10 hari |
| Kas Masjid | 5 | 17 hari |
| **Total** | **20** | **46.5 hari** |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0