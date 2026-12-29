# Endpoints — Daftar Lengkap Endpoint API

Dokumen ini mencantumkan semua endpoint REST API yang ditemukan dalam implementasi backend Django, dengan detail HTTP method, URL, dan autentikasi yang diperlukan.

## Kelompok 1: Autentikasi

| # | Method | Endpoint | Deskripsi | Auth |
|---|--------|----------|-----------|------|
| A1 | POST | `/api/auth/token/` | Mendapatkan access dan refresh token | Tidak |
| A2 | POST | `/api/auth/token/refresh/` | Refresh access token (rotasi refresh token) | Tidak |
| A3 | GET | `/api/auth/me/` | Identitas pengguna yang login | Bearer |
| A4 | POST | `/api/auth/logout/` | Logout dan blacklist refresh token | Bearer |

## Kelompok 2: API Publik (Read-Only)

| # | Method | Endpoint | Deskripsi | Auth |
|---|--------|----------|-----------|------|
| P1 | GET | `/api/profil/` | Data profil organisasi (satu objek) | Tidak |
| P2 | GET | `/api/pengurus/` | Daftar pengurus masjid | Tidak |
| P3 | GET | `/api/layanan/` | Daftar program dan layanan | Tidak |
| P3a | GET | `/api/layanan/{slug}/` | Detail layanan | Tidak |
| P4 | GET | `/api/berita/` | Daftar berita diterbitkan (paginasi, `?search=`) | Tidak |
| P5 | GET | `/api/berita/{slug}/` | Detail berita berdasarkan slug | Tidak |
| P6 | GET | `/api/agenda/` | Daftar agenda kegiatan (`?waktu=akan-datang\|selesai\|semua`) | Tidak |
| P7 | GET | `/api/tautan/` | Daftar tautan terkait | Tidak |
| P8 | GET | `/api/jadwal-shalat/` | Jadwal shalat harian (dengan fallback lokal) | Tidak |
| P9 | GET | `/api/khgt/` | Kalender Hijriyah/Gregorian | Tidak |
| P10 | GET | `/api/whatsapp/` | Data kontak WhatsApp sekretariat | Tidak |
| P11 | GET | `/health/` | Healthcheck koneksi database | Tidak |

Semua endpoint daftar (P2, P3, P4, P6, P7 dan endpoint `/api/kelola/*`)
mengembalikan format paginasi `{count, next, previous, results}` dengan query
`?page=<n>&page_size=<n>` (maks. 100; default 10, berita 6).

## Kelompok 3: API Publik (Write)

| # | Method | Endpoint | Deskripsi | Auth |
|---|--------|----------|-----------|------|
| W1 | POST | `/api/pesan/` | Kirim pesan kontak baru | Tidak |

## Kelompok 4: API Admin (Memerlukan JWT + Staff)

| # | Method | Endpoint | Deskripsi | Auth |
|---|--------|----------|-----------|------|
| M1 | GET | `/api/kelola/berita/` | Daftar semua berita (termasuk draf) | Ya (Staff) |
| M2 | POST | `/api/kelola/berita/` | Buat berita baru | Ya (Staff) |
| M3 | GET | `/api/kelola/berita/{slug}/` | Detail berita | Ya (Staff) |
| M4 | PATCH | `/api/kelola/berita/{slug}/` | Ubah berita | Ya (Staff) |
| M5 | DELETE | `/api/kelola/berita/{slug}/` | Hapus berita | Ya (Staff) |
| M6 | GET | `/api/kelola/agenda/` | Daftar semua agenda | Ya (Staff) |
| M7 | POST | `/api/kelola/agenda/` | Buat agenda baru | Ya (Staff) |
| M8 | GET | `/api/kelola/agenda/{id}/` | Detail agenda | Ya (Staff) |
| M9 | PATCH | `/api/kelola/agenda/{id}/` | Ubah agenda | Ya (Staff) |
| M10 | DELETE | `/api/kelola/agenda/{id}/` | Hapus agenda | Ya (Staff) |
| M11 | GET | `/api/kelola/pesan/` | Daftar pesan masuk | Ya (Staff) |
| M11a | GET | `/api/kelola/pesan/{id}/` | Detail pesan masuk | Ya (Staff) |
| M12 | POST | `/api/kelola/pesan/{id}/tandai-dibaca/` | Tandai pesan sudah dibaca | Ya (Staff) |

## Kelompok 5: Dokumentasi API

| # | Method | Endpoint | Deskripsi | Auth |
|---|--------|----------|-----------|------|
| D1 | GET | `/api/schema/` | OpenAPI schema (JSON) | Tidak |
| D2 | GET | `/api/docs/` | Swagger UI | Tidak |

## Detail Endpoint Khusus

### Jadwal Shalat (`GET /api/jadwal-shalat/`)

**Query Parameters:**

| Parameter | Tipe | Wajib | Default | Deskripsi |
|-----------|------|-------|---------|-----------|
| tanggal | string (YYYY-MM-DD) | Tidak | Hari ini | Tanggal jadwal shalat |
| kota | string | Tidak | Surakarta | Nama lokasi |
| lintang | float | Tidak | -7.5755 | Lintang geografis (-89 s.d. 89) |
| bujur | float | Tidak | 110.8243 | Bujur geografis (-180 s.d. 180) |
| zona | int | Tidak | 7 | Zona waktu UTC+ (-12 s.d. 14) |

Nilai parameter yang tidak valid menghasilkan `400 {"detail": "..."}`.

**Response Contoh:**

```json
{
  "sumber": "kalkulasi_lokal",
  "tanggal": "2026-12-29",
  "lokasi": "Surakarta",
  "koordinat": {"lintang": -7.5755, "bujur": 110.8243},
  "zona_waktu": "WIB",
  "jadwal": {
    "imsak": "04:10",
    "subuh": "04:20",
    "terbit": "05:32",
    "dhuha": "05:57",
    "dzuhur": "11:50",
    "ashar": "15:12",
    "maghrib": "18:05",
    "isya": "19:18"
  }
}
```

### Kalender KHGT (`GET /api/khgt/`)

**Query Parameters:**

| Parameter | Tipe | Wajib | Default | Deskripsi |
|-----------|------|-------|---------|-----------|
| tanggal | string (YYYY-MM-DD) | Tidak | Hari ini | Tanggal kalender |

**Response Contoh:**

```json
{
  "sumber": "kalkulasi_cadangan",
  "standar": "KHGT - Majelis Tarjih & Tajdid PP Muhammadiyah",
  "tanggal_masehi": "2026-12-29",
  "hari": "Selasa",
  "tanggal_hijriyah": "Selasa, 28 Rajab 1448 H",
  "detail": {
    "hari_ke": 28,
    "bulan_hijriyah": "Rajab",
    "tahun_hijriyah": 1448
  }
}
```

### WhatsApp (`GET /api/whatsapp/`)

**Query Parameters:**

| Parameter | Tipe | Wajib | Deskripsi |
|-----------|------|-------|-----------|
| pesan | string | Tidak | Teks pesan awal untuk WhatsApp |

**Response Contoh:**

```json
{
  "nomor": "6281234567890",
  "nomor_format": "+6281234567890",
  "label": "Sekretariat & Layanan Jamaah Masjid",
  "pesan_awal": "Assalamu'alaikum warahmatullahi wabarakatuh, saya ingin bertanya terkait layanan masjid.",
  "wa_url": "https://wa.me/6281234567890?text=..."
}
```

### Pesan Kontak (`POST /api/pesan/`)

**Request Body:**

| Field | Tipe | Wajib | Deskripsi |
|-------|------|-------|-----------|
| nama | string | Ya | Nama pengirim |
| email | string | Ya | Email pengirim (format valid) |
| subjek | string | Ya | Subjek pesan |
| pesan | string | Ya | Isi pesan (minimal 20 karakter) |

**Response (201 Created):**

```json
{
  "id": 1,
  "nama": "Budi Santoso",
  "email": "budi@example.com",
  "subjek": "Tanya jadwal kajian",
  "pesan": "Apakah ada kajian malam Jumat ini?"
}
```

**Throttling:** Maksimal 100 request per jam.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0