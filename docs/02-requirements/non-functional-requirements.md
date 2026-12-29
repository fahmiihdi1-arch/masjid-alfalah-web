# Non-Functional Requirements — Kebutuhan Non-Fungsional

Dokumen ini mencantumkan kebutuhan non-fungsional untuk Website Profil Masjid Al-Falah Baluwarti, mencakup kinerja, keamanan, keandalan, kemudahan pengelolaan, aksesibilitas, kompatibilitas, dan memelihara.

## Daftar Kebutuhan Non-Fungsional

| ID | Kategori | Kebutuhan | Prioritas | Status | Keterangan |
|----|----------|-----------|-----------|--------|------------|
| NFR-01 | Kinerja | Halaman publik muat dalam < 3 detik pada koneksi 3G. | Tinggi | NEEDS VERIFICATION | Belum ada pengujian kinerja yang tercatat. |
| NFR-02 | Kinerja | Endpoint API merespons dalam < 2 detik. | Tinggi | NEEDS VERIFICATION | Belum ada pengujian beban API. |
| NFR-03 | Keamanan | Endpoint admin (`/api/kelola/*`) memerlukan autentikasi JWT. | Tinggi | IMPLEMENTED | `IsStaffUser` permission di `backend/portal/permissions.py`. |
| NFR-04 | Keamanan | Token JWT disimpan di sessionStorage (bukan localStorage). | Tinggi | IMPLEMENTED | `frontend/lib/auth.js`. |
| NFR-05 | Keamanan | CORS dikonfigurasi untuk origin frontend tertentu. | Tinggi | IMPLEMENTED | `CORS_ALLOWED_ORIGINS` di `backend/config/settings.py`. |
| NFR-06 | Keamanan | CSRF protection aktif untuk endpoint mutasi. | Tinggi | IMPLEMENTED | `CsrfViewMiddleware` dalam `MIDDLEWARE`. |
| NFR-07 | Keamanan | DJANGO_SECRET_KEY wajib diatur melalui environment variable. | Tinggi | IMPLEMENTED | Dicek di `backend/config/settings.py` baris 31-34. |
| NFR-08 | Keandalan | Jadwal salat memiliki fallback perhitungan lokal jika API eksternal gagal. | Tinggi | IMPLEMENTED | `backend/portal/api_ibadah.py` fungsi `_hitung_jadwal_shalat`. |
| NFR-09 | Keandalan | Cache API jadwal salat dan KHGT selama 1 jam (3600 detik). | Sedang | IMPLEMENTED | Django cache framework di `api_ibadah.py`. |
| NFR-10 | Kemudahan Pengelolaan | Admin dashboard responsif pada layar minimal 320px. | Sedang | NEEDS VERIFICATION | CSS menggunakan media query, belum diuji secara menyeluruh. |
| NFR-11 | Aksesibilitas | Kontras warna memenuhi standar dasar (hijau tua pada background krem/putih). | Rendah | IMPLEMENTED | Variabel CSS di `frontend/app/globals.css`. |
| NFR-12 | Kompatibilitas | Berjalan pada browser modern: Chrome, Firefox, Safari, Edge. | Tinggi | IMPLEMENTED | Next.js 16 dengan React 19. |
| NFR-13 | Memelihara | Dokumentasi teknis tersedia untuk developer baru. | Tinggi | IMPLEMENTED | Dokumentasi ini. |
| NFR-14 | Memelihara | Kode terstruktur dengan pemisahan komponen UI, layout, sections, widgets. | Sedang | PARTIALLY IMPLEMENTED | Komponen dalam satu folder `components/`, belum ada sub-folder ui/layout/sections. |
| NFR-15 | Skalabilitas | Backend dapat di-scale menggunakan Docker Compose dan Gunicorn. | Sedang | IMPLEMENTED | `docker-compose.yml`, `backend/Dockerfile`, Gunicorn di requirements. |
| NFR-16 | Integritas Data | Setiap pesan kontak minimal 20 karakter untuk mencegah spam ringan. | Sedang | IMPLEMENTED | `PesanSerializer.validate_pesan` di `backend/portal/serializers.py`. |

## Detail Kebutuhan Keamanan

### Autentikasi dan Otorisasi

- Mekanisme: JWT (JSON Web Token) melalui Django REST Framework SimpleJWT.
- Endpoint login: `POST /api/auth/token/` mengembalikan `access` dan `refresh` token.
- Penyimpanan token frontend: `sessionStorage` di browser.
- Akses admin: Hanya user dengan `is_staff = True` yang dapat mengakses endpoint `/api/kelola/*`.

### Lindungan Data

- Field sensitif (password) tidak dikembalikan dalam respons API.
- Gravitasi email pada formulir divalidasi sebagai format email.
- Throttling pada endpoint pesan kontak mencebrak penyalahgunaan.

### Konfigurasi Keamanan Django

| Pengaturan | Nilai | Sumber |
|------------|-------|--------|
| `SECRET_KEY` | Dari env `DJANGO_SECRET_KEY` | `backend/config/settings.py` |
| `DEBUG` | `False` secara default | `backend/config/settings.py` |
| `ALLOWED_HOSTS` | localhost, 127.0.0.1, alfalah.pythonanywhere.com | `backend/config/settings.py` |
| `CORS_ALLOWED_ORIGINS` | http://localhost:3000, http://127.0.0.1:3000 | `backend/config/settings.py` |
| `CSRF_TRUSTED_ORIGINS` | http://localhost:3000, http://127.0.0.1:3000 | `backend/config/settings.py` |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0