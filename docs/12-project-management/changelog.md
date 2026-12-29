# Changelog — Catatan Perubahan

Semua perubahan yang relevan terhadap Website Profil Masjid Al-Falah Baluwarti akan didokumentasikan dalam file ini.

Format ini mengikuti [Conventional Commits](https://www.conventionalcommits.org/).

## [1.0.0] - 29 Desember 2026

### Ditambahkan

- Website profil masjid dengan Next.js 16 dan Django 6.1.4
- Halaman beranda dengan hero slideshow, statistik, fitur, berita, dan agenda
- Halaman profil masjid (sejarah, visi, misi, struktur pengurus)
- Halaman program & layanan
- Halaman berita dengan pencarian dan paginasi
- Halaman detail berita
- Halaman agenda kegiatan
- Halaman kontak dengan formulir pengiriman pesan
- Jadwal shalat 5 waktu dengan fallback perhitungan lokal
- Kalender Hijriyah (KHGT)
- Widget WhatsApp mengambang dan tautan WhatsApp
- Dashboard admin untuk kelola berita, agenda, dan pesan masuk
- Autentikasi admin dengan JWT (login/logout)
- REST API dengan Django REST Framework
- Dokumentasi API otomatis (drf-spectacular / Swagger)
- Docker Compose untuk orkestrasi layanan

### Diperbaiki

- `DJANGO_SECRET_KEY` ditambahkan ke `backend/.env` untuk memperbaiki error `ImproperlyConfigured`
- Migrasi database dibuat untuk aplikasi `portal`
- Superuser admin dibuat

### Di Luar Cakupan (Belum Diimplementasikan)

- Sistem Informasi Kas Masjid (pemasukan, pengeluaran, saldo, laporan)
- Manajemen user admin melalui dashboard
- Role-based access control yang granular
- Audit log
- Rate limiting pada endpoint login
- Sanitasi output untuk pencegahan XSS

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0