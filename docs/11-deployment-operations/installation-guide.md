# Installation Guide — Panduan Instalasi

Dokumen ini memberikan panduan langkah demi langkah untuk menginstal Website Profil Masjid Al-Falah Baluwarti di lingkungan development.

## Prasyarat

| Perangkat Lunak | Versi | Keterangan |
|-----------------|-------|------------|
| Python | 3.12+ | Untuk backend Django |
| Node.js | 20+ | Untuk frontend Next.js |
| npm | 10+ | Package manager Node.js |
| pip | — | Package manager Python |
| Git | — | Version control |
| Docker (opsional) | — | Untuk deployment kontainer |

## Opsi 1: Instalasi Manual (Tanpa Docker)

### Langkah 1: Clone Repository

```bash
git clone <repository-url>
cd masjid-alfalah-web
```

### Langkah 2: Instalasi Backend (Django)

```bash
# Masuk ke direktori backend
cd backend

# Buat dan aktifkan virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

# Install dependensi
pip install -r requirements.txt

# Salin file environment (jika .env belum ada)
# Pastikan DJANGO_SECRET_KEY diatur di backend/.env

# Jalankan migrasi database
python manage.py makemigrations portal
python manage.py migrate

# Buat superuser admin
python manage.py createsuperuser

# Jalankan server development
python manage.py runserver
```

Backend akan berjalan di `http://127.0.0.1:8000`.

### Langkah 3: Instalasi Frontend (Next.js)

```bash
# Masuk ke direktori frontend
cd frontend

# Install dependensi
npm install

# Salin file environment
# Buat file .env.local berdasarkan contoh berikut:
# API_BASE_URL=http://localhost:8000
# NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

# Jalankan development server
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`.

## Opsi 2: Instalasi dengan Docker Compose

```bash
# Di root project
docker compose up --build
```

Layanan yang akan berjalan:

| Layanan | Port | Deskripsi |
|---------|------|-----------|
| PostgreSQL (db) | 5432 | Database |
| Backend API (api) | 8000 | Django REST API |
| Frontend (web) | 3000 | Next.js frontend |

## Verifikasi Instalasi

| Halaman | URL | Keterangan |
|---------|-----|------------|
| Backend API | `http://127.0.0.1:8000/api/` | Harus mengembalikan 200 OK |
| Frontend | `http://localhost:3000` | Harus menampilkan halaman beranda |
| Admin Login | `http://localhost:3000/kelola/login` | Halaman login admin |
| Django Admin | `http://127.0.0.1:8000/admin/` | Antarmuka admin Django |
| API Docs | `http://127.0.0.1:8000/api/docs/` | Swagger UI |

## Environment Variables yang Diperlukan

### Backend (`backend/.env`)

```env
DJANGO_SECRET_KEY=your-secret-key-here
DEBUG=False
ALLOWED_HOSTS=localhost,127.0.0.1
SUPABASE_DB_NAME=postgres
SUPABASE_DB_USER=your-user
SUPABASE_DB_PASSWORD=your-password
SUPABASE_DB_HOST=your-host
SUPABASE_DB_PORT=5432
KHGT_API_URL=https://khgt.muhammadiyah.or.id/api
KHGT_API_KEY=
MASJID_LOKASI_NAMA=Surakarta
MASJID_LINTANG=-7.5755
MASJID_BUJUR=110.8243
MASJID_ZONA_WAKTU=7
```

### Frontend (`frontend/.env.local`)

```env
API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Kredensial Admin Default (Setelah Instalasi)

Setelah menjalankan `createsuperuser`, gunakan kredensial yang Anda buat. Contoh:

| Field | Nilai Contoh |
|-------|--------------|
| Username | `admin` |
| Password | (yang Anda tentukan) |
| Email | `admin@masjidalfalah.com` |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0