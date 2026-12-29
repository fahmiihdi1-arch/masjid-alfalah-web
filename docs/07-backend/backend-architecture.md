# Backend Architecture — Arsitektur Backend

## Ringkasan

Backend Website Profil Masjid Al-Falah Baluwarti dibangun menggunakan **Django 6.1.4** dengan **Django REST Framework**. Backend menyediakan REST API untuk frontend Next.js, autentikasi JWT untuk admin, dan integrasi dengan API eksternal (jadwal shalat, KHGT).

## Struktur Direktori Backend

```
backend/
├── config/                   # Django project configuration
│   ├── settings.py           # Pengaturan Django
│   ├── urls.py               # URL routing utama
│   └── wsgi.py               # WSGI application
├── portal/                   # Aplikasi Django utama
│   ├── __init__.py
│   ├── models.py             # Model data Django dan Supabase
│   ├── views.py              # ViewSets dan API views
│   ├── serializers.py        # Serializers dan validasi
│   ├── urls.py               # URL routing aplikasi portal
│   ├── permissions.py        # Kelas izin (IsStaffUser)
│   ├── throttles.py          # Pembatasan laju request
│   ├── api_ibadah.py         # API jadwal shalat, KHGT, WhatsApp, ChathPT
│   ├── migrations/           # File migrasi Django
│   │   └── 0001_initial.py
│   ├── management/           # Manajemen custom commands
│   └── seed/                 # Data seed (jika ada)
├── media/                    # File media yang diunggah
├── staticfiles/              # File statis yang dikumpulkan
├── manage.py                 # Manajemen Django CLI
├── requirements.txt          # Dependensi Python
├── uv.lock                   # Lock file dependensi uv
├── .env                      # Variabel environment
├── Dockerfile                # Docker image backend
├── .dockerignore
└── db.sqlite3                # Database development (SQLite)
```

## Arsitektur Komponen Backend (Mermaid)

```mermaid
graph TB
    subgraph Client ["Klien (Frontend Next.js / Browser)"]
        UI[Halaman Publik & Admin]
        APIClient[fetch() / ambilApi()]
    end

    subgraph Django ["Backend API Django"]
        URL[config/urls.py — URL Routing]
        Admin[Django Admin]
        Auth[SimpleJWT — Token Obtain & Refresh]
        Docs[drf-spectacular — Schema & Swagger]

        subgraph Portal ["Aplikasi portal"]
            Views[views.py — ViewSets & API Views]
            Serializers[serializers.py — Serializers]
            Models[models.py — Django Models]
            Permissions[permissions.py — IsStaffUser]
            Throttles[throttles.py — PesanThrottle]
            API_Ibadah[api_ibadah.py — Jadwal Shalat, KHGT, WhatsApp]
        end

        subgraph Config ["Konfigurasi"]
            Settings[config/settings.py — Settings]
            WSGI[config/wsgi.py — WSGI Application]
        end
    end

    subgraph DB ["Database PostgreSQL (Supabase)"]
        DjangoTables[Tabel Django: profil, pengurus, layanan, berita, agenda, pesan_masuk, tautan_terkait]
        SupabaseTables[Tabel Supabase: profil_masjid, berita, agenda, program, pesanjamaah]
    end

    subgraph Ext ["API Eksternal"]
        KHGT[KHGT / Jadwal Shalat API]
    end

    Client -->|HTTP Request| URL
    URL -->|Route ke| Views
    URL -->|Route ke| Admin
    URL -->|Route ke| Auth
    URL -->|Route ke| Docs
    URL -->|Route ke| API_Ibadah

    Views -->|Menggunakan| Serializers
    Views -->|Menggunakan| Permissions
    Views -->|Menggunakan| Throttles
    Views -->|Query| Models
    Models -->|ORM| DjangoTables
    Models -->|ORM (unmanaged)| SupabaseTables

    API_Ibadah -->|HTTP Request| KHGT
    API_Ibadah -->|Cache| Cache[(Django Cache)]
```

## Arsitektur Lapisan

### 1. Presentation Layer (URLs & Views)

- `config/urls.py`: Mendefinisikan semua URL pattern, termasuk admin, auth, API publik, API admin, dan dokumentasi.
- `portal/urls.py`: Mendaftarkan ViewSets melalui Django REST Framework `DefaultRouter`.
- `portal/views.py`: Berisi ViewSets dan API views untuk semua endpoint.

### 2. Business Logic Layer (Views & Serializers)

- `portal/views.py`: Logika tampilan API, query database, penanganan request dan respons.
- `portal/serializers.py`: Serialisasi data, validasi input, transformasi respons.

### 3. Data Access Layer (Models)

- `portal/models.py`: Definisi model Django dan model Supabase (unmanaged).
- Django ORM digunakan untuk query database.

### 4. Cross-Cutting Concerns

- `portal/permissions.py`: Kontrol akses (`IsStaffUser`).
- `portal/throttles.py`: Pembatasan laju request (`PesanThrottle`).
- `config/settings.py`: Konfigurasi global (database, CORS, JWT, cache, dll.).
- `portal/api_ibadah.py`: Integrasi API eksternal dan perhitungan lokal.

## Alur Request (Detail)

```
1. Client mengirim HTTP request ke URL tertentu (misal GET /api/berita/)
2. config/urls.py mencocokkan URL dengan include("portal.urls")
3. portal/urls.py mencocokkan URL dengan ViewSet yang sesuai
4. ViewSet memanggil Serializer untuk serialisasi data
5. ViewSet menggunakan Model (Django ORM) untuk query database
6. Database mengembalikan hasil query
7. ViewSet mengembalikan Response JSON ke client
```

## Authentication & Authorization Flow

```
1. Client POST /api/auth/token/ dengan username & password
2. Django SimpleJWT memvalidasi kredensial terhadap django_user
3. Jika valid, mengembalikan access dan refresh token
4. Client menyimpan token di sessionStorage
5. Untuk request admin, client menyertakan header: Authorization: Bearer <token>
6. Django SimpleJWT memvalidasi token
7. IsStaffUser permission memeriksa user.is_authenticated dan user.is_staff
8. Jika valid, request diproses; jika tidak, mengembalikan 401 atau 403
```

## Konfigurasi Utama (settings.py)

| Pengaturan | Nilai / Sumber | Keterangan |
|------------|---------------|------------|
| `SECRET_KEY` | `DJANGO_SECRET_KEY` (env) | Wajib diisi, error jika kosong |
| `DEBUG` | `False` (default) | Mode debug |
| `ALLOWED_HOSTS` | localhost, 127.0.0.1, alfalah.pythonanywhere.com | Host yang diizinkan |
| `DATABASES` | PostgreSQL via `dj-database-url` | Database default |
| `CORS_ALLOWED_ORIGINS` | http://localhost:3000, http://127.0.0.1:3000 | Origin frontend yang diizinkan |
| `CSRF_TRUSTED_ORIGINS` | http://localhost:3000, http://127.0.0.1:3000 | Origin CSRF terpercaya |
| `REST_FRAMEWORK` | JWT authentication, AllowAny default | Konfigurasi DRF |
| `SIMPLE_JWT` | Access 30 menit, Refresh 1 hari | Konfigurasi JWT |
| `MEDIA_URL` / `MEDIA_ROOT` | /media/ dan BASE_DIR/media | File media |
| `STATIC_URL` / `STATIC_ROOT` | /static/ dan BASE_DIR/staticfiles | File statis |

## Database Interaction

- Django ORM digunakan untuk semua operasi database.
- Tabel managed: Dikelola oleh Django migration.
- Tabel unmanaged (Supabase): `managed = False`, hanya dibaca.
- Database driver: `psycopg2-binary` untuk PostgreSQL.
- Konfigurasi database: `dj-database-url` untuk parsing DATABASE_URL.

## Cache

- Django cache framework digunakan untuk jadwal shalat dan KHGT.
- TTL: 3600 detik (1 jam).
- Backend cache: Default Django cache (memori atau tergantung konfigurasi produksi).

## File Media

- Gambar disimpan di `MEDIA_ROOT` (`BASE_DIR / "media"`).
- URL gambar disajikan melalui Django (`serve` view) saat `USE_S3` adalah False.
- `GambarAbsolutField` di serializer mengembalikan URL absolut untuk frontend.

## Production Deployment

- Web server: Gunicorn.
- WSGI application: `config.wsgi:application`.
- Docker: `backend/Dockerfile` menggunakan `python:3.12-slim`.
- Command: `python manage.py migrate --noinput && python manage.py collectstatic --noinput && gunicorn config.wsgi:application`.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0