# Container Diagram

Diagram kontainer menunjukkan tingkat abstraksi yang lebih tinggi, memisahkan aplikasi menjadi kontainer-kontainer terpisah.

## Diagram

```mermaid
C4Container
    title Container Diagram — Website Profil Masjid Al-Falah Baluwarti

    Person(pengguna, "Masyarakat / Jamaah", "")
    Person(admin, "Pengurus / Admin", "")

    Container_Browser(browser, "Browser Pengguna", "Chrome, Firefox, Safari, Edge", "Menjalankan aplikasi Next.js")

    Container(frontend, "Frontend Next.js 16", "JavaScript, React 19", "Halaman publik dan admin dashboard, data fetching via fetch()")

    Container(backend_api, "Backend API Django 6.1.4", "Python, Django REST Framework", "REST API, JWT auth, business logic, integrasi eksternal")

    Container(db, "Database PostgreSQL 16", "PostgreSQL (Supabase)", "Penyimpanan data aplikasi")

    Container(apiEksternal, "API Eksternal (KHGT / Jadwal Shalat)", "REST API", "Jadwal shalat dan kalender Hijriyah")

    Rel(pengguna, browser, "Mengakses via", "HTTPS")
    Rel(browser, frontend, "Memuat aplikasi", "HTTP")
    Rel(frontend, backend_api, "REST API calls", "HTTP/JSON")
    Rel(backend_api, db, "Query dan perintah", "PostgreSQL")
    Rel(backend_api, apiEksternal, "REST API calls", "HTTP/JSON")

    Rel_Neighbor(admin, browser, "Mengakses dashboard admin via", "HTTPS")
```

## Teknologi per Kontainer

| Kontainer | Teknologi | Versi |
|-----------|-----------|-------|
| Frontend | Next.js | 16.5.1 |
| Frontend | React | 19.3.1 |
| Backend | Django | 6.1.4 |
| Backend | Django REST Framework | 3.18.3 |
| Backend | SimpleJWT | 5.5.1 |
| Database | PostgreSQL | 16 (via Supabase) |
| Web Server (produksi) | Gunicorn | 27.0.1 |
| Containerisasi | Docker | — |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0