# Technology Stack — Stack Teknologi

## Backend

| Komponen | Teknologi | Versi | Keterangan |
|----------|-----------|-------|------------|
| Bahasa | Python | 3.12 | Dari `backend/Dockerfile` |
| Framework | Django | 6.1.4 | Dari `backend/requirements.txt` |
| REST API | Django REST Framework | 3.18.3 | `djangorestframework` |
| JWT Auth | Django REST Framework SimpleJWT | 5.5.1 | `djangorestframework-simplejwt` |
| API Docs | drf-spectacular | 0.30.0 | OpenAPI schema dan Swagger UI |
| Database Driver | psycopg2-binary | 2.9.13 | PostgreSQL adapter |
| DB URL Config | dj-database-url | 3.2.0 | Konfigurasi database dari URL |
| Environment | python-dotenv | 1.2.5 | Memuat file `.env` |
| CORS | django-cors-headers | 4.9.0 | Konfigurasi lintas origin |
| Image Handling | Pillow | 13.0.0 | Pengolahan gambar |
| Production Server | Gunicorn | 27.0.1 | WSGI HTTP server |
| Static Files | Whitenoise | 6.12.0 | Layanan file statis |
| Migration Lock | uv | — | `uv.lock` untuk locking dependensi |

## Frontend

| Komponen | Teknologi | Versi | Keterangan |
|----------|-----------|-------|------------|
| Framework | Next.js | 16.5.1 | Dari `frontend/package.json` |
| Library UI | React | 19.3.1 | `react` dan `react-dom` |
| Animasi | GSAP | 3.15.1 | `gsap` dan `@gsap/react` |
| Smooth Scroll | Lenis | 1.3.30 | `lenis` |
| Lottie Animation | lottie-web / lottie-react | 5.13.0 / 3.1.2 | Animasi JSON |
| Motion | motion | 15.0.2 | `motion/react` |
| 3D Background | three / vanta | 0.187.0 / 0.5.24 | Efek latar 3D di hero |
| Linting | ESLint | 9.39.5 | `eslint-config-next` |
| Package Manager | npm | — | `package-lock.json` |

## Database & Infrastructure

| Komponen | Teknologi | Versi | Keterangan |
|----------|-----------|-------|------------|
| Database | PostgreSQL | 16 | Via Supabase (dari `docker-compose.yml`) |
| Containerisasi | Docker | — | `docker-compose.yml`, `Dockerfile` |
| Web Server (produksi) | Gunicorn | 27.0.1 | Backend server |
| Web Server (frontend) | Node.js | 20 | `frontend/Dockerfile` |

## Environment Variables

### Backend (`backend/.env`)

| Variabel | Contoh Nilai | Keterangan |
|----------|--------------|------------|
| `DJANGO_SECRET_KEY` | `django-insecure-...` | Kunci rahasia Django (wajib diisi) |
| `DEBUG` | `False` | Mode debug |
| `ALLOWED_HOSTS` | `localhost,127.0.0.1,...` | Host yang diizinkan |
| `SUPABASE_DB_NAME` | `postgres` | Nama database |
| `SUPABASE_DB_USER` | `postgres.ylzctwxxulazunvczncl` | Username database |
| `SUPABASE_DB_PASSWORD` | `alfalahbaluwarti123` | Password database |
| `SUPABASE_DB_HOST` | `aws-1-eu-west-1.pooler.supabase.com` | Host database |
| `SUPABASE_DB_PORT` | `5432` | Port database |
| `KHGT_API_URL` | `https://khgt.muhammadiyah.or.id/api` | URL API KHGT |
| `KHGT_API_KEY` | *(kosong)* | API Key KHGT |
| `JADWAL_SHALAT_API_URL` | *(kosong)* | URL API jadwal shalat |
| `JADWAL_SHALAT_API_KEY` | *(kosong)* | API Key jadwal shalat |
| `MASJID_LOKASI_NAMA` | `Surakarta` | Nama lokasi masjid |
| `MASJID_LINTANG` | `-7.5755` | Lintang masjid |
| `MASJID_BUJUR` | `110.8243` | Bujur masjid |
| `MASJID_ZONA_WAKTU` | `7` | Zona waktu (WIB) |
| `WHATSAPP_NOMOR` | `6281234567890` | Nomor WhatsApp sekretariat |
| `WHATSAPP_LABEL` | `Sekretariat & Layanan Jamaah Masjid` | Label kontak WhatsApp |

### Frontend (`frontend/.env.local`)

| Variabel | Nilai | Keterangan |
|----------|-------|------------|
| `API_BASE_URL` | `http://localhost:8000` | URL backend API |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8000` | URL backend API (publik) |

### Root (`.env`)

| Variabel | Nilai | Keterangan |
|----------|-------|------------|
| `POSTGRES_DB` | `masjid_al_falah_prod` | Nama database PostgreSQL |
| `POSTGRES_USER` | `masjid_admin` | Username PostgreSQL |
| `POSTGRES_PASSWORD` | `MasjidAlFalah2026!` | Password PostgreSQL |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` | URL API untuk frontend |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0