# Quality Standards — Standar Kualitas

Dokumen ini mencantumkan standar kualitas untuk Website Profil Masjid Al-Falah Baluwarti berdasarkan model kualitas perangkat lunak ISO/IEC 25010 sebagai referensi.

## Karakteristik Kualitas (ISO/IEC 25010)

| Karakteristik | Sub-karakteristik | Standar | Status | Keterangan |
|---------------|-------------------|---------|--------|------------|
| Fungsionalitas | Kelengkapan fungsi | Semua fitur utama (jadwal salat, berita, agenda, admin) berfungsi | IMPLEMENTED | Berdasarkan audit repository |
| | Korektur | Fungsi berjalan sesuai spesifikasi | NEEDS VERIFICATION | Belum ada pengujian formal |
| Keandalan | Tersedia | Website dapat diakses kapan saja | NEEDS VERIFICATION | Belum ada monitoring uptime |
| | Tingkat kegagalan | Sistem tidak crash saat penggunaan normal | NEEDS VERIFICATION | Belum ada pengujian beban |
| Keamanan | Autentikasi | JWT untuk admin, sessionStorage | IMPLEMENTED | `IsStaffUser`, SimpleJWT |
| | Otorisasi | Hanya staff yang mengakses admin | IMPLEMENTED | `IsStaffUser` permission |
| | Konfidensialitas | Data sensitif tidak tersedia publik | PARTIAL | File media tidak dilindungi |
| Efisiensi | Waktu respons | Halaman muat < 3 detik | NEEDS VERIFICATION | Belum ada pengujian kinerja |
| | Penggunaan resource | Backend efisien dengan cache jadwal shalat | IMPLEMENTED | Cache 1 jam untuk jadwal & KHGT |
| Kemudahan Penggunaan | Pengertaian | Antarmuka intuitif untuk masyarakat umum | IMPLEMENTED | Desain sederhana, navigasi jelas |
| | Kesesuaian pengguna | Antarmuka dalam bahasa Indonesia | IMPLEMENTED | Semua teks dalam Bahasa Indonesia |
| Kompatibilitas | Browser | Chrome, Firefox, Safari, Edge | IMPLEMENTED | Next.js 16 kompatibel browser modern |
| | Perangkat | Desktop, tablet, mobile | PARTIAL | CSS responsif, belum diuji semua perangkat |
| Memelihara | Modularitas | Komponen terpisah (Header, Footer, Card, dll.) | PARTIAL | Komponen dalam satu folder, belum ada sub-folder |
| | Analisis | Kode mudah dipahami | PARTIAL | Ada komentar dalam bahasa Indonesia |
| | Modifikasi | Mudah menambah fitur baru | PARTIAL | Arsitektur terpisah frontend/backend |
| Keamanan Informasi | Integritas | Data tidak berubah tanpa izin | PARTIAL | Tidak ada audit log |
| | Non-repudiasi | Tindakan dapat ditelusuri | BELUM | Tidak ada audit log |

## Standar Penulisan Kode

### Python (Backend)

| Standar | Deskripsi |
|---------|-----------|
| PEP 8 | Gaya penulisan kode Python |
| Komentar dalam Bahasa Indonesia | Komentar dan docstring dalam Bahasa Indonesia |
| Nama variabel deskriptif | Gunakan nama yang bermakna (misal `jadwal_shalat_api`, bukan `jsa`) |
| Docstring | Setiap fungsi dan kelas memiliki docstring |

### JavaScript/React (Frontend)

| Standar | Deskripsi |
|---------|-----------|
| ES6+ | Gunakan fitur modern JavaScript |
| JSX | Gunakan JSX untuk komponen React |
| `"use client"` | Tandai komponen yang memerlukan interaktivitas |
| Komentar dalam Bahasa Indonesia | Komentar dalam Bahasa Indonesia |
| Fungsi deskriptif | Gunakan nama fungsi yang bermakna (misal `ambilApi`, `loginPengurus`) |

## Standar Dokumentasi

| Standar | Deskripsi |
|---------|-----------|
| Bahasa Indonesia | Dokumentasi dalam Bahasa Indonesia teknis |
| Mermaid Diagram | Diagram menggunakan Mermaid untuk visualisasi |
| Markdown | File dokumentasi dalam format Markdown |
| Tanggal pembaruan | Setiap dokumen mencantumkan tanggal pembuatan |
| Versi | Setiap dokumen memiliki nomor versi |

## Standar Commit (Conventional Commits)

Jika tim mengadopsi conventional commits, formatnya:

```
<type>: <deskripsi>

Contoh:
feat: tambah halaman profil masjid
fix: perbaiki validasi pesan kontak
docs: perbarui dokumentasi API
```

Tipe yang disarankan:
- `feat`: Fitur baru
- `fix`: Perbaikan bug
- `docs`: Dokumentasi
- `style`: Perubahan formatting
- `refactor`: Refactoring kode
- `test`: Menambah pengujian
- `chore`: Tugas pemeliharaan

## Standar API

| Standar | Deskripsi |
|---------|-----------|
| REST | Mengikuti prinsip REST (resource-oriented URL) |
| JSON | Semua respons dalam format JSON |
| HTTP Status Code | Menggunakan status code yang sesuai (200, 201, 400, 401, 403, 404, 429) |
| Versioning | API tidak versi saat ini (v1 implisit) |
| Dokumentasi | OpenAPI/Swagger melalui drf-spectacular |

## Standar Keamanan

| Standar | Deskripsi |
|---------|-----------|
| OWASP Top 10 | Referensi untuk pencegahan ancaman umum |
| JWT | Autentikasi token untuk admin |
| CSRF Protection | Perlindungan terhadap Cross-Site Request Forgery |
| CORS | Konfigurasi origin yang diizinkan |
| Environment Variable | Secret disimpan di `.env`, tidak di-hardcode |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0