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

## Menjalankan dengan Docker Compose

Siapkan `.env` di root (salin dari `.env.example`, isi `POSTGRES_PASSWORD`) dan
`backend/.env` (salin dari `backend/.env.example`), lalu:

```bash
docker compose up --build
```

## Autentikasi

Endpoint pengelolaan (`/api/auth/token/`, `/api/kelola/...`) menggunakan JWT
(SimpleJWT) dengan refresh token berotasi dan blacklist. Kirim header:

```
Authorization: Bearer <access_token>
```

Akun pengelola harus memiliki `is_staff = True`.

## Daftar Endpoint Utama

### Publik (GET, tanpa login)

| Endpoint | Keterangan |
|----------|------------|
| `/api/profil/` | Profil organisasi (satu objek) |
| `/api/pengurus/` | Daftar pengurus |
| `/api/layanan/` | Daftar layanan/program |
| `/api/layanan/<slug>/` | Detail layanan |
| `/api/berita/` | Berita terbit (pagination, `?search=`) |
| `/api/berita/<slug>/` | Detail berita |
| `/api/agenda/` | Agenda (`?waktu=akan-datang` / `selesai`) |
| `/api/tautan/` | Tautan terkait |
| `/api/whatsapp/` | Info tautan WhatsApp |
| `/api/jadwal-shalat/` | Jadwal shalat (`?tanggal=YYYY-MM-DD`) |
| `/api/khgt/` | Kalender Hijriyah (`?tanggal=YYYY-MM-DD`) |

### Publik (POST, throttled)

| Endpoint | Keterangan |
|----------|------------|
| `/api/pesan/` | Kirim pesan kontak |

### Pengelola (wajib login staf)

| Endpoint | Keterangan |
|----------|------------|
| `POST /api/auth/token/` | Login (access + refresh token) |
| `POST /api/auth/token/refresh/` | Perbarui access token |
| `/api/kelola/berita/` | CRUD berita (termasuk draf, unggah gambar) |
| `/api/kelola/agenda/` | CRUD agenda |
| `/api/kelola/pesan/` | Daftar/detail pesan masuk |
| `POST /api/kelola/pesan/<id>/tandai-dibaca/` | Tandai pesan sudah dibaca |

> Catatan: seluruh data aplikasi menggunakan model Django lokal sebagai
> **sumber kebenaran tunggal**. Endpoint lama berbasis mirror Supabase
> (`/api/profil-masjid/`, `/api/berita-supabase/`, `/api/agenda-supabase/`,
> `/api/program/`, `/api/pesan-jamaah/`) telah dihapus.

## Keamanan

- Permission default REST Framework adalah `IsAuthenticated`; endpoint publik
  wajib menandai `AllowAny` secara eksplisit.
- Saat `DEBUG=False`, HTTPS redirect, secure cookie, dan HSTS aktif otomatis
  (dapat diatur via `SECURE_SSL_REDIRECT` dan `SECURE_HSTS_SECONDS`).
- File `.env` diabaikan git dan tidak boleh berisi kredensial di repositori.
