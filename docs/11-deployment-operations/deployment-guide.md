# Deployment Guide — Panduan Deployment

Dokumen ini memberikan panduan untuk men-deploy Website Profil Masjid Al-Falah Baluwarti ke lingkungan produksi.

## Arsitektur Deployment

```
┌─────────────────┐      HTTPS      ┌──────────────────┐
│   Pengguna      │ ───────────────►│   Load Balancer  │
│   (Browser)     │                 │   (Reverse Proxy)│
└─────────────────┘                 └────────┬─────────┘
                                              │
                                              │ HTTP/HTTPS
                                              ▼
                                  ┌─────────────────────┐
                                  │   Frontend Next.js  │
                                  │   (Port 3000)       │
                                  └──────────┬──────────┘
                                             │
                                             │ API Calls
                                             ▼
                                  ┌─────────────────────┐
                                  │   Backend Django    │
                                  │   (Gunicorn, Port 8000)│
                                  └──────────┬──────────┘
                                             │
                                             │ PostgreSQL
                                             ▼
                                  ┌─────────────────────┐
                                  │   Database (Supabase)│
                                  └─────────────────────┘
```

## Opsi Deployment

### Opsi A: Docker Compose (Rekomendasi untuk VPS)

File `docker-compose.yml` sudah tersedia di root project.

```bash
# 1. Salin dan konfigurasi .env di root
cp .env.example .env  # jika ada
# Edit .env dengan nilai produksi

# 2. Build dan jalankan
docker compose up --build -d

# 3. Verifikasi
docker compose ps
```

Layanan:
- **db:** PostgreSQL 16 (port 5432)
- **api:** Backend Django (port 8000)
- **web:** Frontend Next.js (port 3000)

### Opsi B: Deployment Terpisah

#### Backend (Django)

```bash
# 1. Install dependensi
pip install -r requirements.txt

# 2. Konfigurasi environment
# Pastikan DJANGO_SECRET_KEY, DATABASES, dll. diatur

# 3. Migrasi dan kumpulkan static
python manage.py migrate --noinput
python manage.py collectstatic --noinput

# 4. Jalankan dengan Gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 2
```

#### Frontend (Next.js)

```bash
# 1. Install dependensi
npm install

# 2. Build untuk produksi
npm run build

# 3. Jalankan server produksi
npm start
```

Atau gunakan output standalone Docker:

```dockerfile
# Lihat frontend/Dockerfile untuk multi-stage build
```

### Opsi C: Platform-as-a-Service

- **Frontend:** Vercel, Netlify, atau Docker pada platform container.
- **Backend:** PythonAnywhere (terlihat dari konfigurasi `alfalah.pythonanywhere.com`), Railway, Render, atau VPS dengan Docker.
- **Database:** Supabase PostgreSQL (sudah dikonfigurasi).

## Konfigurasi Web Server (Reverse Proxy)

Jika menggunakan Nginx sebagai reverse proxy:

```nginx
server {
    listen 80;
    server_name masjidalfalah.id;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name masjidalfalah.id;

    # Frontend
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Backend API
    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Admin Django
    location /admin/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
    }
}
```

## Checklist Sebelum Deployment

- [ ] `DJANGO_SECRET_KEY` diatur di environment produksi
- [ ] `DEBUG = False`
- [ ] `ALLOWED_HOSTS` mencakup domain produksi
- [ ] Database PostgreSQL tersedia dan dapat diakses
- [ ] Migrasi database telah dijalankan
- [ ] File statis terkumpol (`collectstatic`)
- [ ] Frontend telah di-build (`npm run build`)
- [ ] Environment variables frontend diatur
- [ ] SSL/HTTPS diaktifkan
- [ ] Backup database tersedia

## Monitoring Setelah Deployment

| Halaman | URL | Keterangan |
|---------|-----|------------|
| Health Check | `https://domain.com/api/` | Harus 200 OK |
| Frontend | `https://domain.com/` | Harus menampilkan beranda |
| Admin | `https://domain.com/kelola/login` | Halaman login admin |
| API Docs | `https://domain.com/api/docs/` | Swagger UI |

## Troubleshooting

| Masalah | Penyebab Kemungkinan | Solusi |
|---------|---------------------|--------|
| Backend tidak bisa start | `DJANGO_SECRET_KEY` tidak diatur | Set environment variable |
| Frontend tidak bisa mengambil data | `NEXT_PUBLIC_API_URL` salah | Periksa environment variable |
| Database connection error | Kredensial database salah | Periksa `SUPABASE_DB_*` |
| Gambar tidak muncul | `MEDIA_URL` atau `PUBLIC_BASE_URL` salah | Periksa konfigurasi media |
| CORS error | Origin frontend tidak diizinkan | Tambahkan ke `CORS_ALLOWED_ORIGINS` |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0