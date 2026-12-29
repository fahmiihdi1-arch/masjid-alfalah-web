# ADR-003 — Pemilihan Database PostgreSQL (Supabase)

## Status

Disetujui (dengan catatan keterbatasan verifikasi)

## Konteks

Proyek membutuhkan database relacional untuk menyimpan data profil, berita, agenda, pengurus, dan pesan masuk. Konfigurasi `.env` backend menunjukkan penggunaan Supabase PostgreSQL.

## Keputusan

Menggunakan **PostgreSQL 16** melalui **Supabase** sebagai database utama.

## Alasan

1. **Konfigurasi aktual:** File `backend/.env` sudah mengonfigurasi `SUPABASE_DB_*` untuk koneksi ke Supabase.
2. **Relational data:** Data masjid (profil, berita, agenda, pengurus) memiliki relasi yang jelas, cocok untuk database relasional.
3. **Django ORM support:** Django memiliki dukungan bawaan untuk PostgreSQL melalui `psycopg2-binary`.
4. **Supabase fitur tambahan:** Realtime, Storage, dan Auth tersedia jika diperlukan di masa depan.

## Catatan Keterbatasan

- Tidak dapat memverifikasi langsung struktur tabel Supabase karena tidak ada akses ke Supabase dashboard.
- Tabel Supabase didefinisikan sebagai `managed = False` dalam model Django, artinya Django tidak mengelola migrasi untuk tabel tersebut.
- Tabel bawaan Django (profil, pengurus, berita, agenda, dll.) menggunakan database default yang dikonfigurasi di `DATABASES` setting.

## Konsekuensi

- Dua jenis tabel coexist: tabel Django (managed) dan tabel Supabase (unmanaged/read-only melalui Django).
- Migrasi hanya berlaku untuk tabel Django managed.
- Akses ke tabel Supabase hanya read-only melalui Django ORM.

---

**Tanggal:** 29 Desember 2026  
**Pengambil Keputusan:** Tim Arsitek Proyek