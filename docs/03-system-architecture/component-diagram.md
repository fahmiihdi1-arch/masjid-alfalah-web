# Component Diagram — Backend (Django)

Diagram komponen menampilkan struktur internal backend API Django.

## Diagram

```mermaid
graph TB
    subgraph Client ["Klien (Frontend Next.js / Browser)"]
        UI[Halaman Publik & Admin]
        APIClient[fetch() / ambilApi()]
    end

    subgraph Django ["Backend API Django"]
        URL[config/urls.py — URL Routing]
        Admin[Django Admin]
        Auth[SimpleJWT — Token Obtain & Refresh]
        Docs[drf-spectacular — Schema & Swagger]

        subgraph Portal ["Aplikasi portal"]
            Views[views.py — ViewSets & API Views]
            Serializers[serializers.py — Serializers]
            Models[models.py — Django Models]
            Permissions[permissions.py — IsStaffUser]
            Throttles[throttles.py — PesanThrottle]
            API_Ibadah[api_ibadah.py — Jadwal Shalat, KHGT, WhatsApp]
        end

        subgraph Config ["Konfigurasi"]
            Settings[config/settings.py — Settings]
            WSGI[config/wsgi.py — WSGI Application]
        end
    end

    subgraph DB ["Database PostgreSQL (Supabase)"]
        DjangoTables[Tabel Django: profil, pengurus, layanan, berita, agenda, pesan_masuk, tautan_terkait]
        SupabaseTables[Tabel Supabase: profil_masjid, berita, agenda, program, pesanjamaah]
    end

    Client -->|HTTP Request| URL
    URL -->|Route ke| Views
    URL -->|Route ke| Admin
    URL -->|Route ke| Auth
    URL -->|Route ke| Docs
    URL -->|Route ke| API_Ibadah

    Views -->|Menggunakan| Serializers
    Views -->|Menggunakan| Permissions
    Views -->|Menggunakan| Throttles
    Views -->|Query| Models
    Models -->|ORM| DjangoTables
    Models -->|ORM (unmanaged)| SupabaseTables

    API_Ibadah -->|HTTP Request| Ext[API Eksternal KHGT / Jadwal Shalat]
    API_Ibadah -->|Cache| Cache[(Django Cache)]
```

## Deskripsi Komponen

| Komponen | File | Tanggung Jawab |
|----------|------|----------------|
| URL Routing | `backend/config/urls.py` | Mendefinisikan semua endpoint API dan routing. |
| ViewSets & API Views | `backend/portal/views.py` | Logika tampilan API, query database, respons. |
| Serializers | `backend/portal/serializers.py` | Serialisasi/deserialisasi data, validasi input. |
| Models | `backend/portal/models.py` | Definisi model data Django dan tabel Supabase. |
| Permissions | `backend/portal/permissions.py` | Kontrol akses (`IsStaffUser`). |
| Throttles | `backend/portal/throttles.py` | Pembatasan laju request (`PesanThrottle`). |
| API Ibadah | `backend/portal/api_ibadah.py` | Jadwal shalat, KHGT, WhatsApp, ChathPT. |
| Settings | `backend/config/settings.py` | Konfigurasi Django (database, CORS, JWT, dll.). |
| WSGI | `backend/config/wsgi.py` | Entry point aplikasi untuk server produksi. |

## Data Flow Internal

1. Request masuk ke `config/urls.py`.
2. URL dicocokkan dengan view di `portal/views.py` atau fungsi di `portal/api_ibadah.py`.
3. View menggunakan serializer dari `portal/serializers.py` untuk memproses data.
4. Model dari `portal/models.py` berinteraksi dengan database melalui Django ORM.
5. Respons dikembalikan ke klien dalam format JSON.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0