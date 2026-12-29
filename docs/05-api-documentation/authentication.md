# Authentication — Autentikasi API

## Ringkasan

Autentikasi API menggunakan **JWT (JSON Web Token)** melalui `djangorestframework-simplejwt` versi 5.5.1.

## Endpoint Autentikasi

### 1. Mendapatkan Token (Login)

**Endpoint:** `POST /api/auth/token/`

**Deskripsi:** Mendapatkan access token dan refresh token setelah memberikan username dan password yang valid.

**Request Body:**

| Field | Tipe | Wajib | Deskripsi |
|-------|------|-------|-----------|
| username | string | Ya | Username pengguna |
| password | string | Ya | Password pengguna |

**Response (200 OK):**

```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

**Response (401 Unauthorized):**

```json
{
  "detail": "No active account found with the given credentials"
}
```

### 2. Refresh Token

**Endpoint:** `POST /api/auth/token/refresh/`

**Deskripsi:** Mendapatkan access token baru menggunakan refresh token yang masih berlaku.

**Request Body:**

| Field | Tipe | Wajib | Deskripsi |
|-------|------|-------|-----------|
| refresh | string | Ya | Refresh token yang valid |

**Response (200 OK):**

```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

Karena `ROTATE_REFRESH_TOKENS` dan `BLACKLIST_AFTER_ROTATION` aktif, refresh
token lama langsung diblacklist dan frontend **wajib menyimpan refresh token
baru** dari respons ini.

### 3. Identitas Pengguna

**Endpoint:** `GET /api/auth/me/`

**Header:** `Authorization: Bearer <access_token>`

**Response (200 OK):**

```json
{
  "id": 1,
  "username": "pengurus",
  "email": "pengurus@example.com",
  "first_name": "",
  "last_name": "",
  "is_staff": true
}
```

### 4. Logout

**Endpoint:** `POST /api/auth/logout/`

**Header:** `Authorization: Bearer <access_token>`

**Request Body:**

```json
{ "refresh": "<refresh_token>" }
```

**Response:** `204 No Content` jika berhasil (refresh token diblacklist).
Mengembalikan `400 {"detail": "..."}` jika refresh token tidak valid, sudah
kedaluwarsa, atau bukan milik pengguna yang login.

## Penyimpanan Token di Frontend

Token disimpan di **`sessionStorage`** browser (bukan `localStorage`), yang berarti token akan hilang saat tab browser ditutup.

File: `frontend/lib/auth.js`

```javascript
const KUNCI_ACCESS = "masjid_access_token";
const KUNCI_REFRESH = "masjid_refresh_token";

export function simpanToken({ access, refresh }) {
  if (typeof window === "undefined") return;
  if (access) window.sessionStorage.setItem(KUNCI_ACCESS, access);
  if (refresh) window.sessionStorage.setItem(KUNCI_REFRESH, refresh);
}

export function ambilAccessToken() {
  if (typeof window === "undefined") return "";
  return window.sessionStorage.getItem(KUNCI_ACCESS) || "";
}

export function hapusToken() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(KUNCI_ACCESS);
  window.sessionStorage.removeItem(KUNCI_REFRESH);
}
```

## Penggunaan Token dalam Request

Token dikirim dalam header `Authorization` untuk setiap request ke endpoint admin:

```
Authorization: Bearer <access_token>
```

File: `frontend/lib/api.js` — fungsi `ambilApi()` menambahkan header otomatis jika parameter `token` disediakan.

## Otorisasi Admin

Endpoint admin (`/api/kelola/*`) menggunakan permission class `IsStaffUser`:

File: `backend/portal/permissions.py`

```python
class IsStaffUser(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.is_staff
        )
```

Hanya pengguna yang terautentikasi dan memiliki `is_staff = True` yang dapat mengakses endpoint admin.

## Alur Autentikasi (Mermaid)

```mermaid
sequenceDiagram
    autonumber
    participant Admin as Admin (Browser)
    participant FE as Frontend Next.js
    participant BE as Backend API Django
    participant DB as Database (django_user)

    Admin->>FE: Masukkan username & password di /kelola/login
    FE->>BE: POST /api/auth/token/ (body: {username, password})
    BE->>DB: Validasi kredensial
    DB-->>BE: User valid (is_staff=True)
    BE-->>FE: JSON {access, refresh}
    FE->>FE: Simpan token ke sessionStorage
    FE->>FE: Redirect ke /kelola/
    
    Admin->>FE: Klik "Kelola Berita"
    FE->>BE: GET /api/kelola/berita/ (header: Bearer <access>)
    BE->>BE: Cek permission IsStaffUser
    BE-->>FE: JSON daftar berita (termasuk draf)
    FE-->>Admin: Tampilkan dashboard kelola berita
```

## Token Lifetimes

Dikonfigurasi di `backend/config/settings.py` baris 146-149:

| Token | Masa Berlaku |
|-------|-------------|
| Access Token | 30 menit |
| Refresh Token | 1 hari |

## Keamanan

- Token disimpan di `sessionStorage` (tidak persists setelah tab ditutup).
- Endpoint admin memerlukan `is_staff` status.
- Throttling diterapkan pada endpoint pesan kontak (100 request/jam).
- Endpoint berbasis JWT tidak memerlukan CSRF token; CSRF protection tetap
  aktif untuk admin Django berbasis sesi.
- Panduan integrasi lengkap untuk frontend: [frontend-integration.md](frontend-integration.md).

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0