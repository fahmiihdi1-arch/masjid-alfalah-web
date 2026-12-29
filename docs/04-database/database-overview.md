# Database Overview — Gambaran Database

## Ringkasan

Website Profil Masjid Al-Falah Baluwarti menggunakan **PostgreSQL 16** sebagai database utama, dikonfigurasi untuk terhubung ke **Supabase** melalui environment variables di `backend/.env`.

Database terdiri dari dua kategori tabel:

1. **Tabel Django (Managed):** Dikelola oleh Django migration. Tabel-tabel ini menyimpan data aplikasi inti (profil, pengurus, berita, agenda, layanan, pesan masuk, tautan terkait).
2. **Tabel Supabase (Unmanaged):** Didefinisikan di Django model dengan `managed = False`. Tabel-tabel ini ada di database Supabase eksternal dan hanya dibaca melalui Django ORM (tidak di-migrasi oleh Django).

## Konfigurasi Database

File `backend/config/settings.py` baris 170-182 mengonfigurasi database dengan engine `django.db.backends.postgresql`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('SUPABASE_DB_NAME'),
        'USER': os.getenv('SUPABASE_DB_USER'),
        'PASSWORD': os.getenv('SUPABASE_DB_PASSWORD'),
        'HOST': os.getenv('SUPABASE_DB_HOST'),
        'PORT': os.getenv('SUPABASE_DB_PORT', '5432'),
        'OPTIONS': {
            'sslmode': 'require',
        },
    }
}
```

Catatan: Meski dikonfigurasi untuk Supabase, file `backend/db.sqlite3` juga tersedia di repository, yang menunjukkan database development menggunakan SQLite secara lokal.

## Strategi Migrasi

- Satu file migrasi tersedia: `backend/portal/migrations/0001_initial.py`.
- Migrasi dibuat oleh Django 6.1.4.
- Semua model managed dibuat dalam satu migrasi awal.
- Tabel Supabase didefinisikan dengan `managed = False` dan `db_table` yang menunjuk ke tabel di Supabase.

## Daftar Tabel

| No | Nama Tabel | Sumber | Managed | Deskripsi |
|----|-----------|--------|---------|-----------|
| 1 | `profil` | Django | Ya | Profil organisasi masjid (satu baris) |
| 2 | `pengurus` | Django | Ya | Data pengurus masjid |
| 3 | `layanan` | Django | Ya | Program dan layanan masjid |
| 4 | `berita` | Django | Ya | Artikel berita masjid |
| 5 | `agenda` | Django | Ya | Jadwal kegiatan masjid |
| 6 | `pesan_masuk` | Django | Ya | Pesan kontak dari jamaah |
| 7 | `tautan_terkait` | Django | Ya | Tautan eksternal terkait |
| 8 | `profil_masjid` | Supabase | Tidak | Profil masjid dari Supabase |
| 9 | `berita` (Supabase) | Supabase | Tidak | Berita dari Supabase |
| 10 | `agenda` (Supabase) | Supabase | Tidak | Agenda dari Supabase |
| 11 | `program` (Supabase) | Supabase | Tidak | Program dari Supabase |
| 12 | `pesanjamaah` (Supabase) | Supabase | Tidak | Pesan jamaah dari Supabase |

## Diagram ERD (Mermaid)

```mermaid
erDiagram
    PROFIL ||--o{ PENGURUS : ""
    PROFIL ||--o{ LAYANAN : ""
    PROFIL ||--o{ BERITA : ""
    PROFIL ||--o{ AGENDA : ""
    PROFIL ||--o{ PESAN_MASUK : ""
    PROFIL ||--o{ TAUTAN_TERKAIT : ""
    
    PENGURUS {
        bigint id PK
        varchar nama
        varchar jabatan
        varchar periode
        image foto
        smallint urutan
    }
    
    LAYANAN {
        bigint id PK
        varchar nama
        varchar slug UK
        varchar ringkasan
        text deskripsi
        image gambar
        smallint urutan
    }
    
    BERITA {
        bigint id PK
        varchar judul
        varchar slug UK
        varchar ringkasan
        text isi
        image gambar
        datetime tanggal_terbit
        varchar status
    }
    
    AGENDA {
        bigint id PK
        varchar nama_kegiatan
        datetime waktu_mulai
        varchar tempat
        text keterangan
    }
    
    PESAN_MASUK {
        bigint id PK
        varchar nama
        varchar email
        varchar subjek
        text pesan
        datetime waktu_kirim
        boolean sudah_dibaca
    }
    
    TAUTAN_TERKAIT {
        bigint id PK
        varchar nama
        varchar url
        smallint urutan
    }
    
    PROFIL_MASJID {
        smallint id PK
        varchar nama_masjid
        text alamat
        text deskripsi
        text sejarah
        text visi
        text misi
        varchar telepon
        varchar email
        text logo_url
        text foto_url
        decimal latitude
        decimal longitude
        datetime created_at
        datetime updated_at
    }
    
    BERITA_SUPABASE {
        uuid id PK
        varchar judul
        varchar slug UK
        varchar kategori
        text ringkasan
        text konten
        text gambar_url
        varchar penulis
        varchar status
        datetime tanggal_publikasi
        datetime created_at
        datetime updated_at
    }
    
    AGENDA_SUPABASE {
        uuid id PK
        varchar nama_agenda
        varchar slug UK
        text deskripsi
        text lokasi
        datetime tanggal_mulai
        datetime tanggal_selesai
        text gambar_url
        varchar penanggung_jawab
        varchar status
        datetime created_at
        datetime updated_at
    }
    
    PROGRAM_SUPABASE {
        uuid id PK
        varchar nama_program
        varchar slug UK
        varchar kategori
        text deskripsi
        text tujuan
        text gambar_url
        date tanggal_mulai
        date tanggal_selesai
        varchar status
        datetime created_at
        datetime updated_at
    }
    
    PESAN_JAMAAH_SUPABASE {
        uuid id PK
        varchar nama
        varchar email
        varchar nomor_telepon
        varchar subjek
        text pesan
    }
```

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0