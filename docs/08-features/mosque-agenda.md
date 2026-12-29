# Feature: Mosque Agenda — Agenda Kegiatan Masjid

## Status Implementasi

**IMPLEMENTED** — Fitur agenda kegiatan sudah diimplementasikan dan berfungsi.

## Deskripsi

Fitur agenda menampilkan jadwal kegiatan keagamaan dan sosial yang diselenggarakan oleh Masjid Al-Falah Baluwarti, seperti kajian, majelis taklim, dan acara lainnya.

## Data Model

Model `Agenda` di `backend/portal/models.py`:

| Field | Tipe | Deskripsi |
|-------|------|-----------|
| id | BigAutoField | Primary key |
| nama_kegiatan | CharField(200) | Nama kegiatan |
| waktu_mulai | DateTimeField | Waktu mulai kegiatan |
| tempat | CharField(200) | Tempat kegiatan |
| keterangan | TextField | Keterangan tambahan |

## Endpoint Backend

**`GET /api/agenda/`** (Publik)

Query Parameter:

| Parameter | Nilai | Deskripsi |
|-----------|-------|-----------|
| waktu | `akan-datang` | Hanya agenda yang akan datang |
| waktu | `selesai` | Hanya agenda yang sudah selesai |
| (kosong) | — | Semua agenda |

Response Contoh:

```json
[
  {
    "id": 1,
    "nama_kegiatan": "Kajian Menjelang Berbuka Puasa",
    "waktu_mulai": "2026-12-30T17:00:00Z",
    "tempat": "Masjid Al-Falah Baluwarti",
    "keterangan": "Kajian bersama sebelum waktu berbuka puasa."
  }
]
```

## Endpoint Admin

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/kelola/agenda/` | Daftar semua agenda | Staff |
| POST | `/api/kelola/agenda/` | Buat agenda baru | Staff |
| GET | `/api/kelola/agenda/{id}/` | Detail agenda | Staff |
| PATCH | `/api/kelola/agenda/{id}/` | Ubah agenda | Staff |
| DELETE | `/api/kelola/agenda/{id}/` | Hapus agenda | Staff |

## Implementasi Frontend

### Halaman Publik (`/agenda`)

File: `frontend/app/agenda/page.js`

- Mengambil data dari `GET /api/agenda/` dengan `revalidate: 60`.
- Menampilkan daftar agenda menggunakan komponen `AgendaCard`.
- Setiap kartu menampilkan tanggal, waktu, tempat, dan keterangan.

### Komponen AgendaCard

File: `frontend/components/AgendaCard.jsx`

Menampilkan:
- Tanggal (format Indonesia, weekday lengkap)
- Waktu (format 24 digit)
- Nama kegiatan
- Tempat
- Keterangan

### Halaman Admin (`/kelola/agenda`)

File: `frontend/app/kelola/agenda/page.js`

Fitur:
- Menambah agenda baru (nama kegiatan, waktu mulai, tempat, keterangan).
- Mengubah agenda esistng.
- Menghapus agenda.
- Menampilkan daftar agenda dalam tabel.

## Alur CRUD Admin (Mermaid)

```mermaid
flowchart TD
    A[Admin buka /kelola/agenda] --> B[Muat daftar agenda dari API]
    B --> C[Tampilkan tabel agenda]
    C --> D{Tindakan?}
    D -->|Tambah| E[Isi formulir agenda baru]
    D -->|Edit| F[Isi formulir dengan data esistng]
    D -->|Hapus| G[Konfirmasi hapus]
    E --> H[POST /api/kelola/agenda/]
    F --> I[PATCH /api/kelola/agenda/{id}/]
    G --> J[DELETE /api/kelola/agenda/{id}/]
    H --> K[Refresh daftar]
    I --> K
    J --> K
```

## Validasi

Backend tidak memiliki validasi tambahan di luar validasi model Django standar (field wajib diisi). Frontend menggunakan atribut HTML `required` untuk field nama_kegiatan dan waktu_mulai.

## Asumsi dan Keterbatasan

1. Tidak ada filter berdasarkan kategori agenda.
2. Tidak ada fitur pengingat atau notifikasi agenda.
3. Tidak ada integrasi dengan kalender eksternal (Google Calendar, dll.).
4. Agenda hanya tersedia dalam bahasa Indonesia.

---

**Tanggal dokumentasi:** 29 Desember 2026  
**Versi:** 1.0.0