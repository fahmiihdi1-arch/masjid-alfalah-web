# Test Cases — Kasus Pengujian

Dokumen ini mencantumkan kasus pengujian detail untuk fitur utama Website Profil Masjid Al-Falah Baluwarti.

## Format Kasus Pengujian

Setiap kasus memiliki:
- **ID:** Identifikasi unik
- **Judul:** Deskripsi singkat
- **Pre-condition:** Kondisi yang harus terpenuhi sebelum pengujian
- **Langkah:** Langkah-langkah pengujian
- **Expected Result:** Hasil yang diharapkan
- **Actual Result:** Hasil aktual (diisi setelah pengujian)
- **Status:** Lulus / Gagal / Belum Diuji

---

## Modul Jadwal Shalat

### JT-01: Jadwal Shalat Hari Ini (API Sukses)

| Field | Nilai |
|-------|-------|
| ID | JT-01 |
| Judul | Mendapatkan jadwal shalat hari ini melalui API eksternal |
| Pre-condition | Backend berjalan, API eksternal tersedia |
| Langkah | 1. Buka halaman beranda 2. Perhatikan baris jadwal shalat |
| Expected Result | Jadwal shalat ditampilkan dengan sumber `khgt_api` atau `kalkulasi_lokal` |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### JT-02: Format Tanggal Salah

| Field | Nilai |
|-------|-------|
| ID | JT-02 |
| Judul | Validasi format tanggal jadwal shalat |
| Pre-condition | Backend berjalan |
| Langkah | 1. Kirim `GET /api/jadwal-shalat/?tanggal=invalid-format` |
| Expected Result | 400 Bad Request dengan pesan "Parameter tanggal harus berformat YYYY-MM-DD." |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### JT-03: Fallback Perhitungan Lokal

| Field | Nilai |
|-------|-------|
| ID | JT-03 |
| Judul | Fallback ke perhitungan lokal ketika API eksternal gagal |
| Pre-condition | API eksternal tidak tersedia atau gagal |
| Langkah | 1. Simulasi gagal API eksternal 2. Request `GET /api/jadwal-shalat/` |
| Expected Result | 200 OK dengan `sumber: "kalkulasi_lokal"` dan data jadwal lengkap |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

---

## Modul Berita

### BN-01: Daftar Berita Diterbitkan

| Field | Nilai |
|-------|-------|
| ID | BN-01 |
| Judul | Mendapatkan daftar berita yang statusnya terbit |
| Pre-condition | Terdapat data berita di database |
| Langkah | 1. Request `GET /api/berita/` |
| Expected Result | 200 OK, hanya berita dengan `status: "terbit"` dan `tanggal_terbit <= now` |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### BN-02: Berita Draf Tidak Tampil

| Field | Nilai |
|-------|-------|
| ID | BN-02 |
| Judul | Berita dengan status draf tidak tampil di publik |
| Pre-condition | Terdapat berita dengan status `draf` di database |
| Langkah | 1. Request `GET /api/berita/` |
| Expected Result | Berita draf tidak ada dalam daftar respons |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### BN-03: Detail Berita Berdasarkan Slug

| Field | Nilai |
|-------|-------|
| ID | BN-03 |
| Judul | Mendapatkan detail berita berdasarkan slug |
| Pre-condition | Terdapat berita dengan slug yang diketahui |
| Langkah | 1. Request `GET /api/berita/{slug}/` |
| Expected Result | 200 OK, data lengkap berita termasuk isi |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### BN-04: Berita Tidak Ditemukan

| Field | Nilai |
|-------|-------|
| ID | BN-04 |
| Judul | Request berita dengan slug yang tidak ada |
| Pre-condition | Backend berjalan |
| Langkah | 1. Request `GET /api/berita/slug-tidak-valid/` |
| Expected Result | 404 Not Found |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

---

## Modul Admin

### AD-01: Login Admin Berhasil

| Field | Nilai |
|-------|-------|
| ID | AD-01 |
| Judul | Login admin dengan kredensial benar |
| Pre-condition | User admin sudah dibuat di Django |
| Langkah | 1. Buka `/kelola/login` 2. Masukkan username & password 3. Klik Masuk |
| Expected Result | Redirect ke `/kelola/`, token disimpan di sessionStorage |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### AD-02: Login Admin Gagal

| Field | Nilai |
|-------|-------|
| ID | AD-02 |
| Judul | Login admin dengan kredensial salah |
| Pre-condition | Backend berjalan |
| Langkah | 1. Buka `/kelola/login` 2. Masukkan username & password salah 3. Klik Masuk |
| Expected Result | Tampilkan pesan error, tidak redirect |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### AD-03: Akses Admin Tanpa Token

| Field | Nilai |
|-------|-------|
| ID | AD-03 |
| Judul | Akses endpoint admin tanpa autentikasi |
| Pre-condition | Tidak ada token di sessionStorage |
| Langkah | 1. Request `GET /api/kelola/berita/` tanpa header Authorization |
| Expected Result | 401 Unauthorized |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### AD-04: Buat Berita Baru (Admin)

| Field | Nilai |
|-------|-------|
| ID | AD-04 |
| Judul | Admin membuat berita baru |
| Pre-condition | Admin sudah login, token tersedia |
| Langkah | 1. Buka `/kelola/berita` 2. Isi formulir 3. Klik Publikasikan |
| Expected Result | 201 Created, berita baru muncul dalam daftar |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

---

## Modul Kontak

### CT-01: Kirim Pesan Kontak Valid

| Field | Nilai |
|-------|-------|
| ID | CT-01 |
| Judul | Mengirim pesan kontak dengan data valid |
| Pre-condition | Backend berjalan |
| Langkah | 1. Buka `/kontak` 2. Isi formulir lengkap 3. Klik Kirim |
| Expected Result | 201 Created, notifikasi sukses ditampilkan |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### CT-02: Pesan Terlalu Pendek

| Field | Nilai |
|-------|-------|
| ID | CT-02 |
| Judul | Validasi minimal 20 karakter pada pesan |
| Pre-condition | Backend berjalan |
| Langkah | 1. Buka `/kontak` 2. Isi pesan kurang dari 20 karakter 3. Klik Kirim |
| Expected Result | 400 Bad Request, validasi gagal |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

---

## Modul Agenda

### AG-01: Daftar Agenda

| Field | Nilai |
|-------|-------|
| ID | AG-01 |
| Judul | Mendapatkan daftar agenda kegiatan |
| Pre-condition | Terdapat data agenda di database |
| Langkah | 1. Buka `/agenda` atau request `GET /api/agenda/` |
| Expected Result | 200 OK, daftar agenda dengan nama, waktu, tempat |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

### AG-02: Filter Agenda Akan Datang

| Field | Nilai |
|-------|-------|
| ID | AG-02 |
| Judul | Filter agenda yang akan datang |
| Pre-condition | Terdapat data agenda |
| Langkah | 1. Request `GET /api/agenda/?waktu=akan-datang` |
| Expected Result | 200 OK, hanya agenda dengan `waktu_mulai >= sekarang` |
| Actual Result | [Diisi setelah pengujian] |
| Status | Belum Diuji |

---

## Tabel Rekapitulasi Status Pengujian

| Modul | Total Kasus | Lulus | Gagal | Belum Diuji |
|-------|-------------|-------|-------|-------------|
| Jadwal Shalat | 3 | 0 | 0 | 3 |
| Berita | 4 | 0 | 0 | 4 |
| Admin | 4 | 0 | 0 | 4 |
| Kontak | 2 | 0 | 0 | 2 |
| Agenda | 2 | 0 | 0 | 2 |
| **Total** | **15** | **0** | **0** | **15** |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0  
**Catatan:** Semua kasus belum diuji. Kolom "Actual Result" dan "Status" harus diisi setelah pengujian dilaksanakan.