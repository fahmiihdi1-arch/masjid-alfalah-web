# Relationships — Relasi Database

## Ringkasan Relasi

Berdasarkan audit model Django di `backend/portal/models.py`, **tidak ada relasi foreign key eksplisit** yang didefinisikan antara tabel Django managed. Setiap tabel berdiri mandiri tanpa foreign key yang menghubungkannya satu sama lain.

Relasi yang ada adalah konseptual (logika aplikasi) dan tidak diimplementasikan sebagai constraint database.

## Relasi Konseptual (Logika Aplikasi)

Berikut adalah relasi yang dipahami dari konteks bisnis, meskipun tidak diimplementasikan sebagai foreign key di database:

```mermaid
erDiagram
    PROFIL ||--o{ PENGURUS : "satu organisasi memiliki banyak pengurus"
    PROFIL ||--o{ LAYANAN : "satu organisasi memiliki banyak layanan"
    PROFIL ||--o{ BERITA : "satu organisasi memiliki banyak berita"
    PROFIL ||--o{ AGENDA : "satu organisasi memiliki banyak agenda"
    PROFIL ||--o{ PESAN_MASUK : "satu organisasi menerima banyak pesan"
    PROFIL ||--o{ TAUTAN_TERKAIT : "satu organisasi memiliki banyak tautan"
```

Tabel yang terlibat dalam relasi konseptual:

| Tabel Induk | Tabel Anak | Jenis Relasi | Keterangan |
|-------------|------------|--------------|------------|
| `profil` | `pengurus` | 1:N (konseptual) | Pengurus tergolong dalam organisasi |
| `profil` | `layanan` | 1:N (konseptual) | Layanan diselenggarakan oleh organisasi |
| `profil` | `berita` | 1:N (konseptual) | Berita diterbitkan oleh organisasi |
| `profil` | `agenda` | 1:N (konseptual) | Agenda diyelola oleh organisasi |
| `profil` | `pesan_masuk` | 1:N (konseptual) | Pesan masuk untuk organisasi |
| `profil` | `tautan_terkait` | 1:N (konseptual) | Tautan terkait organisasi |

## Relasi Antara Tabel Django dan Supabase

**Tidak ada relasi langsung** antara tabel Django managed dan tabel Supabase unmanaged. Keduanya dikelola secara terpisah:

- Tabel Django: Di database default (dikonfigurasi via `SUPABASE_DB_*` atau SQLite lokal).
- Tabel Supabase: Tabel terpisah di database Supabase, diakses melalui model dengan `managed = False`.

## Relasi Internal Tabel Supabase

Berdasarkan definisi model, **tidak ada foreign key** yang didefinisikan antara tabel Supabase (`profil_masjid`, `berita`, `agenda`, `program`, `pesanjamaah`). Masing-masing tabel berdiri mandiri.

## Primary Keys

| Tabel | Tipe Primary Key | Catatan |
|-------|-----------------|---------|
| `profil` | BigAutoField | Auto-increment |
| `pengurus` | BigAutoField | Auto-increment |
| `layanan` | BigAutoField | Auto-increment |
| `berita` | BigAutoField | Auto-increment |
| `agenda` | BigAutoField | Auto-increment |
| `pesan_masuk` | BigAutoField | Auto-increment |
| `tautan_terkait` | BigAutoField | Auto-increment |
| `profil_masjid` | SmallIntegerField | PK manual, non-auto |
| `berita` (Supabase) | UUIDField | UUID |
| `agenda` (Supabase) | UUIDField | UUID |
| `program` (Supabase) | UUIDField | UUID |
| `pesanjamaah` (Supabase) | UUIDField | UUID |

## Unique Constraints

| Tabel | Kolom | Jenis Constraint |
|-------|-------|-----------------|
| `layanan` | `slug` | Unique |
| `berita` | `slug` | Unique |
| `berita` (Supabase) | `slug` | Unique |
| `agenda` (Supabase) | `slug` | Unique (nullable) |
| `program` (Supabase) | `slug` | Unique (nullable) |

## Catatan Penting

1. **Tidak ada `on_delete` behavior** karena tidak ada foreign key yang didefinisikan.
2. **Tidak ada index tambahan** selain primary key dan unique constraint yang tertulis dalam model.
3. **Tidak ada `related_name`** karena tidak ada relasi model.
4. Potensi inkonsistensi: `PesanJamaahSupabaseSerializer` mereferensikan field `status` dan `balasan` yang **tidak didefinisikan** dalam model `PesanJamaahSupabase` (NEEDS VERIFICATION).

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0