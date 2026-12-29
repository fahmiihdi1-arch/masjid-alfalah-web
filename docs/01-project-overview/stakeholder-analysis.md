# Stakeholder Analysis — Analisis Stakeholder

## Daftar Stakeholder

| Stakeholder | Grup | Peran dalam Proyek | Kepentingan Utama | Tingkat Pengaruh |
|-------------|------|-------------------|-------------------|------------------|
| Pengurus Masjid Al-Falah | Internal | Pemilik proyek, pengguna admin dashboard | Kelola konten, lihat pesan, publikasi berita & agenda | Tinggi |
| Jamaah Masjid | Eksternal | Pengguna publik | Jadwal salat, agenda, berita, profil, kontak | Tinggi |
| Masyarakat Umum | Eksternal | Pengguna publik | Informasi umum tentang masjid, lokasi, kontak | Sedang |
| Tim Pengembang | Internal | Pengembang, maintainer, dokumentasi | Kualitas kode, skalabilitas, dokumentasi | Tinggi |
| Pemilik Domain / Hosting | Eksternal | Penyedia infrastruktur | Uptime, keamanan, biaya operasional | Sedang |

## Matriks Kepentingan dan Pengaruh

```
Pengaruh Tinggi ───────────────────────────────────────────────────────
│                                                                       │
│  Pengurus Masjid        Tim Pengembang                              │
│  Jamaah Masjid                                                             │
│                                                                       │
│                                                                       │
Pengaruh Sedang ───────────────────────────────────────────────────────
│  Masyarakat Umum     Pemilik Domain / Hosting                       │
│                                                                       │
│                                                                       │
Pengaruh Rendah ───────────────────────────────────────────────────────
│                                                                       │
│                                                                       │
└───────────────────────────────────────────────────────────────────────
          Kependekatan Rendah                    Kepentingan Tinggi
```

## Kebutuhan Komunikasi

| Stakeholder | Frekuensi | Saluran | Informasi yang Diberikan |
|-------------|-----------|---------|--------------------------|
| Pengurus Masjid | Mingguan | Rapat langsung, WhatsApp | Progres fitur, pelatihan admin, masalah teknis |
| Jamaah Masjid | Saat diperlukan | Website, papan pengumuman | Jadwal salat, agenda, berita terbaru |
| Tim Pengembang | Harian | Git, chat tim | Update kode, bug, dokumentasi, deployment |

## Strategi Pengelolaan Stakeholder

1. **Pengurus Masjid (Kelola dengan dekat):** Libatkan dalam pengujian user acceptance testing (UAT) untuk fitur admin dashboard.
2. **Tim Pengembang (Kelola dengan dekat):** Pastikan dokumentasi selalu terupdate dan code review dilakukan secara berkala.
3. **Jamaah Masjid (Kepuaskan):** Sediakan saluran masukan melalui formulir kontak di website.
4. **Masyarakat Umum (Pantau):** Pastikan informasi publik selalu akurat dan up-to-date.
5. **Pemilik Domain / Hosting (Pantau):** Koordinasi terkait uptime dan biaya operasional.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0