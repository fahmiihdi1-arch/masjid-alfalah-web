# RLS Policies — Kebijakan Row Level Security

## Ringkasan

Berdasarkan audit source code, **tidak ada kebijakan Row Level Security (RLS) yang didefinisikan** dalam kode Django atau migration yang tersedia.

Database PostgreSQL (Supabase) biasanya mendukung RLS, namun implementasi RLS tidak ditemukan dalam:
- File migration `backend/portal/migrations/0001_initial.py`
- Model Django `backend/portal/models.py`
- Konfigurasi settings `backend/config/settings.py`

## Implikasi

- Semua query yang dilakukan melalui Django ORM mengakses data berdasarkan permission Django (tidak melalui RLS database).
- Akses ke data diatur oleh Django permission classes (misal `IsStaffUser` untuk endpoint admin).
- Jika database production menggunakan Supabase, RLS perlu dikonfigurasi secara terpisah di Supabase dashboard jika diperlukan untuk keamanan tambahan.

## Rekomendasi (Target State)

Untuk produksi, disarankan untuk:

1. Mengaktifkan RLS di Supabase untuk tabel sensitif (`pesan_masuk`, `profil_masjid`, dll.).
2. Membuat policy RLS yang membatasi akses berdasarkan role pengguna.
3. Memastikan API key Supabase yang digunakan memiliki hak akses yang sesuai.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0  
**Status:** NEEDS VERIFICATION — Tidak dapat memverifikasi RLS di Supabase dashboard karena tidak ada akses langsung.