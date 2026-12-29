# Access Control — Kontrol Akses

## Ringkasan

Kontrol akses Website Profil Masjid Al-Falah Baluwarti dibagi menjadi dua tingkat:

1. **Akses Publik:** Tidak memerlukan autentikasi, dapat diakses oleh semua pengunjung.
2. **Akses Admin:** Memerlukan autentikasi JWT dan status staff, hanya untuk pengurus masjid.

## Matriks Hak Akses

| Endpoint | Metode | Akses Publik | Akses Admin (Staff) | Keterangan |
|----------|--------|--------------|---------------------|------------|
| `/api/profil/` | GET | ✅ | ✅ | Data profil organisasi |
| `/api/pengurus/` | GET | ✅ | ✅ | Daftar pengurus |
| `/api/layanan/` | GET | ✅ | ✅ | Program & layanan |
| `/api/berita/` | GET | ✅ | ✅ | Daftar berita diterbitkan |
| `/api/berita/{slug}/` | GET | ✅ | ✅ | Detail berita |
| `/api/agenda/` | GET | ✅ | ✅ | Daftar agenda |
| `/api/tautan/` | GET | ✅ | ✅ | Tautan terkait |
| `/api/pesan/` | POST | ✅ | ✅ | Kirim pesan kontak |
| `/api/jadwal-shalat/` | GET | ✅ | ✅ | Jadwal shalat |
| `/api/khgt/` | GET | ✅ | ✅ | Kalender KHGT |
| `/api/whatsapp/` | GET | ✅ | ✅ | Data WhatsApp |
| `/api/kelola/berita/` | GET, POST | ❌ | ✅ | Kelola berita (admin) |
| `/api/kelola/berita/{slug}/` | GET, PATCH, DELETE | ❌ | ✅ | Detail berita (admin) |
| `/api/kelola/agenda/` | GET, POST | ❌ | ✅ | Kelola agenda (admin) |
| `/api/kelola/agenda/{id}/` | GET, PATCH, DELETE | ❌ | ✅ | Detail agenda (admin) |
| `/api/kelola/pesan/` | GET | ❌ | ✅ | Daftar pesan masuk (admin) |
| `/api/kelola/pesan/{id}/tandai-dibaca/` | POST | ❌ | ✅ | Tandai sudah dibaca |
| `/api/auth/token/` | POST | ✅ | ✅ | Login |
| `/api/auth/token/refresh/` | POST | ✅ | ✅ | Refresh token |

## Role dan Permission

### Role: Publik (Tamu)

| Akses | Detail |
|-------|--------|
| Endpoint yang dapat diakses | Semua endpoint publik (read-only, kecuali POST `/api/pesan/`) |
| Autentikasi | Tidak diperlukan |
| Token | Tidak diperlukan |

### Role: Admin / Pengurus (Staff)

| Akses | Detail |
|-------|--------|
| Endpoint yang dapat diakses | Semua endpoint publik + semua endpoint admin (`/api/kelola/*`) |
| Autentikasi | JWT access token wajib |
| Persyaratan | `user.is_authenticated = True` dan `user.is_staff = True` |
| Penyimpanan token | `sessionStorage` browser |

## Alur Kontrol Akses Admin

```mermaid
flowchart TD
    A[User mengakses halaman admin /kelola/*] --> B{Ada token di sessionStorage?}
    B -- Tidak --> C[Redirect ke /kelola/login]
    B -- Ya --> D[Kirim request dengan header Bearer <token>]
    D --> E{Backend validasi JWT?}
    E -- Tidak (401) --> F[Hapus token, redirect ke login]
    E -- Ya --> F2{User is_staff?}
    F2 -- Tidak (403) --> G[Tampilkan "Tidak memiliki izin"]
    F2 -- Ya --> H[Request diproses, data dikembalikan]
```

## Implementasi di Kode

### Backend Permission

File: `backend/portal/permissions.py`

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

### Frontend Token Check

File: `frontend/app/kelola/page.js`

```javascript
useEffect(() => {
  const token = ambilAccessToken();
  if (!token) {
    router.replace("/kelola/login");
  } else {
    setSiap(true);
  }
}, [router]);
```

File: `frontend/app/kelola/berita/page.js` (contoh penanganan 401)

```javascript
if (err?.status === 401) {
  hapusToken();
  router.replace("/kelola/login");
}
```

## Keterbatasan

1. **Tidak ada role-based access control (RBAC) yang granular:** Hanya ada dua tingkat (publik dan staff).
2. **Tidak ada manajemen user melalui dashboard admin:** User admin dikelola melalui Django admin atau command line (`createsuperuser`).
3. **Tidak ada audit log:** Tidak ada catatan siapa yang mengakses atau mengubah data apa.
4. **Token tidak memiliki fitur "ingat saya:** Token disimpan di sessionStorage, hilang saat tab ditutup.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0