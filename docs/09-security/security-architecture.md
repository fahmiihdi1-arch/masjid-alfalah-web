# Security Architecture — Arsitektur Keamanan

## Ringkasan

Dokumen ini menjelaskan arsitektur keamanan Website Profil Masjid Al-Falah Baluwarti berdasarkan implementasi aktual yang ditemukan dalam repository, mencakup autentikasi, otorisasi, konfigurasi keamanan, dan perlindungan data.

## Lapisan Keamanan

```mermaid
graph TD
    subgraph Client ["Lapisan Klien (Browser)"]
        UI[Halaman Publik & Admin]
        Token[Token JWT di sessionStorage]
    end

    subgraph Transport ["Lapisan Transportasi (HTTPS)"]
        TLS[Enkripsi TLS/SSL]
    end

    subgraph API ["Lapisan API (Django Backend)"]
        Auth[Autentikasi JWT]
        Perm[Otorisasi IsStaffUser]
        CSRF[CSRF Protection]
        CORS[CORS Configuration]
        Throttle[Throttling]
    end

    subgraph Data ["Lapisan Data (Database)"]
        DB[PostgreSQL / Supabase]
        ORM[Django ORM]
    end

    Client -->|Request dengan token| Transport
    Transport -->|HTTP/JSON| API
    API -->|Query| ORM
    ORM -->|SQL| DB
```

## Komponen Keamanan

### 1. Autentikasi (JWT)

| Komponen | Detail |
|----------|--------|
| Library | `djangorestframework-simplejwt` 5.5.1 |
| Token Access | Berlaku 30 menit |
| Token Refresh | Berlaku 1 hari |
| Penyimpanan Frontend | `sessionStorage` (hilang saat tab ditutup) |
| Header | `Authorization: Bearer <access_token>` |
| Endpoint Login | `POST /api/auth/token/` |
| Endpoint Refresh | `POST /api/auth/token/refresh/` |

### 2. Otorisasi (Authorization)

| Komponen | Detail |
|----------|--------|
| Permission Class | `IsStaffUser` di `backend/portal/permissions.py` |
| Kondisi | `user.is_authenticated` dan `user.is_staff` |
| Cakupan | Endpoint `/api/kelola/*` (admin) |
| Default DRF Permission | `AllowAny` (endpoint publik tanpa autentikasi) |

### 3. Perlindungan CSRF

| Komponen | Detail |
|----------|--------|
| Middleware | `django.middleware.csrf.CsrfViewMiddleware` |
| Cakupan | Semua endpoint mutasi (POST, PUT, PATCH, DELETE) |
| Frontend | Token dikirim otomatis melalui Django CSRF cookie (jika digunakan form Django) |

### 4. Konfigurasi CORS

| Pengaturan | Nilai |
|------------|-------|
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000`, `http://127.0.0.1:3000` |
| `CSRF_TRUSTED_ORIGINS` | `http://localhost:3000`, `http://127.0.0.1:3000` |
| Library | `django-cors-headers` 4.9.0 |

### 5. Throttling (Rate Limiting)

| Komponen | Detail |
|----------|--------|
| Endpoint | `POST /api/pesan/` (kontak) |
| Batas | 100 request per jam |
| Scope | `pesan` |
| Library | `PesanThrottle` di `backend/portal/throttles.py` |

### 6. Konfigurasi Keamanan Django

| Pengaturan | Nilai | Sumber |
|------------|-------|--------|
| `SECRET_KEY` | Dari env `DJANGO_SECRET_KEY` | Wajib diisi, error jika kosong |
| `DEBUG` | `False` (default) | `config/settings.py` baris 36 |
| `ALLOWED_HOSTS` | localhost, 127.0.0.1, alfalah.pythonanywhere.com | `config/settings.py` |
| `SECURE_CONTENT_TYPE_NOSNIFF` | Aktif via middleware | `SecurityMiddleware` |
| `X_FRAME_OPTIONS` | DENY | `XFrameOptionsMiddleware` |

## Data Flow Keamanan (Autentikasi Admin)

```mermaid
sequenceDiagram
    autonumber
    participant Admin as Admin (Browser)
    participant FE as Frontend Next.js
    participant BE as Backend API Django
    participant DB as Database

    Admin->>FE: Input username & password
    FE->>BE: POST /api/auth/token/
    BE->>DB: Validasi kredensial django_user
    DB-->>BE: User valid (is_staff=True)
    BE-->>FE: access + refresh token
    FE->>FE: Simpan di sessionStorage
    
    Admin->>FE: Akses endpoint admin
    FE->>BE: Request dengan header Authorization: Bearer <token>
    BE->>BE: Validasi JWT signature & expiry
    BE->>BE: Cek IsStaffUser permission
    BE-->>FE: 200 OK (jika valid) atau 401/403 (jika invalid)
```

## Ancaman yang Teridentifikasi (Threat Model)

| Ancaman | Deskripsi | Mitigasi yang Terimplementasi | Status |
|---------|-----------|-------------------------------|--------|
| Token Churian | JWT dicuri dari sessionStorage | sessionStorage (hilang saat tab ditutup), masa berlaku singkat (30 menit) | Parsial |
| CSRF | Serangkaian permintaan palsu dari situs lain | `CsrfViewMiddleware`, `CSRF_TRUSTED_ORIGINS` | Terimplementasi |
| Brute Force Login | Percobaan login berulang | Tidak ada rate limiting pada endpoint login | BELUM |
| Spam Kontak | Pesan kontak berulang | Throttling 100/jam pada `/api/pesan/` | Terimplementasi |
| Akses Admin Tanpa Izin | User non-staff mengakses endpoint admin | `IsStaffUser` permission | Terimplementasi |
| Data Sensitif Terbocor | File `.env` dengan credential terkompromi | File `.env` tidak di-commit ke git (harus diverifikasi) | PERLU VERIFIKASI |
| Injection | SQL injection melalui input | Django ORM (parameterized query) | Terimplementasi |
| XSS | Serangkaian skrip berbahaya di input pengguna | Tidak ada sanitasi HTML eksplisit di frontend | BELUM |

## Kerentanan dan Technical Debt (Keamanan)

| ID | Masalah | Deskripsi | Rekomendasi |
|----|---------|-----------|-------------|
| SEC-001 | Tidak ada rate limiting pada login | Endpoint `/api/auth/token/` tidak dibatasi | Tambah throttling pada endpoint login |
| SEC-002 | Tidak ada sanitasi HTML | Input pengguna dapat berisi HTML/skrip | Tambah sanitasi output di frontend |
| SEC-003 | `.env` mungkin berisi credential | File `.env` di root dan backend | Pastikan `.env` dalam `.gitignore`, gunakan secret management produksi |
| SEC-004 | `wsgi.py` hardcoded path | Path `/home/alfalah/masjid-alfalah-web/backend` hardcoded | Gunakan environment variable atau path relatif |
| SEC-005 | File media disimpan lokal | Gambar disimpan di filesystem Django | Untuk produksi, gunakan object storage (S3/Supabase Storage) |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0  
**Catatan:** Secret key, password, dan token **tidak** dicetak dalam dokumentasi ini sesuai kebijakan keamanan.