# Feature: Prayer Schedule — Jadwal Shalat

## Status Implementasi

**IMPLEMENTED** — Fitur jadwal shalat sudah diimplementasikan dan berfungsi.

## Deskripsi

Fitur jadwal shalat menampilkan 5 waktu shalat harian (Subuh, Dzuhur, Ashar, Maghrib, Isya) beserta Imsak, Terbit, dan Dhuha berdasarkan lokasi geografis Masjid Al-Falah Baluwarti, Surakarta.

## Sumber Data

| Sumber | Deskripsi | Prioritas |
|--------|-----------|-----------|
| API Eksternal (KHGT / Jadwal Shalat) | Data jadwal shalat dari API eksternal | Utama (jika tersedia) |
| Perhitungan Lokal | Perhitungan astronomi berdasarkan lintang, bujur, zona waktu | Fallback |
| Nilai Fallback Statis | Nilai default statis jika semua gagal | Terakhir (frontend) |

## Endpoint Backend

**`GET /api/jadwal-shalat/`**

Query Parameter:

| Parameter | Tipe | Wajib | Default | Deskripsi |
|-----------|------|-------|---------|-----------|
| tanggal | string (YYYY-MM-DD) | Tidak | Hari ini | Tanggal jadwal |
| kota | string | Tidak | Surakarta | Nama lokasi |
| lintang | float | Tidak | -7.5755 | Lintang geografis |
| bujur | float | Tidak | 110.8243 | Bujur geografis |
| zona | int | Tidak | 7 | Zona waktu UTC+ |

Response Contoh:

```json
{
  "sumber": "kalkulasi_lokal",
  "tanggal": "2026-12-29",
  "lokasi": "Surakarta",
  "koordinat": {"lintang": -7.5755, "bujur": 110.8243},
  "zona_waktu": "WIB",
  "jadwal": {
    "imsak": "04:10",
    "subuh": "04:20",
    "terbit": "05:32",
    "dhuha": "05:57",
    "dzuhur": "11:50",
    "ashar": "15:12",
    "maghrib": "18:05",
    "isya": "19:18"
  }
}
```

## Mekanisme Fallback

```mermaid
flowchart TD
    A[Request GET /api/jadwal-shalat/] --> B{Cek cache}
    B -- Hit --> C[Kembalikan data cache]
    B -- Miss --> D{Coba API eksternal KHGT}
    D -- Berhasil & valid --> E[Simpan ke cache, kembalikan data API]
    D -- Gagal / Tidak valid --> F[Perhitungan lokal _hitung_jadwal_shalat]
    F --> G[Simpan ke cache, kembalikan data lokal]
```

1. **Cache:** Dicek terlebih dahulu. Jika ada dan belum expired (1 jam), data dikembalikan dari cache.
2. **API Eksternal:** Jika cache miss, sistem mencoba mengambil data dari API eksternal (KHGT atau jadwal shalat API yang dikonfigurasi di environment).
3. **Perhitungan Lokal:** Jika API eksternal gagal, sistem menggunakan fungsi `_hitung_jadwal_shalat()` di `backend/portal/api_ibadah.py` yang menghitung berdasarkan rumus astronomi.
4. **Frontend Fallback:** Di `frontend/components/BarisJadwalKhgt.jsx`, jika kedua API gagal, ditampilkan nilai fallback statis (`JADWAL_FALLBACK`).

## Lokasi Geografis

Lokasi default Masjid Al-Falah Baluwarti:

| Parameter | Nilai |
|-----------|-------|
| Nama Lokasi | Surakarta |
| Lintang | -7.5755 |
| Bujur | 110.8243 |
| Zona Waktu | 7 (WIB / UTC+7) |

Lokasi ini diambil dari environment variables di `backend/.env`:
- `MASJID_LOKASI_NAMA`
- `MASJID_LINTANG`
- `MASJID_BUJUR`
- `MASJID_ZONA_WAKTU`

## Implementasi Frontend

File: `frontend/components/BarisJadwalKhgt.jsx`

Komponen ini:
1. Memanggil `GET /api/jadwal-shalat/` dan `GET /api/khgt/`.
2. Menampilkan tanggal masehi dan hijriyah.
3. Menampilkan 5 waktu shalat (Subuh, Dzuhur, Ashar, Maghrib, Isya).
4. Jika API gagal, menampilkan mode "cadangan" dengan nilai fallback.

## Cache

- TTL: 3600 detik (1 jam).
- Cache key: `jadwal_shalat_{tanggal}_{lintang}_{bujur}_{zona}`.

## Asumsi dan Keterbatasan

1. Jadwal shalat berdasarkan lokasi masjid (Surakarta), **bukan** lokasi perangkat pengunjung.
2. Perhitungan lokal menggunakan rumus astronomi standar, mungkin terdapat selisih beberapa menit dengan jadwal resmi dari pemerintah.
3. Tidak ada verifikasi langsung ke API eksternal karena tidak ada API key yang dikonfigurasi (`KHGT_API_KEY` dan `JADWAL_SHALAT_API_KEY` kosong di `.env`).

---

**Tanggal dokumentasi:** 29 Desember 2026  
**Versi:** 1.0.0