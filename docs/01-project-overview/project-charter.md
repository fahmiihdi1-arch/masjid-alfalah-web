# Project Charter — Website Profil Masjid Al-Falah Baluwarti

## Identifikasi Proyek

| Item | Nilai |
|------|-------|
| Nama Proyek | Website Profil Masjid Al-Falah Baluwarti |
| Lokasi Fisik | Masjid Al-Falah, Baluwarti, Kecamatan Pasar Kliwon, Kota Surakarta, Jawa Tengah, Indonesia |
| Klien / Pemilik | Pengurus Masjid Al-Falah Baluwarti |
| Tanggal Pembuatan | 29 Desember 2026 |
| Versi | 1.0.0 |
| Status | Aktif — Tahap pengembangan parsial |

## Latar Belakang

Masjid Al-Falah Baluwarti merupakan salah satu masjid yang berada di wilayah Baluwarti, Pasar Kliwon, Surakarta. Sebagai bagian dari gerakan Muhammadiyah, masjid ini menyelenggarakan berbagai kegiatan keagamaan, pendidikan, dan sosial bagi jamaah dan masyarakat sekitar.

Sebelum adanya website ini, informasi mengenai jadwal salat, agenda kegiatan, berita, serta profil masjid hanya tersedia melalui saluran tertutup atau komunikasi lisan. Kehadiran website profil dimaksudkan untuk:

1. Meningkatkan transparansi informasi ke atas masyarakat dan jamaah.
2. Menyediakan sarana informasi digital yang mudah diakses kapan saja.
3. Mempermudah pengelolaan konten oleh pengurus melalui dashboard admin.

## Tujuan Proyek

| No | Tujuan |
|----|--------|
| TU-01 | Menyediakan informasi profil masjid (sejarah, visi, misi, struktur pengurus) kepada publik. |
| TU-02 | Menampilkan jadwal salat harian berdasarkan lokasi geografis masjid (Baluwarti, Surakarta). |
| TU-03 | Menyediakan informasi agenda kegiatan dan berita masjid secara terstruktur. |
| TU-04 | Membangun antarmuka admin untuk pengelolaan data berita, agenda, dan pesan masuk. |
| TU-05 | Menyediakan formulir kontak untuk komunikasi jamaah dengan pengurus masjid. |
| TU-06 | (Rencana) Menyediakan informasi transparansi keuangan / saldo kas masjid. |

## Cakupan Proyek (In-Scope)

Berikut adalah cakupan yang telah diimplementasikan atau direncanakan:

### Sudah Diimplementasikan

- Halaman beranda dengan hero slideshow, statistik, fitur program, berita terbaru, dan agenda terdekat.
- Halaman profil masjid dengan sejarah, visi, misi, dan struktur pengurus.
- Halaman program & layanan masjid.
- Halaman daftar berita dengan pencarian dan paginasi, serta halaman detail berita.
- Halaman agenda kegiatan masjid.
- Halaman kontak dengan formulir pengiriman pesan.
- Dashboard admin untuk pengelolaan berita, agenda, dan pesan masuk.
- Autentikasi admin (login/logout) menggunakan JWT.
- Integrasi API jadwal salat dengan fallback perhitungan lokal.
- Integrasi kalender KHGT (Kalendar Hijriyah/Gregorian).
- Widget WhatsApp mengambang dan tautan WhatsApp untuk kontak sekretariat.
- API REST Django dengan dokumentasi Otomatis (drf-spectacular / Swagger).
- Docker Compose untuk orkestrasi database PostgreSQL, backend API, dan frontend.

### Direncanakan / Belum Diimplementasikan

- Sistem Informasi Kas Masjid (pemasukan, pengeluaran, saldo, laporan keuangan).
- Manajemen profil masjid melalui admin dashboard (hanya melalui Django admin / database langsung).
- Integrasi Supabase Auth (saat ini autentikasi menggunakan Django built-in user + JWT).
- Object storage untuk file media (saat ini menggunakan filesystem lokal Django).

## Di Luar Cakupan (Out-of-Scope)

- Aplikasi mobile native (iOS / Android).
- Sistem pembayaran online atau donasi digital melalui website.
- Sistem manajemen keanggotaan jamaah yang terintegrasi dengan database kelurahan.
- Livestreaming shalat jumat atau kajian.

## Stakeholder

| Stakeholder | Peran | Kepentingan |
|-------------|-------|-------------|
| Pengurus Masjid Al-Falah | Pemilik & pengguna admin | Mengelola konten, meninjau pesan, mempublikasikan berita dan agenda. |
| Jamaah Masjid | Pengguna publik | Melihat jadwal salat, agenda, berita, dan profil masjid. |
| Masyarakat Umum | Pengguna publik | Mengenal masjid dan mengakses informasi kontak. |
| Tim Pengembang | Pengembang & maintainer | Membangun, memelihara, dan mengembangkan fitur website. |

## Kriteria Kesuksesan Proyek

- Website dapat diakses oleh publik melalui domain atau IP publik.
- Jadwal salat ditampilkan dengan benar untuk lokasi Surakarta (WIB).
- Admin dapat login, membuat, mengedit, dan menghapus berita dan agenda.
- Pesan masuk dari formulir kontak dapat dilihat dan ditandai sudah dibaca oleh admin.
- Dokumentasi teknis tersedia dan terupdate untuk memudahkan pengembangan lanjutan.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Ditulis oleh:** Tim Dokumentasi Proyek