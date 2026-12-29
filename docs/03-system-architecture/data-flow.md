# Data Flow — Aliran Data

## Alur Umum: Halaman Publik Meminta Data

```mermaid
sequenceDiagram
    autonumber
    participant Pengguna as Pengguna (Browser)
    participant FE as Frontend Next.js
    participant BE as Backend API Django
    participant DB as Database PostgreSQL
    participant Ext as API Eksternal (KHGT/Jadwal Shalat)

    Pengguna->>FE: Kunjungi halaman (misal /agenda)
    FE->>BE: GET /api/agenda/ (dengan Next: {revalidate})
    BE->>DB: SELECT * FROM agenda ORDER BY waktu_mulai
    DB-->>BE: Baris agenda
    BE-->>FE: JSON (daftar agenda)
    FE-->>Pengguna: Render halaman agenda
```

## Alur Autentikasi Admin (Login)

```mermaid
sequenceDiagram
    autonumber
    participant Admin as Admin (Browser)
    participant FE as Frontend Next.js (/kelola/login)
    participant BE as Backend API Django
    participant DB as Database PostgreSQL

    Admin->>FE: Masukkan username & password
    FE->>BE: POST /api/auth/token/ (body: username, password)
    BE->>DB: Validasi kredensial user (django_user)
    DB-->>BE: User valid / invalid
    alt Kredensil benar
        BE-->>FE: JSON {access, refresh}
        FE->>FE: Simpan token di sessionStorage
        FE->>FE: Redirect ke /kelola/
        FE-->>Admin: Dashboard admin ditampilkan
    else Kredensil salah
        BE-->>FE: HTTP 401
        FE-->>Admin: Tampilkan pesan error
    end
```

## Alur Jadwal Shalat (dengan Fallback)

```mermaid
sequenceDiagram
    autonumber
    participant FE as Frontend Next.js
    participant BE as Backend API Django
    participant Cache as Django Cache
    participant Ext as API Eksternal (KHGT)

    FE->>BE: GET /api/jadwal-shalat/?tanggal=YYYY-MM-DD
    BE->>Cache: Cek cache (key: jadwal_shalat_...)
    alt Cache hit
        Cache-->>BE: Data jadwal (cached)
        BE-->>FE: Respons JSON (sumber: cache)
    else Cache miss
        BE->>Ext: POST /sholat/schedule (payload: lat, lng, date, mode)
        alt API eksternal berhasil
            Ext-->>BE: Data jadwal shalat
            BE->>Cache: Simpan ke cache (TTL 3600s)
            BE-->>FE: JSON (sumber: khgt_api)
        else API eksternal gagal
            BE->>BE: Perhitungan lokal (_hitung_jadwal_shalat)
            BE->>Cache: Simpan ke cache (TTL 3600s)
            BE-->>FE: JSON (sumber: kalkulasi_lokal)
        end
    end
    FE-->>Pengguna: Tampilkan 5 waktu shalat + tanggal hijriyah
```

## Alur Kirim Pesan Kontak

```mermaid
sequenceDiagram
    autonumber
    participant Pengguna as Pengguna (Browser)
    participant FE as Frontend Next.js (/kontak)
    participant BE as Backend API Django
    participant DB as Database PostgreSQL

    Pengguna->>FE: Isi formulir (nama, email, subjek, pesan)
    FE->>FE: Validasi client-side (required, pesan >= 20 char)
    FE->>BE: POST /api/pesan/ (JSON body)
    BE->>BE: Validasi serializer (PesanSerializer)
    BE->>DB: INSERT INTO pesan_masuk (nama, email, subjek, pesan, waktu_kirim, sudah_dibaca)
    DB-->>BE: Insert berhasil (id baru)
    BE-->>FE: HTTP 201 Created
    FE-->>Pengguna: Notifikasi "Pesan berhasil dikirim"
```

## Alur Admin Kelola Berita (CRUD)

```mermaid
sequenceDiagram
    autonumber
    participant Admin as Admin (Browser)
    participant FE as Frontend Next.js (/kelola/berita)
    participant BE as Backend API Django
    participant DB as Database PostgreSQL

    Admin->>FE: Buka halaman Kelola Berita
    FE->>BE: GET /api/kelola/berita/ (header: Bearer <token>)
    BE->>BE: Cek permission IsStaffUser
    BE->>DB: SELECT * FROM berita
    DB-->>BE: Daftar berita
    BE-->>FE: JSON daftar berita
    FE-->>Admin: Tampilkan tabel berita

    Admin->>FE: Klik "Tambah Berita Baru", isi formulir, unggah gambar
    FE->>BE: POST /api/kelola/berita/ (FormData, header: Bearer <token>)
    BE->>BE: Validasi serializer (BeritaKelolaSerializer)
    BE->>DB: INSERT INTO berita (judul, slug, ringkasan, isi, gambar, tanggal_terbit, status)
    DB-->>BE: Insert berhasil
    BE-->>FE: HTTP 201 Created
    FE->>FE: Refresh daftar berita
    FE-->>Admin: Notifikasi "Berita baru berhasil ditambahkan"
```

## Alur Data Gambar

```
Backend (Penyimpanan)
    ├── File gambar disimpan di: /app/media/{model}/
    ├── URL relatif: /media/{model}/namafile.jpg
    └── URL absolut: https://backend-domain.com/media/{model}/namafile.jpg

Frontend (Tampilan)
    ├── Menerima URL gambar dari API (sudah absolut melalui GambarAbsolutField)
    └── Fungsi urlGambar() memastikan URL lengkap sebelum ditampilkan di <img src>
```

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0