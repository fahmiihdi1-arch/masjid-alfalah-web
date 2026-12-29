# Feature: Admin Management — Manajemen Admin Dashboard

## Status Implementasi

**IMPLEMENTED** — Fitur admin dashboard sudah diimplementasikan dan berfungsi.

## Deskripsi

Dashboard admin menyediakan antarmuka untuk pengurus masjid dalam mengelola konten website, termasuk berita, agenda, dan pesan masuk dari jamaah. Akses dibatasi hanya untuk pengguna dengan status staff.

## Autentikasi Admin

### Login

- Halaman: `/kelola/login`
- Endpoint: `POST /api/auth/token/`
- Input: Username dan password
- Token disimpan di `sessionStorage` browser

### Logout

- Tombol logout di halaman dashboard
- Menghapus token dari `sessionStorage` dan redirect ke login

## Modul Admin

### 1. Dashboard (`/kelola/`)

File: `frontend/app/kelola/page.js`

Menampilkan tiga kartu navigasi:
- Kelola Berita
- Kelola Agenda
- Pesan Jamaah

### 2. Kelola Berita (`/kelola/berita`)

File: `frontend/app/kelola/berita/page.js`

Fitur CRUD lengkap:
- **Create:** Tambah berita baru (judul, ringkasan, isi, status, gambar)
- **Read:** Lihat daftar semua berita (termasuk draf)
- **Update:** Ubah berita esistng (PATCH)
- **Delete:** Hapus berita (DELETE)

Status publikasi: `terbit` atau `draf`.

### 3. Kelola Agenda (`/kelola/agenda`)

File: `frontend/app/kelola/agenda/page.js`

Fitur CRUD lengkap:
- **Create:** Tambah agenda baru (nama kegiatan, waktu mulai, tempat, keterangan)
- **Read:** Lihat daftar semua agenda
- **Update:** Ubah agenda esistng (PATCH)
- **Delete:** Hapus agenda (DELETE)

### 4. Kelola Pesan Masuk (`/kelola/pesan`)

File: `frontend/app/kelola/pesan/page.js`

Fitur:
- **Read:** Lihat daftar semua pesan masuk
- **Update:** Tandai pesan sebagai sudah dibaca (POST ke `/api/kelola/pesan/{id}/tandai-dibaca/`)
- Tidak dapat membuat atau menghapus pesan (read-only untuk admin)

## Endpoint Admin Backend

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/kelola/berita/` | Daftar berita | Staff |
| POST | `/api/kelola/berita/` | Buat berita | Staff |
| GET/PATCH/DELETE | `/api/kelola/berita/{slug}/` | Detail/ubah/hapus berita | Staff |
| GET | `/api/kelola/agenda/` | Daftar agenda | Staff |
| POST | `/api/kelola/agenda/` | Buat agenda | Staff |
| GET/PATCH/DELETE | `/api/kelola/agenda/{id}/` | Detail/ubah/hapus agenda | Staff |
| GET | `/api/kelola/pesan/` | Daftar pesan masuk | Staff |
| POST | `/api/kelola/pesan/{id}/tandai-dibaca/` | Tandai sudah dibaca | Staff |

## Permission

Kelas `IsStaffUser` di `backend/portal/permissions.py`:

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

## Alur Kerja Admin (Mermaid)

```mermaid
flowchart TD
    A[Admin buka /kelola/login] --> B[Masukkan username & password]
    B --> C[POST /api/auth/token/]
    C -- Sukses --> D[Simpan token, redirect /kelola/]
    C -- Gagal --> E[Tampilkan error]
    D --> F[Pilih modul: Berita / Agenda / Pesan]
    
    F -- Berita --> G[Kelola Berita: CRUD]
    F -- Agenda --> H[Kelola Agenda: CRUD]
    F -- Pesan --> I[Lihat pesan, tandai dibaca]
    
    G --> J[Token expired?]
    H --> J
    I --> J
    J -- Ya --> K[Hapus token, redirect login]
    J -- Tidak --> L[Lanjutkan operasi]
```

## Keamanan Admin

1. **Autentikasi JWT:** Token diperlukan untuk semua endpoint admin.
2. **IsStaffUser:** Hanya user staff yang dapat mengakses.
3. **Token di sessionStorage:** Hilang saat tab ditutup.
4. **401 Handling:** Jika token kadaluarsa, frontend otomatis menghapus token dan redirect ke login.

## Asumsi dan Keterbatasan

1. Tidak ada fitur manajemen user/admin (hanya menggunakan Django built-in user).
2. Tidak ada role-based access control yang lebih granular (hanya is_staff).
3. Tidak ada audit log untuk tindakan admin (siapa, kapan, mengubah apa).
4. Tidak ada fitur export/import data.
5. Tidak ada fitur manajemen profil organisasi melalui admin dashboard (hanya melalui Django admin atau database langsung).

---

**Tanggal dokumentasi:** 29 Desember 2026  
**Versi:** 1.0.0