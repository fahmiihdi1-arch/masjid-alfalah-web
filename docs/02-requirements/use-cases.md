# Use Cases — Kasus Penggunaan

Dokumen ini mendeskripsikan use case utama dari Website Profil Masjid Al-Falah Baluwarti berdasarkan implementasi aktual.

## Use Case Diagram (Mermaid)

```mermaid
useCaseDiagram
    actor "Masyarakat / Jamaah" as P
    actor "Pengurus / Admin" as A
    
    P --> "Lihat Beranda" as UC1
    P --> "Lihat Jadwal Salat & KHGT" as UC2
    P --> "Lihat Agenda Kegiatan" as UC3
    P --> "Lihat Berita" as UC4
    P --> "Lihat Detail Berita" as UC5
    P --> "Lihat Profil Masjid" as UC6
    P --> "Lihat Program & Layanan" as UC7
    P --> "Kirim Pesan Kontak" as UC8
    P --> "Hubungi WhatsApp" as UC9
    
    A --> "Login Dashboard" as UC10
    A --> "Kelola Berita (Tambah/Edit/Hapus)" as UC11
    A --> "Kelola Agenda (Tambah/Edit/Hapus)" as UC12
    A --> "Lihat Pesan Masuk" as UC13
    A --> "Tandai Pesan Sudah Dibaca" as UC14
    A --> "Logout" as UC15
```

## Deskripsi Detail Use Case

### UC-01: Lihat Beranda

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung membuka halaman beranda dan melihat konten ringkasan.
- **Aliran Utama:**
  1. Pengunjung mengakses `http://localhost:3000/`.
  2. Sistem menampilkan hero slideshow, jadwal salat, statistik, fitur program, berita terbaru, dan agenda terdekat.
- **Data yang Digunakan:** API `/api/profil/`, `/api/layanan/`, `/api/berita/`, `/api/agenda/`, `/api/jadwal-shalat/`, `/api/khgt/`.

### UC-02: Lihat Jadwal Salat & KHGT

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung melihat jadwal shalat 5 waktu dan kalender hijriyah.
- **Aliran Utama:**
  1. Sistem memanggil `GET /api/jadwal-shalat/` dan `GET /api/khgt/`.
  2. Sistem mencoba mengambil data dari API eksternal.
  3. Jika API eksternal gagal, sistem menggunakan perhitungan lokal.
  4. Sistem menampilkan tanggal masehi, tanggal hijriyah, dan 5 waktu shalat.
- **Data yang Digunakan:** API `/api/jadwal-shalat/`, `/api/khgt/`.

### UC-03: Lihat Agenda Kegiatan

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung melihat daftar kegiatan masjid.
- **Aliran Utama:**
  1. Pengunjung membuka halaman `/agenda`.
  2. Sistem memanggil `GET /api/agenda/`.
  3. Sistem menampilkan daftar kegiatan dengan tanggal, waktu, tempat, dan keterangan.
- **Data yang Digunakan:** API `/api/agenda/`.

### UC-04: Lihat Berita

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung melihat daftar berita dengan opsi pencarian dan paginasi.
- **Aliran Utama:**
  1. Pengunjung membuka halaman `/berita`.
  2. Sistem memanggil `GET /api/berita/` dengan parameter pencarian dan halaman.
  3. Sistem menampilkan daftar berita yang statusnya "Terbit".
- **Data yang Digunakan:** API `/api/berita/`.

### UC-05: Lihat Detail Berita

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung membaca isi lengkap sebuah berita.
- **Aliran Utama:**
  1. Pengunjung klik berita dari daftar.
  2. Sistem memanggil `GET /api/berita/{slug}/`.
  3. Sistem menampilkan judul, tanggal, gambar, dan isi berita.
- **Data yang Digunakan:** API `/api/berita/{slug}/`.

### UC-06: Lihat Profil Masjid

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung melihat informasi organisasi masjid.
- **Aliran Utama:**
  1. Pengunjung membuka halaman `/profil`.
  2. Sistem memanggil `GET /api/profil/` dan `GET /api/pengurus/`.
  3. Sistem menampilkan sejarah, visi, misi, dan daftar pengurus.
- **Data yang Digunakan:** API `/api/profil/`, `/api/pengurus/`.

### UC-07: Lihat Program & Layanan

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung melihat program dan layanan yang diselenggarakan masjid.
- **Aliran Utama:**
  1. Pengunjung membuka halaman `/layanan`.
  2. Sistem memanggil `GET /api/layanan/`.
  3. Sistem menampilkan daftar layanan dengan gambar dan deskripsi.
- **Data yang Digunakan:** API `/api/layanan/`.

### UC-08: Kirim Pesan Kontak

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung mengirim pesan melalui formulir kontak.
- **Aliran Utama:**
  1. Pengunjung mengisi formulir di halaman `/kontak` (nama, email, subjek, pesan).
  2. Sistem memvalidasi input (pesan minimal 20 karakter).
  3. Sistem memanggil `POST /api/pesan/`.
  4. Sistem menampilkan notifikasi sukses atau gagal.
- **Data yang Digunakan:** API `POST /api/pesan/`.

### UC-09: Hubungi WhatsApp

- **Aktor:** Masyarakat / Jamaah
- **Deskripsi:** Pengunjung membuka tautan WhatsApp untuk menghubungi sekretariat.
- **Aliran Utama:**
  1. Sistem memanggil `GET /api/whatsapp/`.
  2. Sistem menampilkan tombol WhatsApp dengan nomor dan pesan awal.
  3. Pengunjung klik tombol untuk dibuka di WhatsApp.
- **Data yang Digunakan:** API `GET /api/whatsapp/`.

### UC-10: Login Dashboard

- **Aktor:** Pengurus / Admin
- **Deskripsi:** Pengurus login untuk mengakses dashboard admin.
- **Aliran Utama:**
  1. Pengurus membuka `/kelola/login`.
  2. Pengurus mengisi username dan password.
  3. Sistem memanggil `POST /api/auth/token/`.
  4. Sistem menyimpan token di sessionStorage dan mengarahkan ke `/kelola/`.
- **Data yang Digunakan:** API `POST /api/auth/token/`.

### UC-11: Kelola Berita (Tambah/Edit/Hapus)

- **Aktor:** Pengurus / Admin
- **Prasyarat:** Sudah login sebagai staff.
- **Deskripsi:** Pengurus mengelola artikel berita.
- **Aliran Utama:**
  1. Pengurus membuka `/kelola/berita`.
  2. Sistem memanggil `GET /api/kelola/berita/` dengan token.
  3. Pengurus menambah, mengedit, atau menghapus berita.
  4. Sistem memanggil `POST/PATCH/DELETE /api/kelola/berita/`.
- **Data yang Digunakan:** API `/api/kelola/berita/`.

### UC-12: Kelola Agenda (Tambah/Edit/Hapus)

- **Aktor:** Pengurus / Admin
- **Prasyarat:** Sudah login sebagai staff.
- **Deskripsi:** Pengurus mengelola jadwal kegiatan.
- **Aliran Utama:**
  1. Pengurus membuka `/kelola/agenda`.
  2. Sistem memanggil `GET /api/kelola/agenda/` dengan token.
  3. Pengurus menambah, mengedit, atau menghapus agenda.
  4. Sistem memanggil `POST/PATCH/DELETE /api/kelola/agenda/`.
- **Data yang Digunakan:** API `/api/kelola/agenda/`.

### UC-13: Lihat Pesan Masuk

- **Aktor:** Pengurus / Admin
- **Prasyarat:** Sudah login sebagai staff.
- **Deskripsi:** Pengurus meninjau pesan dari formulir kontak.
- **Aliran Utama:**
  1. Pengurus membuka `/kelola/pesan`.
  2. Sistem memanggil `GET /api/kelola/pesan/` dengan token.
  3. Sistem menampilkan daftar pesan dengan status sudah/belum dibaca.
- **Data yang Digunakan:** API `/api/kelola/pesan/`.

### UC-14: Tandai Pesan Sudah Dibaca

- **Aktor:** Pengurus / Admin
- **Prasyarat:** Sudah login sebagai staff.
- **Deskripsi:** Pengurus menandai pesan sebagai sudah ditinjau.
- **Aliran Utama:**
  1. Pengurus klik "Tandai Dibaca" pada pesan baru.
  2. Sistem memanggil `POST /api/kelola/pesan/{id}/tandai-dibaca/`.
  3. Sistem memperbarui status pesan di database.
- **Data yang Digunakan:** API `POST /api/kelola/pesan/{id}/tandai-dibaca/`.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0