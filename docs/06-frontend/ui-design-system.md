# UI Design System — Sistem Desain Antarmuka

> **Catatan:** Dokumen ini berisi dokumentasi implementasi teknis CSS yang sudah ada. Untuk spesifikasi desain UI/UX terbaru (warna, tipografi, layout, komponen, animasi, responsivitas, aksesibilitas, dan kinerja), silakan merujuk ke **[Design System Dokumentasi](../design-system/README.md)**. Dokumen design system adalah pedoman utama untuk pengembangan antarmuka lanjutan.

## Ringkasan

Sistem desain Website Profil Masjid Al-Falah Baluwarti menggunakan pendekatan CSS custom dengan variabel warna, tanpa CSS framework seperti Tailwind atau Bootstrap. Styling didefinisikan di `frontend/app/globals.css`.

## Palet Warna

| Variabel | Nilai | Penggunaan |
|----------|-------|------------|
| `--hijau` | `#0f5132` | Warna utama — tombol utama, aksen utama |
| `--hijau-tua` | `#0a3622` | Warna gelap — header, judul, background footer |
| `--emas` | `#c9a227` | Warna aksen — label, indikator aktif, border footer |
| `--krem` | `#f8f5ee` | Background halaman utama |
| `--teks` | `#1f2937` | Warna teks utama |
| `--abu` | `#6b7280` | Warna teks sekunder / meta |
| `--garis` | `#e5e7eb` | Garis pemisah / border |
| `--putih` | `#ffffff` | Background kartu, teks terbalik |

## Tipografi

| Elemen | Font | Ukuran | Keterangan |
|--------|------|--------|------------|
| Body | system-ui, -apple-system, Segoe UI, Roboto, Arial | Inherit | Font sans-serif sistem |
| h1, h2, h3 | Sama dengan body | Berdasarkan kelas | Warna hijau-tua, line-height 1.2 |
| p | Sama dengan body | Inherit | Line-height 1.65 |
| `.meta` | Sama dengan body | 0.875rem | Warna abu, untuk keterangan kecil |

## Komponen Dasar

### Tombol (`.tombol`)

| Variasi | Deskripsi |
|---------|-----------|
| Default | Background hijau, teks putih, border hijau, radius 999px |
| Hover | Background hijau-tua |
| `.tombol-garis` | Background transparan, border putih (untuk hero) |
| `.tombol-kecil` | Padding lebih kecil, font lebih kecil |
| `.tombol-bahaya` | Background merah (#b91c1c) |

### Kartu (`.kartu`)

| Kelas | Deskripsi |
|-------|-----------|
| `.kartu` | Background putih, shadow, border, radius 14px |
| `.kartu-isi` | Padding dalam kartu (1.1rem 1.25rem 1.4rem) |
| `.kartu-pengurus` | Text center, padding 1.25px |
| `.kartu-gambar` | Gambar dengan aspect-ratio 16/9, object-fit cover |

### Formulir (`.formulir`)

- Background putih, padding 1.5rem, border radius 14px, border 1px solid.
- Setiap `.bidang` (field group) memiliki margin-bottom 1rem.
- Input, textarea, select: lebar 100%, padding 0.65rem 0.8rem, border radius 10px.

### Notifikasi (`.pemberitahuan`)

| Variasi | Background | Warna Teks |
|---------|------------|------------|
| `.pemberitahuan-sukses` | `#dcfce7` (hijau muda) | `#14532d` |
| `.pemberitahuan-galat` | `#fee2e2` (merah muda) | `#7f1d1d` |

## Layout Components

| Kelas | Deskripsi |
|-------|-----------|
| `.wadah` | Kontainer utama, lebar maksimal 1120px, margin auto |
| `.bagian` | Section dengan padding 3rem 0 |
| `.bagian-kepala` | Header section dengan judul dan tautan, flex space-between |
| `.grid` | Grid responsif, minmax 280px per kolom |
| `.dua-kolom` | Layout dua kolom |
| `.bagian-kecil` | Section kecil di dalam halaman |
| `.artikel` | Kontainer artikel |
| `.meta` | Teks keterangan kecil |
| `.kosong` | Teks kosong (italic, warna abu) |

## Hero Section

| Kelas | Deskripsi |
|-------|-----------|
| `.hero-dinamis` | Hero dengan background hijau-tua, slideshow foto |
| `.hero-slide-layer` | Lapisan slideshow foto |
| `.hero-slide-item` | Setiap item foto dalam slideshow |
| `.hero-siluet-mask` | Mask gradasi hijau di atas foto |
| `.hero-vanta-layer` | Lapisan efek Vanta.js |
| `.hero-konten` | Konten hero (judul, tagline, tombol) |
| `.hero-indikator` | Indikator slide (titik navigasi) |
| `.hero-titik` | Titik indikator (aktif: emas, nonaktif: putih transparan) |

## Animasi

| Library | Penggunaan |
|---------|------------|
| GSAP | Split heading (kata muncul satu per satu), scroll trigger |
| Lenis | Smooth scroll di seluruh halaman |
| Motion (Framer Motion) | Kartu animasi masuk, hover effect |
| Lottie | Animasi fitur masjid (JSON-based) |
| Vanta.js | Efek latar 3D di hero section |

## Responsivitas

- Grid menggunakan `repeat(auto-fit, minmax(280px, 1fr))` untuk kartu.
- Menu navigasi menyembunyikan di layar < 820px, ditampilkan dengan tombol menu.
- Ukuran font menggunakan `clamp()` untuk skala responsif.
- Gambar menggunakan `max-width: 100%; height: auto;`.

## Aksesibilitas

- Semua gambar memiliki atribut `alt`.
- Link dan tombol memiliki arahan yang jelas.
- Warna kontras: hijau-tua pada background krem/putih memberikan kontras yang cukup.
- `prefers-reduced-motion` dihubungkan untuk mengurangi animasi jika diperlukan pengguna.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0