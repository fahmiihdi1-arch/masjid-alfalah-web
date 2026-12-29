# Security Guidelines — Pedoman Keamanan

Dokumen ini memberikan pedoman keamanan untuk tim pengembang dan administrator Website Profil Masjid Al-Falah Baluwarti.

## 1. Pengelolaan Environment Variables

| Aturan | Deskripsi |
|--------|-----------|
| Jangan commit `.env` | Pastikan file `.env` ada di `.gitignore` dan tidak di-commit ke repository |
| Jangan cetak secret | Jangan mencetak `DJANGO_SECRET_KEY`, password, atau API key ke log atau dokumentasi |
| Gunakan secret management produksi | Di produksi, gunakan variabel environment dari platform hosting (bukan file `.env`) |
| Rotasi kunci | Ganti `DJANGO_SECRET_KEY` secara berkala, terutama jika terjadi kecurigaan kebocoran |

## 2. Autentikasi dan Token

| Aturan | Deskripsi |
|--------|-----------|
| Simpan token di sessionStorage | Token JWT disimpan di sessionStorage (bukan localStorage) |
| Jangan share token | Jangan membagikan token JWT kepada siapa pun |
| Logout saat selesai | Admin harus logout setelah selesai mengelola konten |
| Perhatikan expiry | Access token berlaku 30 menit, refresh token 1 hari |

## 3. Akses Admin

| Aturan | Deskripsi |
|--------|-----------|
| Hanya staff yang dapat akses admin | Endpoint `/api/kelola/*` hanya untuk user dengan `is_staff = True` |
| Jangan bagikan kredensial admin | Username dan password admin bersifat pribadi |
| Gunakan password kuat | Password admin harus cukup kompleks |
| Monitoring aktivitas admin | Perhatikan aktivitas login dan perubahan data |

## 4. Pengembangan Kode

| Aturan | Deskripsi |
|--------|-----------|
| Validasi input | Selalu validasi input pengguna di backend (serializer) |
| Sanitasi output | Bersihkan output sebelum ditampilkan di frontend untuk mencegah XSS |
| Gunakan Django ORM | Hindari raw SQL untuk mencegah SQL injection |
| Jangan hardcode secret | Semua secret harus melalui environment variable |
| Update dependensi | Perbarui dependensi Python dan Node.js secara berkala |

## 5. Deployment dan Produksi

| Aturan | Deskripsi |
|--------|-----------|
| Set `DEBUG = False` | Pastikan mode debug dimatikan di produksi |
| Konfigurasi `ALLOWED_HOSTS` | Batasi host yang diizinkan di produksi |
| Gunakan HTTPS | Pastikan semua komunikasi menggunakan HTTPS |
| Gunakan Gunicorn | Untuk server produksi backend |
| Backup database | Lakukan backup database PostgreSQL secara berkala |

## 6. Tanggap Insiden

Jika terjadi kecurigaan kebocoran keamanan:

1. Segera ganti `DJANGO_SECRET_KEY`.
2. Ganti password admin yang terpapar.
3. Revoke semua session aktif (hapus token di database atau ganti secret key).
4. Periksa log server untuk aktivitas mencurigakan.
5. Laporkan kepada pengurus masjid dan tim pengembang.

## 6. Checklist Keamanan Sebelum Produksi

- [ ] `DJANGO_SECRET_KEY` diatur melalui environment variable
- [ ] `DEBUG = False`
- [ ] `ALLOWED_HOSTS` dikonfigurasi untuk domain produksi
- [ ] `.env` tidak di-commit ke git
- [ ] HTTPS diaktifkan
- [ ] CORS hanya mengizinkan origin yang diperlukan
- [ ] Throttling aktif pada endpoint sensitif
- [ ] Backup database tersedia

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0