# Authentication & Authorization — Autentikasi dan Otorisasi

## Ringkasan

Backend Django menggunakan **JWT (JSON Web Token)** untuk autentikasi dan **Django Permission Classes** untuk otorisasi. Autentikasi diterapkan melalui Django REST Framework SimpleJWT.

## Autentikasi (Authentication)

### Mekanisme

1. User mengirim username dan password ke `POST /api/auth/token/`.
2. Django SimpleJWT memvalidasi kredensial.
3. Jika valid, mengembalikan `access` token dan `refresh` token.
4. Access token digunakan untuk mengautentikasi request berikutnya melalui header `Authorization: Bearer <access_token>`.
5. Access token berlaku 30 menit. Refresh token berlaku 1 hari.

### Konfigurasi JWT

Dikonfigurasi di `backend/config/settings.py` baris 146-149:

```python
SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=30),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=1),
}
```

### Endpoint Autentikasi

| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/auth/token/` | POST | Mendapatkan access dan refresh token |
| `/api/auth/token/refresh/` | POST | Refresh access token menggunakan refresh token |

### Penyimpanan Token di Frontend

Token disimpan di **`sessionStorage`** browser melalui `frontend/lib/auth.js`:
- `masjid_access_token` — Access token
- `masjid_refresh_token` — Refresh token

Token akan hilang saat tab browser ditutup (sessionStorage behavior).

## Otorisasi (Authorization)

### Permission Classes

#### `IsStaffUser` (`backend/portal/permissions.py`)

```python
class IsStaffUser(BasePermission):
    message = "Anda tidak memiliki izin untuk mengakses fitur ini."
    
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.is_staff
        )
```

Hanya user yang terautentikasi dan `is_staff = True` yang lolos permission ini.

#### `AllowAny` (Default)

Digunakan untuk endpoint publik yang tidak memerlukan autentikasi.

### Penerapan Permission per Endpoint

| Endpoint Group | Permission | Keterangan |
|----------------|------------|------------|
| `/api/profil/` | AllowAny | Publik, tanpa login |
| `/api/pengurus/` | Default (AllowAny via DRF setting) | Publik |
| `/api/layanan/` | Default (AllowAny) | Publik |
| `/api/berita/` | Default (AllowAny) | Publik |
| `/api/agenda/` | Default (AllowAny) | Publik |
| `/api/pesan/` | AllowAny + Throttle | Publik, hanya POST |
| `/api/jadwal-shalat/` | AllowAny | Publik |
| `/api/khgt/` | AllowAny | Publik |
| `/api/whatsapp/` | AllowAny | Publik |
| `/api/kelola/berita/` | IsStaffUser | Hanya admin staff |
| `/api/kelola/agenda/` | IsStaffUser | Hanya admin staff |
| `/api/kelola/pesan/` | IsStaffUser | Hanya admin staff |

### Konfigurasi DRF Default Permission

Di `backend/config/settings.py` baris 129-130:

```python
"DEFAULT_PERMISSION_CLASSES": [
    "rest_framework.permissions.AllowAny"
]
```

Defaultnya adalah `AllowAny`, artinya endpoint tanpa permission class eksplisit akan bersifat publik.

## Alur Autentikasi Admin (Sequence)

```mermaid
sequenceDiagram
    autonumber
    participant Admin as Admin (Browser)
    participant FE as Frontend Next.js
    participant BE as Backend API Django
    participant DB as Database (django_user)

    Admin->>FE: Masukkan username & password
    FE->>BE: POST /api/auth/token/ {username, password}
    BE->>DB: Cek user & password
    DB-->>BE: User valid, is_staff=True
    BE-->>FE: {access, refresh}
    FE->>FE: Simpan ke sessionStorage
    
    Admin->>FE: Akses /api/kelola/berita/
    FE->>BE: GET /api/kelola/berita/ (Header: Bearer <access>)
    BE->>BE: Validasi JWT token
    BE->>BE: Cek IsStaffUser permission
    BE-->>FE: Data berita (200 OK)
    
    alt Token expired (401)
        FE->>FE: Hapus token dari sessionStorage
        FE->>FE: Redirect ke /kelola/login
    end
```

## Otorisasi di Frontend

Frontend memeriksa keberadaan token sebelum mengakses halaman admin:

1. `DashboardKelolaPage`: Memeriksa token saat mount. Jika tidak ada, redirect ke `/kelola/login`.
2. `KelolaBeritaPage`, `KelolaAgendaPage`, `KelolaPesanPage`: Memeriksa token sebelum setiap operasi API. Jika 401, hapus token dan redirect ke login.

## Keamanan Tambahan

### CSRF Protection

`CsrfViewMiddleware` aktif dalam `MIDDLEWARE` setting, melindungi endpoint mutasi dari serangan CSRF.

### CORS Configuration

Dikonfigurasi di `config/settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]

CSRF_TRUSTED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]
```

### Throttling

Endpoint `POST /api/pesan/` menggunakan `PesanThrottle` (100 request per jam) untuk mencegah spam.

### SECRET_KEY

`DJANGO_SECRET_KEY` wajib diatur melalui environment variable. Jika kosong, Django akan menimbulkan `ImproperlyConfigured` error saat aplikasi dimulai.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0