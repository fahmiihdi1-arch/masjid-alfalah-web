# Environment Configuration — Konfigurasi Lingkungan

Dokumen ini mencantumkan semua environment variables yang digunakan dalam Website Profil Masjid Al-Falah Baluwarti, dikelompokkan berdasarkan komponen.

## Backend Environment Variables

File: `backend/.env`

| Variabel | Contoh Nilai | Wajib | Deskripsi |
|----------|--------------|-------|-----------|
| `DJANGO_SECRET_KEY` | `django-insecure-...` | Ya | Kunci rahasia Django untuk keamanan |
| `DEBUG` | `False` | Tidak | Mode debug (aktifkan hanya di development) |
| `ALLOWED_HOSTS` | `localhost,127.0.0.1` | Tidak | Daftar host yang diizinkan |
| `SUPABASE_DB_NAME` | `postgres` | Ya | Nama database |
| `SUPABASE_DB_USER` | `postgres.xxx` | Ya | Username database |
| `SUPABASE_DB_PASSWORD` | `xxxxxxxx` | Ya | Password database |
| `SUPABASE_DB_HOST` | `aws-1-xx.pooler.supabase.com` | Ya | Host database |
| `SUPABASE_DB_PORT` | `5432` | Tidak | Port database (default: 5432) |
| `KHGT_API_URL` | `https://khgt.muhammadiyah.or.id/api` | Tidak | URL API KHGT |
| `KHGT_API_KEY` | `` | Tidak | API Key KHGT |
| `JADWAL_SHALAT_API_URL` | `` | Tidak | URL API jadwal shalat |
| `JADWAL_SHALAT_API_KEY` | `` | Tidak | API Key jadwal shalat |
| `MASJID_LOKASI_NAMA` | `Surakarta` | Tidak | Nama lokasi masjid |
| `MASJID_LINTANG` | `-7.5755` | Tidak | Lintang geografis masjid |
| `MASJID_BUJUR` | `110.8243` | Tidak | Bujur geografis masjid |
| `MASJID_ZONA_WAKTU` | `7` | Tidak | Zona waktu (UTC+) |
| `WHATSAPP_NOMOR` | `6281234567890` | Tidak | Nomor WhatsApp sekretariat |
| `WHATSAPP_LABEL` | `Sekretariat & Layanan Jamaah Masjid` | Tidak | Label kontak WhatsApp |
| `WHATSAPP_PESAN_AWAL` | `Assalamu'alaikum...` | Tidak | Pesan awal WhatsApp |

## Frontend Environment Variables

File: `frontend/.env.local`

| Variabel | Contoh Nilai | Wajib | Deskripsi |
|----------|--------------|-------|-----------|
| `API_BASE_URL` | `http://localhost:8000` | Ya | URL backend API untuk server-side |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8000` | Ya | URL backend API untuk client-side |

## Root Environment Variables

File: `.env` (di root project)

| Variabel | Contoh Nilai | Deskripsi |
|----------|--------------|-----------|
| `POSTGRES_DB` | `masjid_al_falah_prod` | Nama database PostgreSQL (untuk Docker) |
| `POSTGRES_USER` | `masjid_admin` | Username PostgreSQL (untuk Docker) |
| `POSTGRES_PASSWORD` | `xxxxxxxx` | Password PostgreSQL (untuk Docker) |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` | URL API untuk frontend (untuk Docker) |

## Contoh File `.env` Backend

```env
DJANGO_SECRET_KEY=django-insecure-ubah-di-produksi-2026
DEBUG=False
ALLOWED_HOSTS=localhost,127.0.0.1,alfalah.pythonanywhere.com

SUPABASE_DB_NAME=postgres
SUPABASE_DB_USER=postgres.ylzctwxxulazunvczncl
SUPABASE_DB_PASSWORD=alfalahbaluwarti123
SUPABASE_DB_HOST=aws-1-eu-west-1.pooler.supabase.com
SUPABASE_DB_PORT=5432

KHGT_API_URL=https://khgt.muhammadiyah.or.id/api
KHGT_API_KEY=
JADWAL_SHALAT_API_URL=
JADWAL_SHALAT_API_KEY=

MASJID_LOKASI_NAMA=Surakarta
MASJID_LINTANG=-7.5755
MASJID_BUJUR=110.8243
MASJID_ZONA_WAKTU=7

WHATSAPP_NOMOR=6281234567890
WHATSAPP_LABEL=Sekretariat & Layanan Jamaah Masjid
WHATSAPP_PESAN_AWAL=Assalamu'alaikum warahmatullahi wabarakatuh, saya ingin bertanya terkait kegiatan/layanan masjid.
```

## Contoh File `.env.local` Frontend

```env
API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Prioritas Pengambilan Environment (Frontend)

Fungsi `apiUrl()` di `frontend/lib/api.js`:

```javascript
const URL_PUBLIK = process.env.NEXT_PUBLIC_API_URL || "https://alfalah.pythonanywhere.com/api";
const URL_INTERNAL = process.env.API_INTERNAL_URL || "https://alfalah.pythonanywhere.com/api";

export function apiUrl(path) {
  const base = typeof window === "undefined" ? URL_INTERNAL : URL_PUBLIK;
  return `${base.replace(/\/$/, "")}/${String(path || "").replace(/^\//, "")}`;
}
```

- Di sisi server (SSR): Menggunakan `URL_INTERNAL` (`API_INTERNAL_URL`).
- Di sisi klien (browser): Menggunakan `URL_PUBLIK` (`NEXT_PUBLIC_API_URL`).

## Keamanan Environment

| Aturan | Deskripsi |
|--------|-----------|
| Jangan commit `.env` | File `.env` harus ada di `.gitignore` |
| Gunakan secret management produksi | Di produksi, gunakan variabel environment dari platform hosting |
| Rotasi kunci | Ganti `DJANGO_SECRET_KEY` secara berkala |
| Jangan cetak secret | Jangan mencetak secret ke log atau konsol |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0