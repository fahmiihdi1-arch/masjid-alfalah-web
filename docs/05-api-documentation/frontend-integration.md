# Panduan Integrasi Frontend

Dokumen ini adalah kontrak API yang dipakai frontend Next.js. Semua endpoint
berada di bawah base URL `/api` (kecuali `/health/` dan `/media/...`).

- Swagger interaktif: `GET /api/docs/`
- OpenAPI schema (JSON/YAML): `GET /api/schema/`

## 1. Environment Frontend

| Variabel | Contoh | Keterangan |
|----------|--------|------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` | Dipakai browser (client component). Harus bisa diakses publik. Boleh diisi dengan atau tanpa akhiran `/api`. Nama lama `NEXT_PUBLIC_API_BASE_URL` tetap didukung. |
| `API_INTERNAL_URL` | `http://api:8000/api` (Docker) / `http://127.0.0.1:8000/api` | Dipakai server component / SSR di dalam jaringan internal. Nama lama `API_BASE_URL` tetap didukung. |

Di backend, isi `PUBLIC_BASE_URL` (mis. `http://localhost:8000` saat lokal,
`https://api.domainanda.id` saat produksi) agar URL gambar yang dikembalikan
API selalu absolut dan mengarah ke host yang bisa diakses browser. Jika
`PUBLIC_BASE_URL` kosong, backend memakai host dari request (berisiko menjadi
`http://api:8000` saat diakses lewat SSR Docker).

CORS diatur lewat `CORS_ALLOWED_ORIGINS` (dipisah koma), misalnya
`http://localhost:3000,https://domainanda.id`.

## 2. Format Respons Umum

- Semua respons `application/json` (kecuali `204 No Content`).
- Endpoint daftar memakai paginasi (`PortalPagination`):

```json
{
  "count": 12,
  "next": "http://localhost:8000/api/berita/?page=2",
  "previous": null,
  "results": []
}
```

Query paginasi: `?page=<n>` (default 1) dan `?page_size=<n>` (default 10,
maksimum 100). Khusus `GET /api/berita/`, default `page_size` adalah 6.

- Endpoint detail mengembalikan satu objek (tidak dibungkus paginasi).
- Waktu dikirim dalam format ISO 8601 UTC (mis.
  `2026-12-29T10:00:00Z`); frontend mengonversi ke zona waktu tampilan.
- Gambar dikirim sebagai URL absolut atau `null`.
- Field tanggal murni (`tanggal_masehi`, `tanggal` jadwal shalat) berformat
  `YYYY-MM-DD`.
- Error validasi field: `{"nama_field": ["Pesan error."]}` dengan status `400`.
- Error umum/auth: `{"detail": "Pesan error."}`.

## 3. Autentikasi (JWT)

Semua endpoint `/api/kelola/*` memerlukan header
`Authorization: Bearer <access_token>` dan user dengan `is_staff = true`.
User terautentikasi tanpa status staff mendapat `403`.

| Method | Endpoint | Auth | Body | Respons |
|--------|----------|------|------|---------|
| POST | `/api/auth/token/` | Tidak | `{username, password}` | `200 {access, refresh}` |
| POST | `/api/auth/token/refresh/` | Tidak | `{refresh}` | `200 {access, refresh}` |
| GET | `/api/auth/me/` | Bearer | - | `200 {id, username, email, first_name, last_name, is_staff}` |
| POST | `/api/auth/logout/` | Bearer | `{refresh}` | `204` |

Catatan penting:

- `ROTATE_REFRESH_TOKENS` dan `BLACKLIST_AFTER_ROTATION` aktif. Setiap
  `POST /api/auth/token/refresh/` mengembalikan **refresh token baru**; simpan
  dan gunakan refresh token terbaru, karena refresh lama langsung diblacklist.
- `POST /api/auth/logout/` mem-blacklist refresh token milik user yang sedang
  login. Refresh token yang tidak valid/kedaluwarsa menghasilkan `400`.
- Masa berlaku default: access token 30 menit, refresh token 1 hari.
- Saat access token kedaluwarsa (`401`), panggil endpoint refresh lalu ulangi
  request. Jika refresh juga gagal (`401`), hapus token dan arahkan ke login.

Contoh alur frontend:

```js
// Login
const tokens = await fetch(`${API}/auth/token/`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username, password }),
}).then((r) => r.json());

// Request terlindungi
fetch(`${API}/kelola/berita/`, {
  headers: { Authorization: `Bearer ${tokens.access}` },
});

// Refresh (wajib simpan refresh baru)
const baru = await fetch(`${API}/auth/token/refresh/`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ refresh: tokens.refresh }),
}).then((r) => r.json());

// Logout
await fetch(`${API}/auth/logout/`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${baru.access}`,
  },
  body: JSON.stringify({ refresh: baru.refresh }),
});
```

## 4. Endpoint Publik

Endpoint baca publik bersifat `AllowAny`. Respons endpoint publik yang di-cache
(`profil`, `pengurus`, `layanan`, `berita`, `agenda`, `tautan`) disimpan cache
selama `PUBLIC_API_CACHE_TTL` detik (default 60), jadi perubahan data lewat
dashboard bisa terlambat tampil paling lama TTL tersebut.

### 4.1 Profil — `GET /api/profil/`

Mengembalikan satu objek (bukan list). `404 {"detail": "Profil belum diisi."}`
jika data belum ada.

```json
{
  "nama": "Masjid Al-Falah Baluwarti",
  "nama_singkat": "Al-Falah",
  "jenis": "aum_lainnya",
  "jenis_label": "AUM lainnya (termasuk masjid)",
  "organisasi_induk": "PCM Kartasura",
  "tagline": "...",
  "tentang": "...",
  "sejarah": "...",
  "visi": "...",
  "misi": ["Misi pertama", "Misi kedua"],
  "alamat": "...",
  "telepon": "...",
  "email": "...",
  "jam_layanan": "...",
  "gambar_utama": "http://localhost:8000/media/profil/foto.jpg",
  "angka_penting": [{ "label": "Jamaah", "nilai": "500" }]
}
```

- `misi` adalah array string (satu misi per baris di input admin).
- `angka_penting` hanya berisi pasangan `label` & `nilai` yang terisi.
- `gambar_utama` bisa `null`.

### 4.2 Pengurus — `GET /api/pengurus/`, `GET /api/pengurus/{id}/`

Objek: `{id, nama, jabatan, periode, foto, urutan}` (`foto` bisa `null`).
Urut berdasarkan `urutan` lalu `id`.

### 4.3 Layanan — `GET /api/layanan/`, `GET /api/layanan/{slug}/`

Objek: `{id, nama, slug, ringkasan, deskripsi, gambar, urutan}`.

### 4.4 Berita — `GET /api/berita/`, `GET /api/berita/{slug}/`

Hanya berita berstatus `terbit` dengan `tanggal_terbit <= sekarang` yang
tampil. Draf dan berita terjadwal menghasilkan `404` di endpoint publik.

- List: `{id, judul, slug, ringkasan, gambar, tanggal_terbit}`
  (default `page_size=6`).
- Detail: field list ditambah `isi`.
- Pencarian: `?search=<kata>` (mencari di `judul` dan `isi`).
- Urutan: `-tanggal_terbit`.
- Paginasi: `?page=<n>&page_size=<n>`.

### 4.5 Agenda — `GET /api/agenda/`, `GET /api/agenda/{id}/`

Objek: `{id, nama_kegiatan, waktu_mulai, tempat, keterangan}`.

Query `?waktu=`:

| Nilai | Hasil |
|-------|-------|
| (kosong) / `akan-datang` | Hanya agenda dengan `waktu_mulai >= sekarang`, urut terdekat |
| `selesai` | Agenda yang sudah lewat, urut terbaru |
| `semua` | Semua agenda |

Catatan: detail `/api/agenda/{id}/` dapat membuka agenda lampau berdasarkan
`id` tanpa perlu query tambahan (filter `?waktu=` hanya memengaruhi list,
kecuali diberikan eksplisit di detail).

### 4.6 Tautan — `GET /api/tautan/`, `GET /api/tautan/{id}/`

Objek: `{id, nama, url, urutan}`. Urut berdasarkan `urutan` lalu `id`.

### 4.7 Pesan Kontak — `POST /api/pesan/`

Body JSON:

| Field | Wajib | Validasi |
|-------|-------|----------|
| `nama` | Ya | maks. 100 karakter |
| `email` | Ya | format email valid |
| `subjek` | Ya | maks. 150 karakter |
| `pesan` | Ya | minimal 20 karakter (di-trim) |

Respons `201`: `{id, nama, email, subjek, pesan}`.
Throttle: 100 request/jam per user/IP; kelebihan mengembalikan `429`.

### 4.8 WhatsApp — `GET /api/whatsapp/`

Query opsional `?pesan=<teks>` untuk mengisi pesan awal.

```json
{
  "nomor": "6281234567890",
  "nomor_format": "+6281234567890",
  "label": "Sekretariat & Layanan Jamaah Masjid",
  "pesan_awal": "Assalamu'alaikum ...",
  "wa_url": "https://wa.me/6281234567890?text=..."
}
```

### 4.9 Jadwal Shalat — `GET /api/jadwal-shalat/`

Query (semua opsional): `tanggal` (`YYYY-MM-DD`), `kota`, `lintang`
(-89 s.d. 89), `bujur` (-180 s.d. 180), `zona` (bilangan bulat -12 s.d. 14).
Parameter tidak valid menghasilkan `400 {"detail": "..."}`.

```json
{
  "sumber": "kalkulasi_lokal",
  "tanggal": "2026-12-29",
  "lokasi": "Surakarta",
  "koordinat": { "lintang": -7.5755, "bujur": 110.8243 },
  "zona_waktu": "WIB",
  "jadwal": {
    "imsak": "04:10", "subuh": "04:20", "terbit": "05:32", "dhuha": "05:57",
    "dzuhur": "11:50", "ashar": "15:12", "maghrib": "18:05", "isya": "19:18"
  }
}
```

`sumber` bernilai `khgt_api` atau `kalkulasi_lokal`. Hasil di-cache 1 jam per
kombinasi parameter.

### 4.10 Kalender Hijriyah (KHGT) — `GET /api/khgt/`

Query opsional `tanggal` (`YYYY-MM-DD`). Tanggal tidak valid -> `400`.

```json
{
  "sumber": "kalkulasi_cadangan",
  "standar": "KHGT - Majelis Tarjih & Tajdid PP Muhammadiyah",
  "tanggal_masehi": "2026-12-29",
  "hari": "Selasa",
  "tanggal_hijriyah": "Selasa, 19 Rajab 1448 H",
  "detail": {
    "hari_ke": 19,
    "bulan_hijriyah": "Rajab",
    "tahun_hijriyah": 1448
  }
}
```

Respons dari `khgt_api` dapat menyertakan `masehi_formatted` dan struktur
`detail` berbeda; keduanya opsional.

## 5. Endpoint Kelola (Staff)

Semua memerlukan `Authorization: Bearer <access>`.

### 5.1 Berita — `/api/kelola/berita/` dan `/api/kelola/berita/{slug}/`

- `GET` list (paginasi, termasuk draf dan berita terjadwal).
- `POST` buat (JSON atau `multipart/form-data` untuk unggah gambar).
- `GET`, `PATCH`/`PUT`, `DELETE` detail berdasarkan `slug`.
- Field: `id, judul, slug, ringkasan, isi, gambar, tanggal_terbit, status`.
  `slug` read-only (dibuat otomatis dari `judul`, unik dengan suffix `-2`, `-3`, ...).
  `status` enum: `draf` (default) atau `terbit`.
- `judul` minimal 5 karakter setelah trim.
- `gambar` dapat `null`; untuk menghapus/mengganti kirim field `gambar` pada
  multipart.

### 5.2 Agenda — `/api/kelola/agenda/` dan `/api/kelola/agenda/{id}/`

CRUD penuh berdasarkan `id`. Field: `id, nama_kegiatan, waktu_mulai, tempat,
keterangan` (`keterangan` boleh kosong).

### 5.3 Pesan Masuk — `/api/kelola/pesan/`

- `GET` list (paginasi) dan `GET /{id}/` detail.
- `POST /api/kelola/pesan/{id}/tandai-dibaca/` menandai `sudah_dibaca=true`.
- `DELETE /api/kelola/pesan/{id}/` menghapus pesan.
- Field: `id, nama, email, subjek, pesan, waktu_kirim, sudah_dibaca` (semua
  read-only; tidak ada create/update).

### 5.4 Profil — `/api/kelola/profil/`

Objek tunggal profil organisasi khusus staf:

- `GET` mengambil profil lengkap; `404` jika profil belum ada.
- `POST` membuat profil (hanya boleh satu baris; jika sudah ada -> `400`).
- `PATCH` / `PUT` memperbarui profil (`multipart/form-data` bila mengganti
  `gambar_utama`).
- `DELETE` menghapus profil.
- Field: `nama, nama_singkat, jenis, jenis_label, organisasi_induk, tagline,
  tentang, sejarah, visi, misi, alamat, telepon, email, jam_layanan,
  gambar_utama, angka_1_label, angka_1_nilai, angka_2_label, angka_2_nilai,
  angka_3_label, angka_3_nilai`.
- `misi` berupa teks satu misi per baris (berbeda dari endpoint publik yang
  mengembalikan array); `jenis_label` read-only.

### 5.5 Pengurus — `/api/kelola/pengurus/` dan `/api/kelola/pengurus/{id}/`

CRUD penuh berdasarkan `id`. Field: `id, nama, jabatan, periode, foto, urutan`.
`foto` dapat diunggah lewat `multipart/form-data` dan boleh null.

### 5.6 Program & Layanan — `/api/kelola/layanan/` dan `/api/kelola/layanan/{id}/`

CRUD penuh berdasarkan `id`. Field: `id, nama, slug, ringkasan, deskripsi,
gambar, urutan`. `slug` read-only (dibuat otomatis dari `nama`, unik); `gambar`
dapat diunggah lewat `multipart/form-data`.

### 5.7 Tautan Terkait — `/api/kelola/tautan/` dan `/api/kelola/tautan/{id}/`

CRUD penuh berdasarkan `id`. Field: `id, nama, url, urutan` (`url` harus URL
valid).

## 6. Operasional

| Method | Endpoint | Auth | Respons |
|--------|----------|------|---------|
| GET | `/health/` | Tidak | `200 {"status":"ok","database":"ok"}` atau `503 {"status":"error","database":"unavailable"}` |

Dokumen API (`/api/docs/`) dan schema (`/api/schema/`) tidak memerlukan
autentikasi. Sembunyikan keduanya di reverse proxy produksi bila tidak ingin
dipublikasikan.
