# Software Requirements Specification (SRS)

## Identifikasi Dokumen

| Item | Nilai |
|------|-------|
| Judul | SRS — Website Profil Masjid Al-Falah Baluwarti |
| Versi | 1.0.0 |
| Tanggal | 29 Desember 2026 |
| Status | Draft berdasarkan audit repository |
| Referensi Standar | ISO/IEC/IEEE 29148 (Requirements Engineering) |

## 1. Pendahuluan

### 1.1 Tujuan Dokumen

Dokumen ini mendefinisikan kebutuhan perangkat lunak untuk Website Profil Masjid Al-Falah Baluwarti. Dokumentasi ini menggambarkan kebutuhan fungsional dan non-fungsional berdasarkan implementasi aktual yang ditemukan dalam repository, serta rencana untuk fitur yang direncanakan.

### 1.2 Cakupan

SRS mencakup:
- Kebutuhan fungsional untuk frontend publik dan admin dashboard.
- Kebutuhan fungsional untuk backend API Django.
- Kebutuhan non-fungsional (keamanan, kinerja, keandalan, dll.).
- Use case dan aturan bisnis.
- Kebutuhan untuk fitur Sistem Informasi Kas Masjid (proposed/target state).

## 2. Deskripsi Keseluruhan

### 2.1 Perspektif Produk

Website ini adalah sistem informasi mandiri yang terdiri dari tiga komponen utama:
- **Frontend Publik:** Next.js 16, React 19, dikunjungi oleh masyarakat umum.
- **Frontend Admin:** Next.js 16, digunakan oleh pengurus masjid untuk mengelola konten.
- **Backend API:** Django 6.1.4 + Django REST Framework, menyediakan data melalui REST API.

### 2.2 Fungsi Produk

| Fungsi | Deskripsi |
|--------|-----------|
| Tampilan Publik | Menampilkan profil, jadwal salat, berita, agenda, program, dan kontak. |
| Manajemen Konten Admin | Pengurus login dan mengelola berita, agenda, serta meninjau pesan masuk. |
| Integrasi Eksternal | Mengambil jadwal salat dan kalender KHGT dari API eksternal dengan fallback perhitungan lokal. |
| Komunikasi | Formulir kontak dan integrasi WhatsApp untuk menghubungi sekretariat. |

### 2.3 Karakteristik Pengguna

| Jenis Pengguna | Karakteristik | Kebutuhan Utama |
|----------------|---------------|-----------------|
| Masyarakat Umum | Tidak memerlukan login, mengakses melalui browser | Informasi jadwal salat, agenda, berita, profil, kontak |
| Jamaah Masjid | Tidak memerlukan login untuk konten publik | Sama dengan masyarakat umum, dengan fokus pada kegiatan masjid |
| Pengurus / Admin | Memerlukan login, akses ke `/kelola/*` | Mengelola berita, agenda, meninjau pesan, menandai sudah dibaca |

### 2.4 Batasan Sistem

- Tidak ada aplikasi mobile native.
- Tidak ada sistem pembayaran online.
- Autentikasi menggunakan Django built-in user model + JWT (bukan Supabase Auth).
- File media disimpan di filesystem lokal Django (bukan object storage).
- Tidak ada suit pengujian terautomasi saat ini.

## 3. Kebutuhan Fungsional

### 3.1 Daftar Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas | Status |
|----|-----------|-----------|--------|
| FR-001 | Sistem menampilkan halaman beranda dengan hero, statistik, fitur, berita, dan agenda. | Tinggi | IMPLEMENTED |
| FR-002 | Sistem menampilkan halaman profil masjid (sejarah, visi, misi, struktur pengurus). | Tinggi | IMPLEMENTED |
| FR-003 | Sistem menampilkan daftar program & layanan masjid. | Tinggi | IMPLEMENTED |
| FR-004 | Sistem menampilkan daftar berita dengan pencarian dan paginasi. | Tinggi | IMPLEMENTED |
| FR-005 | Sistem menampilkan detail berita berdasarkan slug. | Tinggi | IMPLEMENTED |
| FR-006 | Sistem menampilkan daftar agenda kegiatan masjid. | Tinggi | IMPLEMENTED |
| FR-007 | Sistem menampilkan halaman kontak dengan formulir pengiriman pesan. | Tinggi | IMPLEMENTED |
| FR-008 | Sistem menampilkan jadwal salat 5 waktu harian berdasarkan lokasi masjid. | Tinggi | IMPLEMENTED |
| FR-009 | Sistem menampilkan kalender Hijriyah (KHGT) bersama tanggal masehi. | Tinggi | IMPLEMENTED |
| FR-010 | Sistem menyediakan widget WhatsApp untuk kontak sekretariat. | Tinggi | IMPLEMENTED |
| FR-011 | Admin dapat login dan logout dari dashboard. | Tinggi | IMPLEMENTED |
| FR-012 | Admin dapat membuat, mengedit, dan menghapus berita. | Tinggi | IMPLEMENTED |
| FR-013 | Admin dapat membuat, mengedit, dan menghapus agenda kegiatan. | Tinggi | IMPLEMENTED |
| FR-014 | Admin dapat meninjau daftar pesan masuk dan menandai sebagai sudah dibaca. | Tinggi | IMPLEMENTED |
| FR-015 | Sistem menyediakan REST API untuk semua data publik dan admin. | Tinggi | IMPLEMENTED |
| FR-016 | Sistem menyediakan dokumentasi API otomatis (Swagger/OpenAPI). | Sedang | IMPLEMENTED |
| FR-017 | (PROPOSED) Sistem menyediakan informasi saldo kas masjid kepada publik. | Sedang | NOT IMPLEMENTED |
| FR-018 | (PROPOSED) Admin dapat mencatat pemasukan dan pengeluaran kas. | Sedang | NOT IMPLEMENTED |
| FR-019 | (PROPOSED) Sistem menyediakan laporan keuangan bulanan dan tahunan. | Rendah | NOT IMPLEMENTED |

### 3.2 Detail Fungsional per Modul

#### Modul Jadwal Salat (FR-008, FR-009)

- Sumber utama: API eksternal (KHGT atau jadwal shalat API).
- Fallback: Perhitungan lokal menggunakan rumus astronomi (lintang, bujur, zona waktu).
- Lokasi default: Surakarta (lintang -7.5755, bujur 110.8243, zona WIB/UTC+7).
- Cache: 1 jam (3600 detik).
- Output: Imsak, Subuh, Terbit, Dhuha, Dzuhur, Ashar, Maghrib, Isya.

#### Modul Berita (FR-004, FR-005, FR-012)

- Status publikasi: Draf / Terbit.
- Hanya berita dengan status "Terbit" dan tanggal terbit <= saat ini yang ditampilkan publik.
- Pencarian berdasarkan judul dan isi.
- Paginasi: 6 item per halaman.
- Admin dapat mengubah status, judul, ringkasan, isi, dan gambar.

#### Modul Agenda (FR-006, FR-013)

- Filter waktu: semua, akan datang, sudah selesai.
- Admin CRUD penuh.
- Field: nama kegiatan, waktu mulai, tempat, keterangan.

#### Modul Kontak / Pesan (FR-007, FR-014)

- Formulir: nama, email (opsional), subjek, pesan.
- Validasi: pesan minimal 20 karakter.
- Throttling: 100 request per jam.
- Admin dapat melihat daftar pesan dan menandai sudah dibaca.

## 4. Kebutuhan Non-Fungsional

| Kategori | ID | Kebutuhan | Prioritas | Status |
|----------|----|-----------|-----------|--------|
| Kinerja | NFR-01 | Halaman publik muat dalam < 3 detik pada koneksi 3G. | Tinggi | NEEDS VERIFICATION |
| Kinerja | NFR-02 | Endpoint API merespons dalam < 2 detik. | Tinggi | NEEDS VERIFICATION |
| Keamanan | NFR-03 | Endpoint admin memerlukan autentikasi JWT. | Tinggi | IMPLEMENTED |
| Keamanan | NFR-04 | Token disimpan di sessionStorage (bukan localStorage). | Tinggi | IMPLEMENTED |
| Keamanan | NFR-05 | CORS dikonfigurasi untuk origin frontend tertentu. | Tinggi | IMPLEMENTED |
| Keamanan | NFR-06 | CSRF protection aktif untuk endpoint mutasi. | Tinggi | IMPLEMENTED |
| Keandalan | NFR-07 | Jadwal salat memiliki fallback perhitungan lokal jika API gagal. | Tinggi | IMPLEMENTED |
| Keandalan | NFR-08 | Cache API jadwal salat dan KHGT selama 1 jam. | Sedang | IMPLEMENTED |
| Kemudahan Pengelolaan | NFR-09 | Admin dashboard responsif pada layar minimal 320px. | Sedang | NEEDS VERIFICATION |
| Aksesibilitas | NFR-10 | Kontras warna memenuhi standar dasar (hijau tua pada krem/putih). | Rendah | IMPLEMENTED |
| Kompatibilitas | NFR-11 | Berjalan pada browser modern (Chrome, Firefox, Safari, Edge). | Tinggi | IMPLEMENTED |
| Memelihara | NFR-12 | Dokumentasi teknis tersedia untuk developer baru. | Tinggi | IMPLEMENTED |

## 5. Use Cases

### 5.1 Use Case Diagram (Mermaid)

```mermaid
useCaseDiagram
    actor "Masyarakat / Jamaah" as P
    actor "Pengurus / Admin" as A
    
    P --> "Lihat Jadwal Salat" as UC1
    P --> "Lihat Agenda Kegiatan" as UC2
    P --> "Lihat Berita" as UC3
    P --> "Lihat Detail Berita" as UC4
    P --> "Lihat Profil Masjid" as UC5
    P --> "Kirim Pesan Kontak" as UC6
    P --> "Hubungi WhatsApp" as UC7
    
    A --> "Login / Logout" as UC8
    A --> "Kelola Berita (CRUD)" as UC9
    A --> "Kelola Agenda (CRUD)" as UC10
    A --> "Lihat Pesan Masuk" as UC11
    A --> "Tandai Pesan Sudah Dibaca" as UC12
```

### 5.2 Deskripsi Use Case Utama

#### UC-01: Lihat Jadwal Salat

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung melihat jadwal shalat 5 waktu untuk hari ini atau tanggal tertentu.
- **Aliran Utama:**
  1. Pengunjung membuka halaman beranda.
  2. Sistem menampilkan baris jadwal salat dengan tanggal masehi dan hijriyah.
  3. Sistem mencoba mengambil data dari API eksternal.
  4. Jika API gagal, sistem menggunakan perhitungan lokal.
- **Eksepsi:** Jika API dan perhitungan lokal gagal, ditampilkan nilai fallback statis.

#### UC-09: Kelola Berita (CRUD)

- **Aktor:** Pengurus / Admin
- **Deskripsi:** Pengurus mengelola artikel berita melalui dashboard admin.
- **Prasyaran:** Pengurus sudah login dan memiliki status staff.
- **Aliran Utama:**
  1. Pengurus membuka halaman Kelola Berita.
  2. Sistem menampilkan daftar berita existng.
  3. Pengurus memilih "Tambah Berita Baru" atau "Edit" pada berita existng.
  4. Pengurus mengisi formulir (judul, ringkasan, isi, status, gambar).
  5. Sistem menyimpan data ke backend.
- **Eksepsi:** Jika token kadaluarsa, pengurus diarahkan ke halaman login.

## 6. Aturan Bisnis

| ID | Aturan | Deskripsi |
|----|--------|-----------|
| BR-01 | Satu profil organisasi | Tabel `Profil` hanya boleh menyimpan satu baris data. Validasi dilakukan di model Django (`clean()`). |
| BR-02 | Berita draf tidak tampil publik | Hanya berita dengan status "Terbit" dan `tanggal_terbit <= now` yang dikembalikan oleh `BeritaQuerySet.terbit()`. |
| BR-03 | Pesan minimal 20 karakter | Field `pesan` pada formulir kontak divalidasi minimal 20 karakter di serializer. |
| BR-04 | Hanya staff yang mengakses admin | Endpoint `/api/kelola/*` memerlukan `user.is_authenticated` dan `user.is_staff`. |
| BR-05 | Throttling pesan kontak | Endpoint POST `/api/pesan/` dibatasi 100 request per jam per pengguna. |
| BR-06 | Slak otomatis | Field `slug` pada `Berita` dan `Layanan` dihasilkan otomatis dari judul/nama jika kosong. |
| BR-07 | Lokasi jadwal salat default Surakarta | Jika parameter lokasi tidak disediakan, sistem menggunakan default dari settings (`MASJID_LOKASI_NAMA`, `MASJID_LINTANG`, `MASJID_BUJUR`, `MASJID_ZONA_WAKTU`). |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0