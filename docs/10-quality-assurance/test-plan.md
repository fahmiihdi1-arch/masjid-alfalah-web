# Test Plan — Rencana Pengujian

## Ringkasan

Dokumen ini menyusun rencana pengujian untuk Website Profil Masjid Al-Falah Baluwarti berdasarkan fitur yang telah diimplementasikan.

## Cakupan Pengujian

Pengujian mencakup:

1. **Backend API:** Semua endpoint publik dan admin.
2. **Frontend:** Semua halaman publik dan admin.
3. **Integrasi:** Komunikasi frontend ↔ backend.
4. **Keamanan:** Autentikasi dan otorisasi admin.
5. **Fitur khusus:** Jadwal shalat dengan fallback.

## Jadwal Pengujian (Rencana)

| Fase | Aktivitas | Waktu Estimasi | Tanggung Jawab |
|------|-----------|----------------|----------------|
| Fase 1 | Pengujian backend API (endpoint publik) | 2 hari | Backend Developer |
| Fase 2 | Pengujian backend API (endpoint admin) | 2 hari | Backend Developer |
| Fase 3 | Pengujian frontend halaman publik | 2 hari | Frontend Developer |
| Fase 4 | Pengujian frontend halaman admin | 2 hari | Frontend Developer |
| Fase 5 | Pengujian integrasi end-to-end | 3 hari | QA Engineer |
| Fase 6 | Pengujian keamanan | 2 hari | Security Engineer |
| Fase 7 | User Acceptance Testing (UAT) dengan pengurus masjid | 3 hari | Pengurus Masjid + QA |

## Daftar Kasus Pengujian Utama

### Modul Jadwal Shalat

| ID | Kasus | Input | Expected |
|----|-------|-------|----------|
| JT-01 | Jadwal shalat hari ini (API berhasil) | `GET /api/jadwal-shalat/` | 200 OK, data jadwal lengkap |
| JT-02 | Jadwal shalat tanggal tertentu | `GET /api/jadwal-shalat/?tanggal=2026-12-31` | 200 OK, data untuk tanggal tersebut |
| JT-03 | Format tanggal salah | `GET /api/jadwal-shalat/?tanggal=invalid` | 400 Bad Request |
| JT-04 | Fallback perhitungan lokal | (Simulasi API gagal) | 200 OK, `sumber: "kalkulasi_lokal"` |

### Modul Berita

| ID | Kasus | Input | Expected |
|----|-------|-------|----------|
| BN-01 | Daftar berita diterbitkan | `GET /api/berita/` | 200 OK, hanya berita `terbit` |
| BN-02 | Berita draf tidak tampil | `GET /api/berita/` | Berita `draf` tidak dalam hasil |
| BN-03 | Detail berita | `GET /api/berita/{slug}/` | 200 OK, isi lengkap |
| BN-04 | Berita tidak ditemukan | `GET /api/berita/salah-slug/` | 404 Not Found |
| BN-05 | Pencarian berita | `GET /api/berita/?search=kajian` | 200 OK, hasil pencarian |

### Modul Admin

| ID | Kasus | Input | Expected |
|----|-------|-------|----------|
| AD-01 | Login berhasil | `POST /api/auth/token/` | 200 OK, token |
| AD-02 | Login gagal | `POST /api/auth/token/` (salah) | 401 Unauthorized |
| AD-03 | Akses admin tanpa token | `GET /api/kelola/berita/` | 401 Unauthorized |
| AD-04 | Buat berita baru | `POST /api/kelola/berita/` | 201 Created |
| AD-05 | Ubah berita | `PATCH /api/kelola/berita/{slug}/` | 200 OK |
| AD-06 | Hapus berita | `DELETE /api/kelola/berita/{slug}/` | 204 No Content |
| AD-07 | Akses admin sebagai non-staff | `GET /api/kelola/berita/` | 403 Forbidden |

### Modul Kontak

| ID | Kasus | Input | Expected |
|----|-------|-------|----------|
| CT-01 | Kirim pesan valid | `POST /api/pesan/` | 201 Created |
| CT-02 | Pesan terlalu pendek | `POST /api/pesan/` (pesan < 20 char) | 400 Bad Request |
| CT-03 | Throttling | > 100 request/jam | 429 Too Many Requests |

## Kriteria Kelulusan (Exit Criteria)

1. Semua kasus pengujian utama (tabel di atas) harus lulus.
2. Tidak ada bug kritis yang belum diperbaiki.
3. Jadwal shalat selalu menampilkan respons (tidak pernah error total).
4. Admin dapat login dan mengakses semua modul admin.
5. Dokumentasi pengujian tersedia untuk referensi masa depan.

## Tanggung Jawab

| Peran | Tanggung Jawab |
|-------|---------------|
| Backend Developer | Menulis dan menjalankan pengujian backend API |
| Frontend Developer | Menulis dan menjalankan pengujian frontend |
| QA Engineer | Pengujian integrasi dan end-to-end |
| Security Engineer | Pengujian keamanan dan kerentanan |
| Pengurus Masjid | User Acceptance Testing (UAT) |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0