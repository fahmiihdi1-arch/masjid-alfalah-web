# Feature: Mosque News — Berita Masjid

## Status Implementasi

**IMPLEMENTED** — Fitur berita sudah diimplementasikan dan berfungsi.

## Deskripsi

Fitur berita menyediakan artikel kegiatan, informasi, dan pemberitahuan dari Masjid Al-Falah Baluwarti. Berita dapat ditampilkan secara publik (hanya yang diterbitkan) dan dikelola oleh admin melalui dashboard.

## Data Model

Model `Berita` di `backend/portal/models.py`:

| Field | Tipe | Deskripsi |
|-------|------|-----------|
| id | BigAutoField | Primary key |
| judul | CharField(200) | Judul berita |
| slug | SlugField(220) | Slug untuk URL |
| ringkasan | CharField(300) | Ringkasan singkat |
| isi | TextField | Isi lengkap berita |
| gambar | ImageField | Gambar berita |
| tanggal_terbit | DateTimeField | Tanggal publikasi |
| status | CharField(10) | `draf` atau `terbit` |

**Custom Manager:** `BeritaQuerySet.terbit()` — hanya mengembalikan berita dengan status `terbit` dan `tanggal_terbit <= waktu sekarang`.

## Endpoint Backend

### Publik

**`GET /api/berita/`** — Daftar berita

Query Parameter:

| Parameter | Tipe | Deskripsi |
|-----------|------|-----------|
| page | int | Nomor halaman (paginasi) |
| page_size | int | Ukuran halaman (default: 6) |
| search | string | Pencarian judul atau isi |

Response Contoh:

```json
{
  "count": 15,
  "next": "http://127.0.0.1:8000/api/berita/?page=2",
  "previous": null,
  "results": [
    {
      "id": 3,
      "judul": "Kajian Rutin Bulan Ini",
      "slug": "kajian-rutin-bulan-ini",
      "ringkasan": "Kajian bersama ustadz tentang tajdid...",
      "gambar": "https://backend.com/media/berita/kajian.jpg",
      "tanggal_terbit": "2026-12-28T10:00:00Z"
    }
  ]
}
```

**`GET /api/berita/{slug}/`** — Detail berita

Response Contoh:

```json
{
  "id": 3,
  "judul": "Kajian Rutin Bulan Ini",
  "slug": "kajian-rutin-bulan-ini",
  "ringkasan": "Kajian bersama ustadz tentang tajdid...",
  "gambar": "https://backend.com/media/berita/kajian.jpg",
  "tanggal_terbit": "2026-12-28T10:00:00Z",
  "isi": "Kajian rutin akan diselenggarakan..."
}
```

### Admin (Kelola)

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/kelola/berita/` | Daftar semua berita (termasuk draf) | Staff |
| POST | `/api/kelola/berita/` | Buat berita baru | Staff |
| GET | `/api/kelola/berita/{slug}/` | Detail berita | Staff |
| PATCH | `/api/kelola/berita/{slug}/` | Ubah berita | Staff |
| DELETE | `/api/kelola/berita/{slug}/` | Hapus berita | Staff |

## Implementasi Frontend

### Halaman Daftar Berita (`/berita`)

File: `frontend/app/berita/page.js`

- Mengambil data dari `GET /api/berita/` dengan `revalidate: 60`.
- Mendukung pencarian (`search` parameter) dan paginasi (`page` parameter).
- Menampilkan daftar berita menggunakan komponen `BeritaCard`.

### Komponen BeritaCard

File: `frontend/components/BeritaCard.jsx`

Menampilkan:
- Tanggal publikasi (format Indonesia)
- Gambar berita (atau placeholder jika tidak ada)
- Judul berita
- Ringkasan
- Tautan ke detail berita

### Halaman Detail Berita (`/berita/[slug]`)

File: `frontend/app/berita/[slug]/page.js`

- Mengambil data dari `GET /api/berita/{slug}/` dengan `revalidate: 120`.
- Memiliki `generateMetadata()` untuk judul halaman dinamis.
- Menampilkan judul, tanggal, gambar, dan isi lengkap berita.
- Jika berita tidak ditemukan, memanggil `notFound()` dari Next.js.

### Halaman Admin (`/kelola/berita`)

File: `frontend/app/kelola/berita/page.js`

Fitur:
- Menambah berita baru (judul, ringkasan, isi, status, gambar).
- Mengubah berita esistng (dengan PATCH).
- Menghapus berita.
- Mengatur status publikasi (terbit / draf).
- Menampilkan daftar berita dalam tabel dengan status lencana.

## Alur Publikasi Berita (Mermaid)

```mermaid
flowchart TD
    A[Admin membuat berita baru] --> B[Isi formulir: judul, ringkasan, isi, status]
    B --> C{Status?}
    C -- Terbit --> D[Slug digenerate otomatis]
    C -- Draf --> D
    D --> E[POST /api/kelola/berita/]
    E --> F[Berita tersimpan di database]
    F --> G[Jika terbit & tanggal <= sekarang: tampil publik]
    G --> H[Jika draf: hanya tampil di admin]
```

## Validasi

### Backend (`BeritaKelolaSerializer`)

- `judul`: Minimal 5 karakter (pesan error: "Judul minimal 1 karakter." — catatan: pesan tidak sesuai dengan validasi, NEEDS VERIFICATION).
- `slug`: Read-only (digenerate otomatis).

### Frontend

- Atribut HTML `required` untuk field judul dan isi.
- File gambar opsional (accept: image/*).

## Asumsi dan Keterbatasan

1. Berita dengan status `draf` tidak tampil di halaman publik.
2. Berita dengan `tanggal_terbit` di masa depan tidak tampil di halaman publik.
3. Slug dihasilkan otomatis dari judul dan tidak dapat diubah melalui admin.
4. Tidak ada fitur kategorisasi berita di model Django (hanya ada di model Supabase `BeritaSupabase` yang tidak digunakan oleh endpoint publik utama).
5. Tidak ada fitur komentar atau like pada berita.

---

**Tanggal dokumentasi:** 29 Desember 2026  
**Versi:** 1.0.0