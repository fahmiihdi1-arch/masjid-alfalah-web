# masjid-alfalah-web

Website profil & sistem informasi Masjid Al-Falah Baluwarti.

- **Backend**: Django 6.1 + Django REST Framework + PostgreSQL (Supabase), dokumentasi API via drf-spectacular.
- **Frontend**: Next.js.

## Struktur

```
backend/    # API Django (portal)
frontend/   # Aplikasi Next.js
docs/       # Dokumentasi proyek
```

## Setup Backend (lokal)

1. Masuk ke direktori backend dan siapkan environment Python:

   ```bash
   cd backend
   python -m venv .venv
   # Windows
   .venv\Scripts\activate
   # Linux/macOS
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

2. Salin konfigurasi environment lalu isi nilainya:

   ```bash
   cp .env.example .env
   ```

   Variabel penting: `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `ALLOWED_HOSTS`,
   `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`, dan kredensial database
   `SUPABASE_DB_*`. **Jangan pernah commit file `.env`.**

3. Jalankan migrasi dan server:

   ```bash
   python manage.py migrate
   python manage.py runserver
   ```

   API tersedia di `http://localhost:8000/api/`, dokumentasi Swagger di
   `http://localhost:8000/api/docs/`, dan admin Django di `http://localhost:8000/admin/`.

## Testing

Test memakai SQLite in-memory (tidak menyentuh database Supabase):

```bash
cd backend
python manage.py test portal --settings=config.test_settings
```

## Menjalankan dengan Docker Compose

Siapkan `.env` di root (salin dari `.env.example`, isi `POSTGRES_PASSWORD`) dan
`backend/.env` (salin dari `backend/.env.example`), lalu:

```bash
docker compose up --build
```

Service `api` memiliki healthcheck ke `GET /health/` (memeriksa koneksi
database); service `web` menunggu `api` berstatus sehat sebelum berjalan.

## Autentikasi

Endpoint pengelolaan (`/api/auth/token/`, `/api/kelola/...`) menggunakan JWT
(SimpleJWT) dengan refresh token berotasi dan blacklist. Kirim header:

```
Authorization: Bearer <access_token>
```

Akun pengelola harus memiliki `is_staff = True`.

- `GET /api/auth/me/` — identitas pengguna yang sedang login.
- `POST /api/auth/logout/` — blacklist refresh token (`{"refresh": "..."}`).
- `POST /api/auth/token/refresh/` mengembalikan refresh token **baru**; simpan
  pengganti token lama.

## Integrasi Frontend

Kontrak API lengkap untuk frontend (format respons, paginasi, autentikasi,
media, dan contoh data) ada di
[`docs/05-api-documentation/frontend-integration.md`](docs/05-api-documentation/frontend-integration.md).
Swagger interaktif tersedia di `/api/docs/` dan schema OpenAPI di
`/api/schema/`.

- Semua endpoint daftar memakai paginasi `{count, next, previous, results}` dan
  mendukung `?page=<n>&page_size=<n>` (maks. 100; default 10, berita 6).
- URL gambar dikembalikan absolut; isi `PUBLIC_BASE_URL` (mis.
  `http://localhost:8000` atau domain produksi) agar tidak mengikuti host
  internal SSR Docker (`http://api:8000`).
- Daftarkan origin frontend di `CORS_ALLOWED_ORIGINS`.

## Daftar Endpoint Utama

### Publik (GET, tanpa login)

| Endpoint | Keterangan |
|----------|------------|
| `/api/profil/` | Profil organisasi (satu objek) |
| `/api/pengurus/` | Daftar pengurus (terpaginasi) |
| `/api/layanan/` | Daftar layanan/program (terpaginasi) |
| `/api/layanan/<slug>/` | Detail layanan |
| `/api/berita/` | Berita terbit (terpaginasi, default 6/halaman, `?search=`) |
| `/api/berita/<slug>/` | Detail berita |
| `/api/agenda/` | Agenda terpaginasi; default hanya yang akan datang (`?waktu=akan-datang` / `selesai` / `semua`) |
| `/api/tautan/` | Tautan terkait (terpaginasi) |
| `/api/whatsapp/` | Info tautan WhatsApp |
| `/api/jadwal-shalat/` | Jadwal shalat (`?tanggal=YYYY-MM-DD`) |
| `/api/khgt/` | Kalender Hijriyah (`?tanggal=YYYY-MM-DD`) |
| `/health/` | Healthcheck database untuk Docker/load balancer |

### Publik (POST, throttled)

| Endpoint | Keterangan |
|----------|------------|
| `/api/pesan/` | Kirim pesan kontak |

### Pengelola (wajib login staf)

| Endpoint | Keterangan |
|----------|------------|
| `POST /api/auth/token/` | Login (access + refresh token) |
| `POST /api/auth/token/refresh/` | Perbarui access token (+ refresh token baru) |
| `GET /api/auth/me/` | Identitas pengguna yang login |
| `POST /api/auth/logout/` | Logout & blacklist refresh token |
| `/api/kelola/berita/` | CRUD berita (termasuk draf, unggah gambar) |
| `/api/kelola/agenda/` | CRUD agenda |
| `/api/kelola/profil/` | Baca/buat/ubah/hapus profil organisasi (satu objek) |
| `/api/kelola/pengurus/` | CRUD pengurus (unggah foto) |
| `/api/kelola/layanan/` | CRUD program & layanan (unggah gambar) |
| `/api/kelola/tautan/` | CRUD tautan terkait |
| `/api/kelola/pesan/` | Daftar/detail/hapus pesan masuk |
| `POST /api/kelola/pesan/<id>/tandai-dibaca/` | Tandai pesan sudah dibaca |

> Catatan: seluruh data aplikasi menggunakan model Django lokal sebagai
> **sumber kebenaran tunggal**. Endpoint lama berbasis mirror Supabase
> (`/api/profil-masjid/`, `/api/berita-supabase/`, `/api/agenda-supabase/`,
> `/api/program/`, `/api/pesan-jamaah/`) telah dihapus.

## Performa, Logging & Email

- **Cache**: respons endpoint publik (`profil`, `pengurus`, `layanan`, `berita`,
  `agenda`, `tautan`) di-cache selama `PUBLIC_API_CACHE_TTL` detik (default 60).
  Backend cache default `LocMemCache`; isi `CACHE_URL` (mis.
  `redis://localhost:6379/1`) untuk memakai Redis sebagai cache bersama.
- **Logging**: dev menulis ke console; saat `DJANGO_DEBUG=False` log juga
  ditulis ke `backend/logs/django.log` (rotating, 5 MB × 3). Level diatur via
  `DJANGO_LOG_LEVEL`.
- **Email**: `DJANGO_DEBUG=True` memakai console backend;
  `DJANGO_DEBUG=False` default ke SMTP. Konfigurasi lewat `EMAIL_HOST`,
  `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS`,
  `EMAIL_USE_SSL`, `DEFAULT_FROM_EMAIL` (lihat `backend/.env.example`).
- **Deploy**: saat `DJANGO_DEBUG=False` aktifkan `SECURE_SSL_REDIRECT` dan atur
  `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`,
  `PUBLIC_BASE_URL` sesuai domain produksi.

## Deploy Frontend ke Vercel

1. Impor repositori ini di Vercel dan atur **Root Directory** ke `frontend`
   (framework terdeteksi otomatis sebagai Next.js).
2. Tambahkan environment variable di Project Settings → Environment Variables:
   - `NEXT_PUBLIC_API_URL` = URL publik API Django, mis.
     `https://api.domainanda.id/api` (wajib, dipakai browser).
   - `API_INTERNAL_URL` = opsional, mis. URL API untuk SSR; jika kosong memakai
     `NEXT_PUBLIC_API_URL`.
3. Di backend, tambahkan domain Vercel ke `ALLOWED_HOSTS` (bila diperlukan),
   `CORS_ALLOWED_ORIGINS` (mis. `https://nama-proyek.vercel.app`), dan
   `CSRF_TRUSTED_ORIGINS`. Isi `PUBLIC_BASE_URL` dengan URL publik backend agar
   URL gambar absolut mengarah ke host yang benar.
4. Pastikan `frontend` memiliki `frontend/.env.example` sebagai acuan; jangan
   commit `.env.local` atau kredensial.
5. Deploy. Halaman publik di-cache dengan revalidasi (ISR) sesuai konfigurasi
   `fetch`; dashboard `/kelola` berjalan di sisi klien dengan JWT di
   `sessionStorage` dan verifikasi staf melalui `/api/auth/me/`.

## Keamanan

- Permission default REST Framework adalah `IsAuthenticated`; endpoint publik
  wajib menandai `AllowAny` secara eksplisit.
- Saat `DJANGO_DEBUG=False`, HTTPS redirect, secure cookie, dan HSTS aktif
  otomatis (dapat diatur via `SECURE_SSL_REDIRECT` dan `SECURE_HSTS_SECONDS`).
- File `.env` diabaikan git dan tidak boleh berisi kredensial di repositori.
=======
# Portal Masjid Al-Falah Baluwarti

Aplikasi web *full-stack* untuk mengelola informasi profil, program, berita, agenda, pesan jamaah, jadwal sholat, serta *dashboard* pengurus Masjid Al-Falah Baluwarti.

---

## 1. Anggota Tim
| No | Nama Lengkap | NIM |
|---|---|---|
| 1 | Ikhsan Yusuf Hidayat | L200240157 |
| 2 | Ihdi Fahmi Syahputra | L200240175 |


---

## 2. PRM / AUM yang Dipilih & Sumber Data
- **Nama:** Masjid Al-Falah Baluwarti
- **Jenis:** Masjid
- **Wilayah:** Baluwarti, Surakarta, Jawa Tengah
- **Organisasi Induk:** PRM Baluwarti 
- **Pengurus Pemberi Izin:** Bapak Gimam, sebagai ketua takmir Masjid Alfalah Baluwarti

### Tabel Sumber Data
| Jenis Data | Sumber Data | Keterangan / Izin |
|---|---|---|
| Profil Masjid | Dokumen Takmir | Disetujui oleh Takmir Masjid Al Falah (Bapak Gimam) |
| Program, Berita & Agenda | Dokumentasi Masjid | Disetujui oleh Takmir Masjid Al Falah (Bapak Gimam) |
| Jadwal Sholat & KHGT | API Eksternal  | Data dinamis otomatis |
| Foto & Aset Media | Dokumentasi Pribadi dan Takmir] | Digunakan untuk keperluan akademik & publikasi |

---

## 3. Kode yang Dipakai Ulang dari Tugas 1
Tidak ada kode yang dipakai ulang dari Tugas 1.

---

## 4. Tabel Kontribusi

| Anggota | Kontribusi Utama | Persentase |
|---|---|---|
| Ikhsan Yusuf Hidayat | Backend Django, REST API, Database, Docker, Deployment API | 50% |
| Ihdi Fahmi Syahputra | Frontend Next.js, Integrasi API, Dashboard Admin, Deployment Vercel & DNS | 50% |

---

## 5. Video Demo
https://drive.google.com/file/d/1fnR4qtqkriOSvVhOIT7Hv7JOm0co3P9P/view?usp=sharing

## 6. Diagram Arsitektur
```text
[Browser / Jamaah & Pengurus]
        │
        ▼ (HTTPS)
┌────────────────────────────────────┐
│  Frontend (Next.js)                │
│  Platform : Vercel                 │
│  Domain   : [domain-anda.com]      │
└─────────────────┬──────────────────┘
                  │ REST API (HTTPS / JSON)
                  ▼
┌────────────────────────────────────┐
│  Backend API (Django REST)         │
│  Platform : [Railway / Render / VPS]│
│  Domain   : [api.domain-anda.com]  │
└───────┬────────────────────┬───────┘
        │                    │
        ▼                    ▼
┌───────────────┐    ┌──────────────────────────┐
│   Database    │    │     Object Storage       │
│ [PostgreSQL / │    │ [Cloudinary / S3 / R2 /  │
│    SQLite]    │    │   Supabase Storage]      │
└───────────────┘    └──────────────────────────┘
>>>>>>> ed04874da4d46cd2c6cc816aa7de42536d105294'''


