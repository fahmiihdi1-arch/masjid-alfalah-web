# Project Objectives — Tujuan Proyek

Dokumen ini mencantumkan tujuan proyek Website Profil Masjid Al-Falah Baluwarti dengan indikator kinerja utama (KPI) dan kriteria penerimaan.

## Tujuan Utama

| ID | Tujuan | Deskripsi |
|----|--------|-----------|
| OBJ-01 | Informasi Profil Masjid | Menyediakan halaman profil yang berisi sejarah, visi, misi, alamat, kontak, dan struktur pengurus Masjid Al-Falah Baluwarti. |
| OBJ-02 | Jadwal Salat | Menampilkan jadwal shalat 5 waktu harian berdasarkan lokasi geografis masjid (lintang -7.5755, bujur 110.8243, zona WIB/UTC+7). |
| OBJ-03 | Agenda Kegiatan | Menampilkan jadwal kegiatan keagamaan dan sosial yang diselenggarakan oleh masjid. |
| OBJ-04 | Berita & Informasi | Mempublikasikan berita kegiatan, kajian, dan informasi penting bagi jamaah. |
| OBJ-05 | Dashboard Admin | Membangun antarmuka untuk pengurus dalam mengelola berita, agenda, dan pesan masuk dari jamaah. |
| OBJ-06 | Kontak & Komunikasi | Menyediakan formulir kontak dan integrasi WhatsApp untuk komunikasi langsung dengan sekretariat. |
| OBJ-07 | (Rencana) Transparansi Keuangan | Menyediakan informasi saldo kas, pemasukan, dan pengeluaran masjid kepada publik. |

## Indikator Kinerja Utama (KPI)

| ID | KPI | Target | Metode Pengukuran |
|----|-----|--------|-------------------|
| KPI-01 | Waktu respons halaman publik | < 3 detik | Pengujian browser / Lighthouse |
| KPI-02 | Ketersediaan jadwal salat | 100% hari dalam setahun | Monitoring endpoint `/api/jadwal-shalat/` |
| KPI-03 | Waktu publikasi berita | < 1 menit setelah disimpan admin | Log admin dashboard |
| KPI-04 | Responsivitas mobile | 100% halaman dapat diakses di mobile | Pengujian perangkat mobile / Chrome DevTools |
| KPI-05 | Akses admin terlindungi | 100% endpoint admin memerlukan autentikasi JWT | Pengujian otorisasi endpoint |

## Kriteria Penerimaan (Acceptance Criteria)

| ID | Kriteria |
|----|----------|
| AC-01 | Halaman beranda menampilkan hero slideshow, jadwal salat, berita terbaru, dan agenda terdekat. |
| AC-02 | Halaman profil menampilkan informasi lengkap masjid termasuk sejarah, visi, misi, dan daftar pengurus. |
| AC-03 | Admin dapat login, membuat berita baru, mengedit berita esistng, dan menghapus berita. |
| AC-04 | Admin dapat menambah, mengubah, dan menghapus jadwal agenda. |
| AC-05 | Pengunjung dapat mengirim pesan melalui formulir kontak, dan pesan tersebut muncul di dashboard admin. |
| AC-06 | Jadwal salat ditampilkan dengan zona waktu WIB dan lokasi Surakarta. |
| AC-07 | Dokumentasi teknis tersedia dan dapat diakses oleh developer baru. |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0