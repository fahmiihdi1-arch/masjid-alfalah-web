# API Overview — Gambaran REST API

## Ringkasan

Backend Django menyediakan REST API menggunakan **Django REST Framework** dengan dokumentasi otomatis melalui **drf-spectacular** (OpenAPI / Swagger).

API dibagi menjadi tiga kelompok:

1. **Endpoint Publik:** Akses baca untuk data publik (profil, berita, agenda, jadwal salat, dll.) dan write untuk pesan kontak.
2. **Endpoint Admin:** Akses CRUD untuk pengurus yang terautentikasi (memerlukan JWT + status staff).
3. **Endpoint Autentikasi:** Mendapatkan dan refresh token JWT.

## Base URL

| Lingkungan | Base URL |
|------------|----------|
| Development (lokal) | `http://127.0.0.1:8000/api` |
| Production (PythonAnywhere) | `https://alfalah.pythonanywhere.com/api` |

Frontend menggunakan `NEXT_PUBLIC_API_URL` untuk menentukan base URL. Di sisi server (SSR), frontend menggunakan `API_INTERNAL_URL`.

## Autentikasi

API menggunakan **JWT (JSON Web Token)** melalui Django REST Framework SimpleJWT.

| Endpoint | Method | Deskripsi | Autentikasi |
|----------|--------|-----------|-------------|
| `/api/auth/token/` | POST | Mendapatkan access dan refresh token | Tidak |
| `/api/auth/token/refresh/` | POST | Refresh access token menggunakan refresh token | Tidak |

Setelah login, token disimpan di `sessionStorage` frontend dan dikirim dalam header `Authorization: Bearer <access_token>` untuk setiap request ke endpoint admin.

## Endpoint Publik (Tanpa Autentikasi)

| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/profil/` | GET | Data profil organisasi (satu objek) |
| `/api/pengurus/` | GET | Daftar pengurus masjid |
| `/api/layanan/` | GET | Daftar program dan layanan |
| `/api/berita/` | GET | Daftar berita yang diterbitkan (dengan paginasi dan pencarian) |
| `/api/berita/{slug}/` | GET | Detail berita berdasarkan slug |
| `/api/agenda/` | GET | Daftar agenda kegiatan (dengan filter waktu) |
| `/api/tautan/` | GET | Daftar tautan terkait |
| `/api/pesan/` | POST | Kirim pesan kontak baru |
| `/api/jadwal-shalat/` | GET | Jadwal shalat harian (dengan fallback lokal) |
| `/api/khgt/` | GET | Kalender Hijriyah/Gregorian |
| `/api/whatsapp/` | GET | Data kontak WhatsApp sekretariat |
| `/api/profil-masjid/` | GET | Profil masjid dari Supabase |
| `/api/berita-supabase/` | GET | Berita dari Supabase |
| `/api/agenda-supabase/` | GET | Agenda dari Supabase |
| `/api/program/` | GET | Program dari Supabase |
| `/api/pesan-jamaah/` | GET | Pesan jamaah dari Supabase (hanya staff) |

## Endpoint Admin (Memerlukan Autentikasi Staff)

| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/kelola/berita/` | GET, POST | Daftar dan buat berita |
| `/api/kelola/berita/{slug}/` | GET, PATCH, DELETE | Detail, ubah, hapus berita |
| `/api/kelola/agenda/` | GET, POST | Daftar dan buat agenda |
| `/api/kelola/agenda/{id}/` | GET, PATCH, DELETE | Detail, ubah, hapus agenda |
| `/api/kelola/pesan/` | GET | Daftar pesan masuk |
| `/api/kelola/pesan/{id}/tandai-dibaca/` | POST | Tandai pesan sudah dibaca |

## Dokumentasi API Otomatis

| Endpoint | Deskripsi |
|----------|-----------|
| `/api/schema/` | OpenAPI schema (JSON) |
| `/api/docs/` | Swagger UI (visualisasi API) |

## Format Respons

Semua respons API dalam format JSON. Contoh respons berhasil:

```json
{
  "id": 1,
  "nama": "Pengurus Contoh",
  "jabatan": "Ketua",
  "periode": "2022–2027",
  "foto": null,
  "urutan": 0
}
```

Contoh respons error:

```json
{
  "detail": "Invalid token."
}
```

with HTTP status code 401.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0