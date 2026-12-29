# Architecture Overview — Gambaran Arsitektur

## Ringkasan Arsitektur

Website Profil Masjid Al-Falah Baluwarti menggunakan arsitektur **klien-server terpisah (decoupled)** dengan tiga komponen utama:

1. **Frontend Publik (Next.js 16):** Aplikasi web yang diakses oleh masyarakat umum melalui browser.
2. **Frontend Admin (Next.js 16):** Aplikasi web yang diakses oleh pengurus masjid untuk mengelola konten.
3. **Backend API (Django 6.1.4 + DRF):** Menyediakan data melalui REST API dan autentikasi JWT.

Komponen-komponen ini berkomunikasi melalui HTTP/REST. Frontend mengakses backend menggunakan `fetch()` dengan header Authorization untuk endpoint yang memerlukan autentikasi.

## Diagram Konteks Sistem (C4 Level 1)

```mermaid
C4Context
    title System Context Diagram — Website Profil Masjid Al-Falah Baluwarti

    Person(pengguna, "Masyarakat / Jamaah", "Masyarakat umum dan jamaah masjid yang mengakses informasi publik.")
    Person(admin, "Pengurus / Admin", "Pengurus masjid yang mengelola konten melalui dashboard admin.")

    System(frontend, "Frontend Next.js", "Aplikasi web publik dan admin dashboard. Dibangun dengan Next.js 16 dan React 19.")
    System(backend, "Backend API Django", "REST API yang menyediakan data profil, berita, agenda, jadwal salat, dan autentikasi. Dibangun dengan Django 6.1.4 dan Django REST Framework.")
    System(db, "Database PostgreSQL (Supabase)", "Penyimpanan data utama. Konfigurasi mengarah ke Supabase PostgreSQL, tetapi tabel bawaan Django juga tersedia.")
    System(apiEksternal, "API Eksternal (KHGT / Jadwal Shalat)", "Menyediakan data jadwal shalat dan kalender Hijriyah/Gregorian. Fallback ke perhitungan lokal jika tidak tersedia.")

    Rel(pengguna, frontend, "Mengakses website melalui browser", "HTTPS")
    Rel(admin, frontend, "Mengakses dashboard admin melalui browser", "HTTPS")
    Rel(frontend, backend, "Meminta data melalui REST API", "HTTP/JSON")
    Rel(backend, db, "Menyimpan dan mengambil data", "PostgreSQL")
    Rel(backend, apiEksternal, "Mengambil jadwal shalat dan kalender KHGT", "HTTP/JSON")
```

## Diagram Kontainer (C4 Level 2)

```mermaid
C4Container
    title Container Diagram — Website Profil Masjid Al-Falah Baluwarti

    Person(pengguna, "Masyarakat / Jamaah", "")
    Person(admin, "Pengurus / Admin", "")

    Container_Browser(browser, "Browser Pengguna", "Chrome, Firefox, Safari, Edge", "Menjalankan aplikasi Next.js")

    Container(frontend, "Frontend Next.js 16", "JavaScript, React 19, Tailwind-like CSS", "Menampilkan halaman publik dan admin dashboard, mengambil data dari API backend")

    Container(backend, "Backend API Django 6.1.4", "Python, Django REST Framework, SimpleJWT, drf-spectacular", "Menyediakan REST API, autentikasi JWT, logika bisnis, dan integrasi API eksternal")

    Container(db, "Database PostgreSQL", "PostgreSQL 16 (Supabase)", "Menyimpan data profil, berita, agenda, pengurus, pesan, dan tabel Supabase")

    Container(apiEksternal, "API Eksternal", "REST API (KHGT, Jadwal Shalat)", "Menyediakan jadwal shalat dan kalender Hijriyah")

    Rel(pengguna, browser, "Mengakses via", "HTTPS")
    Rel(browser, frontend, "Memuat aplikasi", "HTTP")
    Rel(frontend, backend, "REST API calls", "HTTP/JSON")
    Rel(backend, db, "Query", "PostgreSQL")
    Rel(backend, apiEksternal, "REST API calls", "HTTP/JSON")

    Rel_Neighbor(admin, browser, "Mengakses dashboard admin via", "HTTPS")
```

## Tanggung Jawab Komponen

### Frontend (Next.js)

| Tanggung Jawab | Detail |
|----------------|--------|
| Rendering halaman | Server-side rendering (SSR) dan static generation untuk halaman publik. |
| State management | React state (`useState`, `useEffect`) untuk form dan data komponen. |
| Data fetching | Fungsi `ambilApi()` di `frontend/lib/api.js` menggunakan `fetch()`. |
| Autentikasi | Penyimpanan JWT di `sessionStorage` melalui `frontend/lib/auth.js`. |
| Navigasi | Next.js App Router dengan route grouping (publik dan admin). |
| Animasi | GSAP, Lenis (smooth scroll), Lottie, Vanta.js untuk efek visual. |
| Pengolahan gambar | Fungsi `urlGambar()` di `frontend/lib/media.js` untuk membuat URL absolut. |

### Backend (Django)

| Tanggung Jawab | Detail |
|----------------|--------|
| REST API | Django REST Framework dengan ViewSets dan Serializers. |
| Autentikasi | SimpleJWT untuk access dan refresh token. |
| Otorisasi | `IsStaffUser` permission untuk endpoint admin. |
| Validasi | Django model validation dan DRF serializers. |
| Business logic | Perhitungan jadwal shalat lokal, normalisasi respons API eksternal. |
| Dokumentasi API | drf-spectacular untuk OpenAPI schema dan Swagger UI. |
| File media | Django `ImageField` dengan penyimpanan filesystem lokal. |
| Cache | Django cache untuk jadwal shalat dan KHGT (1 jam). |

### Database (PostgreSQL / Supabase)

| Tanggung Jawab | Detail |
|----------------|--------|
| Penyimpanan data | Tabel Django (managed) dan tabel Supabase (unmanaged). |
| Relasi | Primary keys, foreign keys (implisit melalui Django ORM). |
| Akses | Django ORM melalui `dj-database-url` dan `psycopg2-binary`. |

## Alur Request dan Response

```mermaid
sequenceDiagram
    participant Pengguna as Pengguna / Admin
    participant Frontend as Frontend Next.js
    participant Backend as Backend API Django
    participant DB as Database PostgreSQL
    participant Ext as API Eksternal

    Pengguna->>Frontend: Akses halaman (misal /berita)
    Frontend->>Backend: GET /api/berita/
    Backend->>DB: SELECT berita WHERE status='terbit'
    DB-->>Backend: Hasil query
    Backend-->>Frontend: JSON respons (daftar berita)
    Frontend-->>Pengguna: Render halaman berita

    alt Endpoint memerlukan autentikasi (admin)
        Pengguna->>Frontend: Login (username, password)
        Frontend->>Backend: POST /api/auth/token/
        Backend-->>Frontend: Access & Refresh token
        Frontend->>Frontend: Simpan token di sessionStorage
        Frontend->>Backend: GET /api/kelola/berita/ (dengan header Authorization: Bearer <token>)
        Backend-->>Frontend: Data berita (termasuk draf)
    end

    alt Jadwal shalat
        Frontend->>Backend: GET /api/jadwal-shalat/
        Backend->>Ext: POST /sholat/schedule (API KHGT)
        alt API eksternal berhasil
            Ext-->>Backend: Data jadwal shalat
        else API eksternal gagal
            Backend->>Backend: Perhitungan lokal (rumus astronomi)
        end
        Backend-->>Frontend: Jadwal shalat + sumber data
    end
```

## Mekanisme Komunikasi Antarkomponen

| Jalur | Protokol | Format Data | Autentikasi |
|-------|----------|-------------|-------------|
| Frontend → Backend | HTTP/REST | JSON | JWT (Bearer token) untuk endpoint admin |
| Backend → Database | PostgreSQL (psycopg2) | SQL | Username/password dari `.env` |
| Backend → API Eksternal | HTTP/REST | JSON | API Key (opsional, dari `.env`) |
| Frontend → Browser | HTTP | HTML/CSS/JS | Tanpa autentikasi (publik) |

## Database Interaction

- Backend menggunakan Django ORM untuk berinteraksi dengan database.
- Tabel bawaan Django (managed): `profil`, `pengurus`, `layanan`, `berita`, `agenda`, `pesan_masuk`, `tautan_terkait`, dan tabel auth Django.
- Tabel Supabase (unmanaged, `managed = False`): `profil_masjid`, `berita`, `agenda`, `program`, `pesanjamaah`. Tabel ini hanya dibaca, tidak dikelola oleh Django migration.

## Open Architecture Questions

| ID | Pertanyaan | Status |
|----|-----------|--------|
| OAQ-01 | Apakah database production akan tetap menggunakan Supabase atau akan dipindahkan ke PostgreSQL mandiri? | OPEN |
| OAQ-02 | Apakah file media akan dipindahkan ke object storage (S3 / Supabase Storage)? | OPEN |
| OAQ-03 | Apakah autentikasi akan bermigrasi ke Supabase Auth? | OPEN |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0