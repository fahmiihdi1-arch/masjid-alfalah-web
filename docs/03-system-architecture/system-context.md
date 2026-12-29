# System Context Diagram

Diagram konteks sistem menunjukkan hubungan antara Website Profil Masjid Al-Falah Baluwarti dengan aktor dan sistem eksternal.

## Diagram

```mermaid
C4Context
    title System Context — Website Profil Masjid Al-Falah Baluwarti

    Person(pengguna, "Masyarakat / Jamaah", "Pengunjung website publik yang ingin mengetahui jadwal salat, agenda, berita, dan profil masjid.")
    Person(admin, "Pengurus Masjid", "Staf pengurus yang mengelola konten melalui dashboard admin.")

    System(frontend, "Frontend Next.js", "Aplikasi web publik dan admin dashboard.")
    System(backend, "Backend API Django", "REST API untuk data dan autentikasi.")
    System(db, "Database PostgreSQL", "Penyimpanan data (Supabase).")
    System(apiEksternal, "API Eksternal", "KHGT dan Jadwal Shalat API.")
    System(whatsapp, "WhatsApp (wa.me)", "Layanan messaging untuk kontak sekretariat.")

    Rel(pengguna, frontend, "Mengakses", "HTTPS")
    Rel(admin, frontend, "Mengakses dashboard admin", "HTTPS")
    Rel(frontend, backend, "REST API", "HTTP/JSON")
    Rel(backend, db, "Read/Write", "PostgreSQL")
    Rel(backend, apiEksternal, "Ambil jadwal & kalender", "HTTP/JSON")
    Rel(frontend, whatsapp, "Buka tautan WhatsApp", "HTTPS")
```

## Deskripsi Singkat

- **Masyarakat / Jamaah:** Berinteraksi dengan frontend untuk melihat informasi publik.
- **Pengurus Masjid:** Berinteraksi dengan frontend melalui halaman admin (`/kelola/*`) untuk mengelola konten.
- **Frontend Next.js:** Titik utama interaksi pengguna, berkomunikasi dengan backend API.
- **Backend API Django:** Berfungsi sebagai pusat logika bisnis dan penyedia data.
- **Database PostgreSQL:** Menyimpan semua data aplikasi.
- **API Eksternal:** Digunakan untuk jadwal shalat dan kalender Hijriyah.
- **WhatsApp (wa.me):** Digunakan untuk membuka chat WhatsApp dari tombol di frontend.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0