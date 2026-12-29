# Development Roadmap — Roadmap Pengembangan

Dokumen ini menyusun roadmap pengembangan Website Profil Masjid Al-Falah Baluwarti berdasarkan hasil audit repository dan status implementasi saat ini.

## Fase 1: Existing System Stabilization (Stabilisasi Sistem Existens)

Menyelesaikan implementasi yang masih parsial dan memastikan integrasi antar komponen.

| Tugas | Deskripsi | Prioritas | Status |
|-------|-----------|-----------|--------|
| Verifikasi integrasi frontend-backend | Pastikan semua halaman publik dapat mengambil data dari API | Tinggi | Belum diverifikasi |
| Perbaiki `wsgi.py` hardcoded path | Path `/home/alfalah/...` perlu disesuaikan untuk produksi | Tinggi | Belum |
| Verifikasi konfigurasi Supabase | Pastikan koneksi ke database Supabase berjalan | Tinggi | Belum diverifikasi |
| Perbaiki `.env` (DJANGO_SECRET_KEY) | Pastikan secret key diatur di semua lingkungan | Tinggi | Selesai (development) |
| Verifikasi fitur jadwal shalat | Pastikan fallback perhitungan lokal berfungsi | Tinggi | Belum diverifikasi |
| Perbaiki validasi judul berita | Pesan error "minimal 1 karakter" tidak sesuai dengan validasi 5 karakter | Sedang | Belum |

## Fase 2: Admin Management Improvement (Peningkatan Manajemen Admin)

| Tugas | Deskripsi | Prioritas | Status |
|-------|-----------|-----------|--------|
| Manajemen user admin | Tambah fitur untuk mengelola admin melalui dashboard | Sedang | Belum |
| Role-based access control | Tambah level akses yang lebih granular (misal editor, viewer) | Rendah | Belum |
| Audit log admin | Catat siapa, kapan, dan mengubah apa | Sedang | Belum |
| Export/import data | Fitur ekspor data berita dan agenda | Rendah | Belum |
| UX admin improvements | Perbaiki antarmuka admin untuk lebih ramah pengguna | Sedang | Belum |

## Fase 3: Prayer Schedule Improvement (Peningkatan Jadwal Shalat)

| Tugas | Deskripsi | Prioritas | Status |
|-------|-----------|-----------|--------|
| Verifikasi akurasi lokasi | Pastikan koordinat Surakarta benar | Tinggi | Belum |
| Integrasi API resmi | Integrasi dengan API jadwal shalat resmi pemerintah | Sedang | Belum |
| Notifikasi jadwal | Notifikasi jadwal shalat harian | Rendah | Belum |
| Widget jadwal | Widget jadwal shalat untuk dipasang di situs lain | Rendah | Belum |

## Fase 4: Mosque Cash Management (Sistem Informasi Kas Masjid)

Fitur baru yang belum diimplementasikan. Detail spesifikasi ada di `docs/08-features/mosque-cash-management.md`.

| Tugas | Deskripsi | Prioritas | Status |
|-------|-----------|-----------|--------|
| Database design | Desain tabel transaksi kas, saldo, kategori | Tinggi | Belum |
| Backend API | Endpoint untuk CRUD transaksi kas | Tinggi | Belum |
| Admin dashboard | Halaman admin untuk manajemen kas | Tinggi | Belum |
| Public cash dashboard | Halaman publik untuk menampilkan saldo kas | Tinggi | Belum |
| Financial reports | Laporan bulanan dan tahunan | Sedang | Belum |
| Audit trail | Catat semua perubahan transaksi | Sedang | Belum |
| Export laporan | Export ke PDF/Excel | Rendah | Belum |

## Fase 5: Quality Assurance & Deployment (Pengujian dan Deployment)

| Tugas | Deskripsi | Prioritas | Status |
|-------|-----------|-----------|--------|
| Unit testing | Tulis pengujian untuk backend dan frontend | Tinggi | Belum |
| Integration testing | Pengujian integrasi antar komponen | Tinggi | Belum |
| Security audit | Audit keamanan menyeluruh | Tinggi | Belum |
| Performance optimization | Optimasi kinerja halaman dan API | Sedang | Belum |
| Production deployment | Deploy ke produksi | Tinggi | Belum |
| Monitoring setup | Setup pemantauan uptime dan error | Sedang | Belum |

## Timeline Estimasi

```
Fase 1 (Stabilisasi):    [████████░░░░░░░░░░░░] 4-6 minggu
Fase 2 (Admin):          [████░░░░░░░░░░░░░░░░] 3-4 minggu
Fase 3 (Jadwal Shalat):  [██░░░░░░░░░░░░░░░░░] 2-3 minggu
Fase 4 (Kas Masjid):     [░░░░░░░░░░░░░░░░░] 6-8 minggu
Fase 5 (QA & Deploy):    [░░░░░░░░░░░░░░░░░] 4-6 minggu
```

Total estimasi: 19-27 minggu (sekitar 4-6 bulan)

## Prioritas Singkat (Next 30 Days)

1. Verifikasi integrasi frontend-backend (Fase 1)
2. Perbaiki konfigurasi produksi (`wsgi.py`, `ALLOWED_HOSTS`) (Fase 1)
3. Verifikasi database Supabase (Fase 1)
4. Mulai desain database kas masjid (Fase 4)

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0