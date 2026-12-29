# Portal Masjid Al-Falah Baluwarti

Aplikasi web *full-stack* untuk mengelola informasi profil, program, berita, agenda, pesan jamaah, jadwal sholat, serta *dashboard* pengurus Masjid Al-Falah Baluwarti.

---

## 1. Anggota Tim
| No | Nama Lengkap | NIM |
|---|---|---|
| 1 | Ikhsan Yusuf Hidayat | L200240157 |
| 2 | Ihdi Fahmi Syahputra | L200240175 |


---

## 2. PRM / AUM yang Dipilih & Sumber Data
- **Nama:** Masjid Al-Falah Baluwarti
- **Jenis:** Masjid
- **Wilayah:** Baluwarti, Surakarta, Jawa Tengah
- **Organisasi Induk:** PRM Baluwarti 
- **Pengurus Pemberi Izin:** Bapak Gimam, sebagai ketua takmir Masjid Alfalah Baluwarti

### Tabel Sumber Data
| Jenis Data | Sumber Data | Keterangan / Izin |
|---|---|---|
| Profil Masjid | Dokumen Takmir | Disetujui oleh Takmir Masjid Al Falah (Bapak Gimam) |
| Program, Berita & Agenda | Dokumentasi Masjid | Disetujui oleh Takmir Masjid Al Falah (Bapak Gimam) |
| Jadwal Sholat & KHGT | API Eksternal  | Data dinamis otomatis |
| Foto & Aset Media | Dokumentasi Pribadi dan Takmir] | Digunakan untuk keperluan akademik & publikasi |

---

## 3. Kode yang Dipakai Ulang dari Tugas 1
Tidak ada kode yang dipakai ulang dari Tugas 1.

---

## 4. Tabel Kontribusi

| Anggota | Kontribusi Utama | Persentase |
|---|---|---|
| Ikhsan Yusuf Hidayat | Backend Django, REST API, Database, Docker, Deployment API | 50% |
| Ihdi Fahmi Syahputra | Frontend Next.js, Integrasi API, Dashboard Admin, Deployment Vercel & DNS | 50% |

---

## 5. Diagram Arsitektur
```text
[Browser / Jamaah & Pengurus]
        │
        ▼ (HTTPS)
┌────────────────────────────────────┐
│  Frontend (Next.js)                │
│  Platform : Vercel                 │
│  Domain   : [domain-anda.com]      │
└─────────────────┬──────────────────┘
                  │ REST API (HTTPS / JSON)
                  ▼
┌────────────────────────────────────┐
│  Backend API (Django REST)         │
│  Platform : [Railway / Render / VPS]│
│  Domain   : [api.domain-anda.com]  │
└───────┬────────────────────┬───────┘
        │                    │
        ▼                    ▼
┌───────────────┐    ┌──────────────────────────┐
│   Database    │    │     Object Storage       │
│ [PostgreSQL / │    │ [Cloudinary / S3 / R2 /  │
│    SQLite]    │    │   Supabase Storage]      │
└───────────────┘    └──────────────────────────┘
