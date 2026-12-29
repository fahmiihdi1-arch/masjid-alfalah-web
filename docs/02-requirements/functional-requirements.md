# Functional Requirements — Kebutuhan Fungsional

Dokumen ini mencantumkan semua kebutuhan fungsional yang telah diimplementasikan dan direncanakan untuk Website Profil Masjid Al-Falah Baluwarti, dengan status aktual berdasarkan audit repository.

## Daftar Kebutuhan Fungsional

### Modul Umum & Publik

| ID | Kebutuhan | Deskripsi | Prioritas | Status | Lokasi Implementasi |
|----|-----------|-----------|-----------|--------|---------------------|
| FR-001 | Halaman Beranda | Menampilkan hero slideshow, statistik, fitur program, berita terbaru, dan agenda terdekat. | Tinggi | IMPLEMENTED | `frontend/app/page.js` |
| FR-002 | Halaman Profil | Menampilkan sejarah, visi, misi, struktur pengurus, dan kontak masjid. | Tinggi | IMPLEMENTED | `frontend/app/profil/page.js` |
| FR-003 | Program & Layanan | Menampilkan daftar program dan layanan masjid dari API. | Tinggi | IMPLEMENTED | `frontend/app/layanan/page.js` |
| FR-004 | Daftar Berita | Menampilkan berita yang diterbitkan dengan pencarian dan paginasi. | Tinggi | IMPLEMENTED | `frontend/app/berita/page.js` |
| FR-005 | Detail Berita | Menampilkan konten lengkap berita berdasarkan slug. | Tinggi | IMPLEMENTED | `frontend/app/berita/[slug]/page.js` |
| FR-006 | Agenda Kegiatan | Menampilkan jadwal kegiatan masjid. | Tinggi | IMPLEMENTED | `frontend/app/agenda/page.js` |
| FR-007 | Formulir Kontak | Pengunjung mengirim pesan (nama, email, subjek, pesan) ke backend. | Tinggi | IMPLEMENTED | `frontend/app/kontak/page.js` |
| FR-008 | Jadwal Salat | Menampilkan 5 waktu shalat harian berdasarkan lokasi masjid. | Tinggi | IMPLEMENTED | `frontend/components/BarisJadwalKhgt.jsx` |
| FR-009 | Kalender KHGT | Menampilkan tanggal hijriyah bersama tanggal masehi. | Tinggi | IMPLEMENTED | `frontend/components/BarisJadwalKhgt.jsx` |
| FR-010 | Widget WhatsApp | Tombol WhatsApp mengambang dan tautan kontak sekretariat. | Tinggi | IMPLEMENTED | `frontend/components/WidgetWhatsAppMengambang.jsx` |

### Modul Admin Dashboard

| ID | Kebutuhan | Deskripsi | Prioritas | Status | Lokasi Implementasi |
|----|-----------|-----------|-----------|--------|---------------------|
| FR-011 | Login Admin | Pengurus login dengan username dan password, token JWT disimpan di sessionStorage. | Tinggi | IMPLEMENTED | `frontend/app/kelola/login/page.js`, `frontend/lib/auth.js` |
| FR-012 | Kelola Berita | Admin dapat membuat, mengedit, menghapus berita, dan mengubah status publikasi. | Tinggi | IMPLEMENTED | `frontend/app/kelola/berita/page.js` |
| FR-013 | Kelola Agenda | Admin dapat menambah, mengubah, menghapus jadwal kegiatan. | Tinggi | IMPLEMENTED | `frontend/app/kelola/agenda/page.js` |
| FR-014 | Kelola Pesan | Admin dapat melihat daftar pesan masuk dan menandai sudah dibaca. | Tinggi | IMPLEMENTED | `frontend/app/kelola/pesan/page.js` |
| FR-015 | Logout Admin | Admin dapat keluar dari session dan menghapus token. | Tinggi | IMPLEMENTED | `frontend/app/kelola/page.js` |

### Modul API Backend

| ID | Kebutuhan | Deskripsi | Prioritas | Status | Lokasi Implementasi |
|----|-----------|-----------|-----------|--------|---------------------|
| FR-016 | API Publik | Endpoint read-only untuk profil, pengurus, layanan, berita, agenda, tautan. | Tinggi | IMPLEMENTED | `backend/portal/views.py`, `backend/portal/urls.py` |
| API Publik | API Jadwal Salat & KHGT | Endpoint untuk jadwal shalat dan kalender hijriyah dengan fallback lokal. | Tinggi | IMPLEMENTED | `backend/portal/api_ibadah.py` |
| API Publik | API WhatsApp | Endpoint untuk menyediakan data kontak WhatsApp sekretariat. | Tinggi | IMPLEMENTED | `backend/portal/api_ibadah.py` |
| API Admin | API Kelola Berita/Agenda/Pesan | Endpoint CRUD untuk admin dengan autentikasi staff. | Tinggi | IMPLEMENTED | `backend/portal/views.py` |
| API Auth | Endpoint Token JWT | Mendapatkan dan refresh access/refresh token. | Tinggi | IMPLEMENTED | `backend/config/urls.py` |
| API Docs | Dokumentasi Otomatis | Swagger UI dan OpenAPI schema via drf-spectacular. | Sedang | IMPLEMENTED | `backend/config/urls.py` |

### Modul Fitur Kas Masjid (PROPOSED — Belum Diimplementasikan)

| ID | Kebutuhan | Deskripsi | Prioritas | Status |
|----|-----------|-----------|-----------|--------|
| FR-017 | Dashboard Kas Publik | Menampilkan saldo kas terkini, total pemasukan, pengeluaran, dan riwayat transaksi. | Sedang | NOT IMPLEMENTED |
| FR-018 | Input Transaksi Admin | Admin mencatat pemasukan dan pengeluaran kas dengan kategori, nominal, tanggal, deskripsi. | Sedang | NOT IMPLEMENTED |
| FR-019 | Laporan Keuangan | Laporan bulanan dan tahunan dengan opsi export. | Rendah | NOT IMPLEMENTED |
| FR-020 | Audit Trail | Setiap perubahan transaksi dapat ditelusuri (who, what, when). | Sedang | NOT IMPLEMENTED |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0