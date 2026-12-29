# References — Referensi

Dokumen ini mencantumkan referensi yang digunakan dalam penyusunan dokumentasi Website Profil Masjid Al-Falah Baluwarti.

## Referensi Internal (Repository)

| # | File | Deskripsi |
|---|------|-----------|
| R-01 | `backend/config/settings.py` | Konfigurasi Django (database, CORS, JWT, middleware) |
| R-02 | `backend/config/urls.py` | URL routing utama backend |
| R-03 | `backend/manage.py` | Entry point manajemen Django |
| R-04 | `backend/requirements.txt` | Daftar dependensi Python |
| R-05 | `backend/portal/models.py` | Definisi model data Django dan Supabase |
| R-06 | `backend/portal/views.py` | ViewSets dan API views |
| R-07 | `backend/portal/serializers.py` | Serializers dan validasi |
| R-08 | `backend/portal/urls.py` | URL routing aplikasi portal |
| R-09 | `backend/portal/api_ibadah.py` | API jadwal shalat, KHGT, WhatsApp |
| R-10 | `backend/portal/permissions.py` | Kelas izin (`IsStaffUser`) |
| R-11 | `backend/portal/throttles.py` | Pembatasan laju request |
| R-12 | `backend/portal/migrations/0001_initial.py` | Migrasi awal database |
| R-13 | `backend/Dockerfile` | Docker image backend |
| R-14 | `backend/.env` | Variabel environment backend |
| R-15 | `docker-compose.yml` | Orkestrasi layanan Docker |
| R-16 | `frontend/package.json` | Daftar dependensi Node.js |
| R-17 | `frontend/next.config.mjs` | Konfigurasi Next.js |
| R-18 | `frontend/app/layout.js` | Root layout Next.js |
| R-19 | `frontend/app/page.js` | Halaman beranda |
| R-20 | `frontend/app/profil/page.js` | Halaman profil |
| R-21 | `frontend/app/berita/page.js` | Halaman daftar berita |
| R-22 | `frontend/app/berita/[slug]/page.js` | Halaman detail berita |
| R-23 | `frontend/app/agenda/page.js` | Halaman agenda |
| R-24 | `frontend/app/layanan/page.js` | Halaman layanan |
| R-25 | `frontend/app/kontak/page.js` | Halaman kontak |
| R-26 | `frontend/app/kelola/page.js` | Dashboard admin |
| R-27 | `frontend/app/kelola/login/page.js` | Login admin |
| R-28 | `frontend/app/kelola/berita/page.js` | Kelola berita admin |
| R-29 | `frontend/app/kelola/agenda/page.js` | Kelola agenda admin |
| R-30 | `frontend/app/kelola/pesan/page.js` | Kelola pesan admin |
| R-31 | `frontend/lib/api.js` | Fungsi data fetching |
| R-32 | `frontend/lib/auth.js` | Manajemen token JWT |
| R-33 | `frontend/lib/media.js` | Fungsi URL gambar |
| R-34 | `frontend/app/globals.css` | CSS global |
| R-35 | `frontend/components/*.jsx` | Semua komponen React |

## Referensi Eksternal (Standar dan Dokumentasi)

| # | Sumber | URL | Deskripsi |
|---|--------|-----|-----------|
| E-01 | Django Documentation | https://docs.djangoproject.com/ | Dokumentasi resmi Django |
| E-02 | Django REST Framework | https://www.django-rest-framework.org/ | Dokumentasi DRF |
| E-03 | SimpleJWT | https://django-rest-framework-simplejwt.readthedocs.io/ | Dokumentasi JWT untuk DRF |
| E-04 | drf-spectacular | https://drf-spectacular.readthedocs.io/ | Dokumentasi OpenAPI untuk DRF |
| E-05 | Next.js Documentation | https://nextjs.org/docs | Dokumentasi resmi Next.js |
| E-06 | React Documentation | https://react.dev | Dokumentasi resmi React |
| E-07 | ISO/IEC/IEEE 29148 | — | Standar Requirements Engineering |
| E-08 | ISO/IEC/IEEE 42010 | — | Standar Architecture Description |
| E-09 | ISO/IEC 25010 | — | Standar Software Product Quality |
| E-10 | C4 Model | https://c4model.com/ | Model visualisasi arsitektur perangkat lunak |
| E-11 | OpenAPI Specification | https://www.openapis.org/ | Spesifikasi untuk dokumentasi API |
| E-12 | OWASP Top 10 | https://owasp.org/www-project-top-ten/ | Daftar 10 risiko keamanan web teratas |
| E-13 | Conventional Commits | https://www.conventionalcommits.org/ | Konvensi pesan commit |

## Referensi Domain

| # | Sumber | Deskripsi |
|---|--------|-----------|
| D-01 | KHGT Muhammadiyah | https://khgt.muhammadiyah.or.id — Sumber kalender Hijriyah/Gregorian |
| D-02 | Muhammadiyah | Organisasi Islam yang menjadi induk Masjid Al-Falah |
| D-03 | Masjid Al-Falah Baluwarti | Lokasi fisik di Baluwarti, Pasar Kliwon, Surakarta |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0