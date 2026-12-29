# Testing Strategy — Strategi Pengujian

## Ringkasan

Dokumen ini menjelaskan strategi pengujian untuk Website Profil Masjid Al-Falah Baluwarti. Saat ini, **belum ada suit pengujian terautomasi** yang diimplementasikan dalam repository. Dokumen ini merupakan rencana pengujian yang direkomendasikan.

## Tipe Pengujian

| Tipe | Deskripsi | Status | Alat yang Disarankan |
|------|-----------|--------|----------------------|
| Unit Testing | Pengujian fungsi dan method terkecil (misal perhitungan jadwal shalat) | BELUM | Django TestCase, pytest, Jest |
| Integration Testing | Pengujian integrasi antara komponen (misal frontend ↔ backend API) | BELUM | Django TestClient, React Testing Library |
| API Testing | Pengujian endpoint REST API (status code, respons, validasi) | BELUM | drf-spectacular client, Postman, pytest |
| Frontend Testing | Pengujian komponen React dan halaman Next.js | BELUM | Jest, React Testing Library, Playwright |
| Authentication Testing | Pengujian login, logout, dan validasi token JWT | BELUM | Django TestCase, Playwright |
| Authorization Testing | Pengujian akses admin (staff vs non-staff) | BELUM | Django TestCase, Playwright |
| Database Testing | Pengujian integritas data dan migrasi | BELUM | Django TestCase |
| End-to-End Testing | Pengujian alur lengkap dari pengguna | BELUM | Playwright, Cypress |
| Security Testing | Pengujian kerentanan keamanan | BELUM | OWASP ZAP, manual review |

## Lingkungan Pengujian

| Lingkungan | Deskripsi |
|------------|-----------|
| Development | Lokal menggunakan `db.sqlite3` (SQLite) |
| Staging | Mirip produksi, menggunakan database test |
| Production | Database PostgreSQL (Supabase) sebenarnya |

## Skenario Pengujian Prioritas

### Backend (Django)

| ID | Skenario | Endpoint | Expected Result |
|----|----------|----------|-----------------|
| BE-01 | Mendapatkan profil publik | `GET /api/profil/` | 200 OK, data profil |
| BE-02 | Daftar berita diterbitkan | `GET /api/berita/` | 200 OK, hanya berita `terbit` |
| BE-03 | Berita draf tidak tampil publik | `GET /api/berita/` | Berita `draf` tidak dalam respons |
| BE-04 | Jadwal shalat fallback | `GET /api/jadwal-shalat/` | 200 OK, data jadwal (dari API atau lokal) |
| BE-05 | Login admin berhasil | `POST /api/auth/token/` | 200 OK, access + refresh token |
| BE-06 | Login admin gagal | `POST /api/auth/token/` | 401, error kredensial |
| BE-07 | Akses admin tanpa token | `GET /api/kelola/berita/` | 401 Unauthorized |
| BE-08 | Akses admin sebagai staff | `GET /api/kelola/berita/` | 200 OK, data berita termasuk draf |
| BE-09 | Kirim pesan kontak | `POST /api/pesan/` | 201 Created, pesan tersimpan |
| BE-10 | Pesan kontak terlalu pendek | `POST /api/pesan/` | 400 Bad Request, validasi gagal |

### Frontend (Next.js)

| ID | Skenario | Halaman | Expected Result |
|----|----------|---------|-----------------|
| FE-01 | Halaman beranda dimuat | `/` | 200 OK, hero dan konten ditampilkan |
| FE-02 | Halaman profil dimuat | `/profil` | 200 OK, data profil dan pengurus |
| FE-03 | Detail berita dimuat | `/berita/[slug]` | 200 OK, isi berita lengkap |
| FE-04 | Berita tidak ditemukan | `/berita/slug-tidak-ada` | 404 not found |
| FE-05 | Login admin | `/kelola/login` | Berhasil login, redirect ke `/kelola/` |
| FE-06 | Kontak formulir berhasil | `/kontak` | Pesan sukses ditampilkan |
| FE-07 | Admin tambah berita | `/kelola/berita` | Berita baru muncul dalam daftar |

## Pengujian Jadwal Shalat (Khusus)

Karena fitur jadwal shalat memiliki fallback kompleks, pengujian harus mencakup:

1. **API eksternal berhasil:** Mock respons API KHGT, verifikasi data dikembalikan dengan `sumber: "khgt_api"`.
2. **API eksternal gagal:** Simulasi error API, verifikasi fallback ke perhitungan lokal dengan `sumber: "kalkulasi_lokal"`.
3. **Kedua gagal:** Frontend menampilkan nilai fallback statis.
4. **Cache:** Verifikasi data dikembalikan dari cache pada panggilan kedua dalam 1 jam.

## Kriteria Kelulusan Pengujian

| Kriteria | Nilai Ambang |
|----------|--------------|
| Semua endpoint publik mengembalikan 200 OK | 100% |
| Semua endpoint admin tanpa token mengembalikan 401 | 100% |
| Validasi input berfungsi (misal pesan < 20 karakter) | 100% |
| Jadwal shalat selalu memiliki respons (tidak pernah error total) | 100% |
| Halaman publik dapat diakses tanpa login | 100% |

## Alat dan Framework yang Direkomendasikan

| Layer | Alat |
|-------|------|
| Backend Testing | Django TestCase, pytest-django |
| API Testing | drf-spectacular (untuk validasi schema), pytest |
| Frontend Testing | Jest, React Testing Library |
| E2E Testing | Playwright |
| Security Testing | OWASP ZAP, manual penetration testing |
| Coverage | coverage.py (backend), Jest coverage (frontend) |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0  
**Catatan:** Belum ada pengujian yang telah dijalankan. Semua status di atas adalah rencana, bukan hasil pengujian aktual.