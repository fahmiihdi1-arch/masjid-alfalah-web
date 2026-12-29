# Project Background — Latar Belakang Proyek

## Konteks Organisasi

Masjid Al-Falah Baluwarti berlokasi di Baluwarti, Kecamatan Pasar Kliwon, Kota Surakarta, Jawa Tengah. Masjid ini berada di bawah naungan gerakan Muhammadiyah, dengan struktur organisasi yang mencakup pimpinan ranting, sekretais, bendahara, serta seksi-seksi pelayanan seperti dakwah, humas, perpustakaan, dan keputrian.

## Masalah yang Diangkat

Sebelum adanya website profil, pengelolaan informasi masjid mengalami kendala berikut:

1. **Informasi terpencil:** Jadwal salat, agenda kegiatan, dan berita hanya disampaikan melalui papan pengumuman fisik atau kelompok WhatsApp tertutup, sehingga tidak semua jamaah dapat mengaksesnya secara konsisten.
2. **Kurangnya transparansi:** Tidak ada sarana publik yang menyediakan informasi profil, visi, misi, dan struktur pengurus secara terstruktur dan terupdate.
3. **Keterbatasan saluran kontak:** Jamaah yang ingin bertanya atau mengkonfirmasi kegiatan tidak memiliki formulir kontak terpusat yang dapat dielola oleh pengurus.
4. **Keterbatasan akses administrasi:** Pengelolaan konten saat ini sangat bergantung pada kemampuan teknis individu, tanpa antarmuka admin yang terstandarisasi.

## Solusi yang Diusulkan

Membangun website profil masjid yang terdiri dari:

- **Frontend publik (Next.js):** Tampilan website yang responsif, modern, dan mudah diakses oleh masyarakat umum.
- **Backend API (Django + DRF):** Menyediakan data melalui REST API untuk konsumsi frontend.
- **Dashboard Admin (Next.js + Django):** Antarmuka untuk pengurus dalam mengelola berita, agenda, dan pesan masuk.
- **Integrasi eksternal:** API jadwal salat dan kalender KHGT untuk informasi keagamaan yang akurat.

## Manfaat yang Diharapkan

| Manfaat | Deskripsi |
|---------|-----------|
| Akses informasi 24 jam | Jamaah dan masyarakat dapat melihat jadwal salat, agenda, dan berita kapan saja melalui browser. |
| Transparansi pengelolaan | Profil, visi, misi, dan struktur pengurus tersedia secara publik dan dapat diupdate oleh admin. |
| Interaksi yang terarah | Formulir kontak memungkinkan komunikasi terstruktur antara jamaah dan pengurus. |
| Efisiensi administrasi | Dashboard admin mempermudah pengurus dalam mempublikasikan dan mengelola konten. |

## Asumsi dan Keterbatasan

- Asumsi: Database yang digunakan adalah PostgreSQL melalui Supabase (terlihat dari konfigurasi `.env` backend).
- Asumsi: Hosting frontend menggunakan platform yang mendukung Next.js (Vercel atau serupa), sedangkan backend dapat di-deploy melalui Docker atau PythonAnywhere.
- Keterbatasan: Tidak ada dokumentasi teknis yang tersedia sebelum dokumentasi ini dibuat.
- Keterbatasan: Fitur transparansi keuangan (saldo kas) belum diimplementasikan dan berada dalam rencana pengembangan mendatang.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0