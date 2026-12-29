# Django Apps — Aplikasi Django

## Daftar Aplikasi Django

Berdasarkan `INSTALLED_APPS` di `backend/config/settings.py`, aplikasi Django yang terdaftar adalah:

| # | Aplikasi | Deskripsi |
|---|----------|-----------|
| 1 | `django.contrib.admin` | Antarmuka admin bawaan Django |
| 2 | `django.contrib.auth` | Sistem autentikasi dan otorisasi |
| 3 | `django.contrib.contenttypes` | Framework content types |
| 4 | `django.contrib.sessions` | Manajemen sesi |
| 5 | `django.contrib.messages` | Framework pesan |
| 6 | `django.contrib.staticfiles` | Manajemen file statis |
| 7 | `corsheaders` | Konfigurasi Cross-Origin Resource Sharing |
| 8 | `rest_framework` | Django REST Framework |
| 9 | `rest_framework_simplejwt` | Autentikasi JWT |
| 10 | `drf_spectacular` | Dokumentasi API otomatis (OpenAPI/Swagger) |
| 11 | `portal` | Aplikasi utama proyek (berisi semua model dan view) |

## Aplikasi `portal`

Aplikasi `portal` adalah aplikasi inti yang berisi semua model, view, serializer, dan logika bisnis untuk Website Profil Masjid Al-Falah Baluwarti.

### Model di Aplikasi `portal`

| Model | Tabel Database | Managed | Deskripsi |
|-------|---------------|---------|-----------|
| `Profil` | `profil` | Ya | Profil organisasi masjid |
| `Pengurus` | `pengurus` | Ya | Data pengurus masjid |
| `Layanan` | `layanan` | Ya | Program dan layanan masjid |
| `Berita` | `berita` | Ya | Artikel berita masjid |
| `Agenda` | `agenda` | Ya | Jadwal kegiatan masjid |
| `PesanMasuk` | `pesan_masuk` | Ya | Pesan kontak dari jamaah |
| `TautanTerkait` | `tautan_terkait` | Ya | Tautan eksternal terkait |
| `ProfilMasjid` | `profil_masjid` | Tidak | Profil masjid dari Supabase |
| `BeritaSupabase` | `berita` | Tidak | Berita dari Supabase |
| `AgendaSupabase` | `agenda` | Tidak | Agenda dari Supabase |
| `ProgramSupabase` | `program` | Tidak | Program dari Supabase |
| `PesanJamaahSupabase` | `pesanjamaah` | Tidak | Pesan jamaah dari Supabase |

### ViewSets di Aplikasi `portal`

| ViewSet | Endpoint | Deskripsi | Permission |
|---------|----------|-----------|------------|
| `ProfilView` | `/api/profil/` | Data profil (satu objek) | AllowAny |
| `PengurusViewSet` | `/api/pengurus/` | Daftar pengurus | (default) |
| `LayananViewSet` | `/api/layanan/` | Daftar layanan | (default) |
| `BeritaViewSet` | `/api/berita/` | Daftar berita diterbitkan | (default) |
| `AgendaViewSet` | `/api/agenda/` | Daftar agenda | (default) |
| `TautanViewSet` | `/api/tautan/` | Daftar tautan | (default) |
| `PesanViewSet` | `/api/pesan/` | Kirim pesan kontak | AllowAny + Throttle |
| `BeritaKelolaViewSet` | `/api/kelola/berita/` | Kelola berita (admin) | IsStaffUser |
| `AgendaKelolaViewSet` | `/api/kelola/agenda/` | Kelola agenda (admin) | IsStaffUser |
| `PesanKelolaViewSet` | `/api/kelola/pesan/` | Kelola pesan masuk (admin) | IsStaffUser |
| `ProfilMasjidSupabaseViewSet` | `/api/profil-masjid/` | Profil masjid Supabase | AllowAny |
| `BeritaSupabaseViewSet` | `/api/berita-supabase/` | Berita Supabase | AllowAny |
| `AgendaSupabaseViewSet` | `/api/agenda-supabase/` | Agenda Supabase | AllowAny |
| `ProgramSupabaseViewSet` | `/api/program/` | Program Supabase | AllowAny |
| `PesanJamaahKelolaSupabaseViewSet` | `/api/pesan-jamaah/` | Pesan jamaah Supabase | IsStaffUser |

### File Penting di Aplikasi `portal`

| File | Deskripsi |
|------|-----------|
| `models.py` | Definisi semua model Django dan Supabase |
| `views.py` | ViewSets dan API views untuk semua endpoint |
| `serializers.py` | Serializers dan validasi input/output |
| `urls.py` | URL routing aplikasi portal (DefaultRouter) |
| `permissions.py` | Kelas izin custom (`IsStaffUser`) |
| `throttles.py` | Pembatasan laju request (`PesanThrottle`) |
| `api_ibadah.py` | API jadwal shalat, KHGT, WhatsApp, ChathPT |
| `migrations/0001_initial.py` | Migrasi awal semua model managed |

## Middleware (Dari `config/settings.py`)

| Middleware | Deskripsi |
|------------|-----------|
| `corsheaders.middleware.CorsMiddleware` | Menangani CORS |
| `django.middleware.security.SecurityMiddleware` | Keamanan Django |
| `whitenoise.middleware.WhiteNoiseMiddleware` | Layanan file statis |
| `django.contrib.sessions.middleware.SessionMiddleware` | Manajemen sesi |
| `django.middleware.common.CommonMiddleware` | Middleware umum |
| `django.middleware.csrf.CsrfViewMiddleware` | Perlindungan CSRF |
| `django.contrib.auth.middleware.AuthenticationMiddleware` | Autentikasi |
| `django.contrib.messages.middleware.MessageMiddleware` | Framework pesan |
| `django.middleware.clickjacking.XFrameOptionsMiddleware` | Perlindungan clickjacking |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0