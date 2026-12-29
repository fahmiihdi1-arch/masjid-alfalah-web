# Request & Response — Format Permintaan dan Respons

Dokumen ini memberikan contoh detail format request dan response untuk endpoint utama dalam Website Profil Masjid Al-Falah Baluwarti.

## Format Umum

Semua respons API dalam format **JSON**. Content-Type untuk request dan response adalah `application/json`, kecuali untuk upload gambar yang menggunakan `multipart/form-data`.

## Contoh Detail per Endpoint

### 1. GET /api/profil/

**Response (200 OK):**

```json
{
  "nama": "Masjid Al-Falah Baluwarti",
  "nama_singkat": "MASJID AL-FALAH",
  "jenis": "aum_lainnya",
  "jenis_label": "AUM lainnya (termasuk masjid)",
  "organisasi_induk": "PCM Kartasura",
  "tagline": "Pusat ibadah, dakwah, pendidikan Islam, dan pemberdayaan jamaah.",
  "tentang": "...",
  "sejarah": "...",
  "visi": "...",
  "misi": ["Misi pertama", "Misi kedua"],
  "alamat": "Baluwarti, Pasar Kliwon, Kota Surakarta, Jawa Tengah",
  "telepon": "081234567890",
  "email": "info@masjidalfalah.id",
  "jam_layanan": "08.00 – 21.00 WIB",
  "gambar_utama": "https://backend.com/media/profil/logo.jpg",
  "angka_penting": [
    {"label": "Jamaah", "nilai": "500"},
    {"label": "Kajian Rutin", "nilai": "5"},
    {"label": "Pengurus", "nilai": "15"}
  ]
}
```

### 2. GET /api/pengurus/

Semua endpoint daftar memakai paginasi `{count, next, previous, results}`.
Query `?page=<n>&page_size=<n>` (maks. 100; default 10).

**Response (200 OK):**

```json
{
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "nama": "Joko Sutriyanto",
      "jabatan": "Bendahara",
      "periode": "2022–2027",
      "foto": "https://backend.com/media/pengurus/joko.jpg",
      "urutan": 0
    },
    {
      "id": 2,
      "nama": "Suha",
      "jabatan": "Inam Rowstib",
      "periode": "2022–2027",
      "foto": null,
      "urutan": 1
    }
  ]
}
```

### 3. GET /api/berita/ (List)

**Response (200 OK):**

```json
{
  "count": 15,
  "next": "http://127.0.0.1:8000/api/berita/?page=2",
  "previous": null,
  "results": [
    {
      "id": 3,
      "judul": "Kajian Rutin Bulan Ini",
      "slug": "kajian-rutin-bulan-ini",
      "ringkasan": "Kajian bersama ustadz tentang tajdid...",
      "gambar": "https://backend.com/media/berita/kajian.jpg",
      "tanggal_terbit": "2026-12-28T10:00:00Z"
    }
  ]
}
```

### 4. GET /api/berita/{slug}/ (Detail)

**Response (200 OK):**

```json
{
  "id": 3,
  "judul": "Kajian Rutin Bulan Ini",
  "slug": "kajian-rutin-bulan-ini",
  "ringkasan": "Kajian bersama ustadz tentang tajdid...",
  "gambar": "https://backend.com/media/berita/kajian.jpg",
  "tanggal_terbit": "2026-12-28T10:00:00Z",
  "isi": "Kajian rutin akan diselenggarakan..."
}
```

### 5. GET /api/agenda/ (List)

Default hanya agenda yang akan datang; gunakan `?waktu=selesai` atau
`?waktu=semua`.

**Response (200 OK):**

```json
{
  "count": 1,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "nama_kegiatan": "Kajian Menjelang Berbuka Puasa",
      "waktu_mulai": "2026-12-30T17:00:00Z",
      "tempat": "Masjid Al-Falah Baluwarti",
      "keterangan": "Kajian bersama sebelum waktu berbuka puasa."
    }
  ]
}
```

### 6. POST /api/pesan/

**Request:**

```
POST /api/pesan/
Content-Type: application/json

{
  "nama": "Budi Santoso",
  "email": "budi@example.com",
  "subjek": "Tanya jadwal kajian",
  "pesan": "Apakah ada kajian malam Jumat ini? Mohon informasinya."
}
```

**Response (201 Created):**

```json
{
  "id": 1,
  "nama": "Budi Santoso",
  "email": "budi@example.com",
  "subjek": "Tanya jadwal kajian",
  "pesan": "Apakah ada kajian malam Jumat ini? Mohon informasinya."
}
```

**Response (400 Bad Request - Validasi Gagal):**

```json
{
  "pesan": "Pesan minimal 20 karakter."
}
```

### 7. GET /api/jadwal-shalat/

**Response (200 OK):**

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

### 8. POST /api/auth/token/

**Request:**

```
POST /api/auth/token/
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Response (200 OK):**

```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

### 9. GET /api/kelola/berita/ (Admin)

**Request Header:**

```
Authorization: Bearer <access_token>
```

**Response (200 OK):**

```json
{
  "count": 1,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "judul": "Berita Contoh",
      "slug": "berita-contoh",
      "ringkasan": "Ringkasan berita...",
      "isi": "Isi berita lengkap...",
      "gambar": "https://backend.com/media/berita/contoh.jpg",
      "tanggal_terbit": "2026-12-28T10:00:00Z",
      "status": "terbit"
    }
  ]
}
```

### 10. PATCH /api/kelola/berita/{slug}/ (Admin)

**Request (multipart/form-data untuk upload gambar):**

```
PATCH /api/kelola/berita/berita-contoh/
Authorization: Bearer <access_token>
Content-Type: multipart/form-data

judul: Berita Diperbarui
ringkasan: Ringkasan baru
isi: Isi baru
status: terbit
gambar: [File gambar]
```

**Response (200 OK):**

```json
{
  "id": 1,
  "judul": "Berita Diperbarui",
  "slug": "berita-contoh",
  "ringkasan": "Ringkasan baru",
  "isi": "Isi baru",
  "gambar": "https://backend.com/media/berita/baru.jpg",
  "tanggal_terbit": "2026-12-29T09:00:00Z",
  "status": "terbit"
}
```

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0