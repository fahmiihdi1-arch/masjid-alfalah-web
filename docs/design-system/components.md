# Components — Spesifikasi Komponen UI

Dokumen ini mendefinisikan spesifikasi visual dan perilaku komponen-komponen UI dasar yang digunakan dalam Website Profil Masjid Al-Falah Baluwarti. Semua komponen harus mengikuti desain tokens yang telah ditetapkan.

## 1. Button (Tombol)

### Variasi

| Variasi | Background | Text | Border | Penggunaan |
|---------|------------|------|--------|------------|
| Primary | `--color-primary` (#16845B) | Putih | Transparent | Aksi utama (Simpan, Kirim, Publikasikan) |
| Secondary | Transparent | `--color-primary` | `--color-primary` | Aksi sekunder (Batal, Reset) |
| Ghost | Transparent | `--color-text-secondary` | Transparent | Tautan bertindak sebagai tombol |
| Danger | `--color-error` (#B91C1C) | Putih | Transparent | Hapus, Batalkan (hanya admin) |

### Ukuran

| Ukuran | Padding | Font Size | Penggunaan |
|--------|---------|-----------|------------|
| Kecil (`sm`) | 0.3rem 0.85rem | 0.85rem | Tabel aksi, toolbar |
| Standar (`md`) | 0.7rem 1.3rem | 1rem | Form utama, halaman publik |
| Besar (`lg`) | 1rem 2rem | 1.125rem | Hero CTA, halaman landing |

### State

| State | Visual |
|-------|--------|
| Default | Warna standar |
| Hover | Primary menjadi `--color-primary-dark` (#105B43) |
| Active | Sedikit lebih gelap dari hover |
| Focus | Ring fokus `--color-primary` dengan opacity 0.5 |
| Disabled | Abu-abu kehijauan (#9CC3B1), cursor not-allowed |

### Aturan

- Semua tombol harus memiliki `border-radius` minimal `--radius-full` (pilbulat) atau `--radius-md` (10px).
- Font weight minimal 600 (semibold).
- Tidak ada tombol tanpa label teks (kecuali ikon dengan `aria-label`).
- Tombol disabled harus tetap bisa difokuskan keyboard tetapi tidak memicu aksi.

## 2. Card

### Standar Card

| Properti | Nilai |
|----------|-------|
| Background | `--color-white` |
| Border | 1px `--color-border` |
| Border radius | `--radius-lg` (14px) |
| Shadow | `--shadow-md` |
| Padding | `--space-6` (1.5rem) |
| Hover shadow | `--shadow-lg` |
| Hover border | `--color-primary` |

### Jenis Card

| Jenis | Deskripsi | Penggunaan |
|-------|-----------|------------|
| Card Standar | Card umum dengan padding standar | Berita, agenda, profil, layanan |
| Card Statistik | Card dengan angka besar + label | Dashboard admin, halaman beranda |
| Card Pengurus | Card dengan foto bulat + nama + jabatan | Halaman profil |
| Card Aksi | Card dengan tombol aksi prominent | Halaman admin |
| Card Kosong | Card dengan teks italic abu-abu | Saat tidak ada data |

### Aturan

- Setiap card harus memiliki judul yang jelas (h3 atau h4).
- Gambar dalam card harus menggunakan `object-fit: cover` dan `aspect-ratio`.
- Card tidak boleh menumpuk konten terlalu banyak (maksimal 3-4 elemen utama).
- Hover interaction pada card bersifat opsional (hanya untuk card yang dapat diklik).

## 3. Form Input

### Standar Input

| Properti | Nilai |
|----------|-------|
| Background | `--color-white` |
| Border | 1px `--color-border` |
| Border radius | `--radius-md` (10px) |
| Padding | 0.65rem 0.8rem |
| Font size | 1rem (`--text-base`) |
| Focus border | `--color-primary` |
| Focus ring | Tidak ada outline browser, gunakan custom ring |

### Jenis Field

| Jenis | Komponen | Keterangan |
|-------|----------|------------|
| Text | `<input type="text">` | Nama, judul, subjek |
| Email | `<input type="email">` | Alamat email |
| Password | `<input type="password">` | Kata sandi admin |
| Number | `<input type="number">` | Nominal transaksi |
| Date | `<input type="date">` | Tanggal agenda |
| Select | `<select>` | Kategori, status |
| Textarea | `<textarea>` | Pesan, isi berita, deskripsi |
| File | `<input type="file">` | Unggah gambar berita |

### Label dan Helper

- Setiap input harus memiliki `<label>` yang terasosiasi dengan `for` dan `id`.
- Helper text ditempatkan di bawah input, warna `--color-text-secondary`, ukuran `--text-sm`.
- Error message ditampilkan di bawah input, warna `--color-error`, ukuran `--text-sm`.
- Validasi dilakukan baik di sisi client (HTML5) maupun server (Django serializer).

## 4. Badge / Status

| Status | Background | Text | Border | Penggunaan |
|--------|------------|------|--------|------------|
| Aktif / Terbit | `--color-primary-soft` (#E8F5EE) | `--color-primary-dark` (#105B43) | Transparent | Berita diterbitkan, agenda akan datang |
| Pending / Draf | `#FEF3C7` | `#92400E` | Transparent | Berita draf, transaksi menunggu |
| Gagal / Error | `#FEF2F2` | `#991B1B` | Transparent | Error transaksi, pesan gagal |
| Info | `#F0FDFA` | `#0F766E` | Transparent | Informasi umum |

### Aturan

- Badge harus memiliki `border-radius` `--radius-full` (pilbulat).
- Padding badge: 0.25rem 0.75rem.
- Font size badge: `--text-xs` (0.75rem), font weight 600.
- Badge tidak boleh memiliki shadow.

## 5. Tabel

| Properti | Nilai |
|----------|-------|
| Background | `--color-white` |
| Border | 1px `--color-border` |
| Border radius | `--radius-md` (10px) |
| Padding sel | 0.7rem 1rem |
| Background header | `#f1f5f2` |
| Zebra row | `#f9faf9` (baris genap) |
| Hover row | `#f2fa f5` (hanya admin) |

### Aturan

- Header tabel harus menggunakan font weight 600, ukuran `--text-sm`.
- Sel data menggunakan `--text-base` atau `--text-sm`.
- Tabel harus dapat di-scroll horizontal pada layar sempit (`overflow-x: auto`).
- Status dalam tabel harus menggunakan badge.

## 6. Modal / Dialog

| Properti | Nilai |
|----------|-------|
| Background overlay | `rgba(0, 0, 0, 0.4)` |
| Background dialog | `--color-white` |
| Border radius | `--radius-lg` (14px) |
| Padding | `--space-6` (1.5rem) |
| Lebar maksimal | 620px |
| Posisi | Center layar |

### Aturan

- Modal harus memiliki tombol tutup (X) di sudut kanan atas.
- Klik di luar modal harus menutup modal.
- Tombol Escape harus menutup modal.
- Fokus pindah ke elemen interaktif pertama dalam modal saat dibuka.
- Modal harus memiliki `role="dialog"` dan `aria-modal="true"`.

## 7. Toast / Notifikasi

| Jenis | Background | Text | Icon | Posisi |
|-------|------------|------|------|--------|
| Sukses | `#dcfce7` | `#14532d` | ✅ | Kanan bawah |
| Error | `#fee2e2` | `#7f1d1d` | ❌ | Kanan bawah |
| Peringatan | `#fef3c7` | `#92400E` | ⚠️ | Kanan bawah |
| Info | `#f0fdfa` | `#0f766e` | ℹ️ | Kanan bawah |

### Aturan

- Toast muncul di sudut kanan bawah layar.
- Toast otomatis hilang dalam 5 detik (kecuali error).
- Toast memiliki tombol tutup (X).
- Maksimal 3 toast tampil secara bersamaan.

## 8. Avatar / Foto Profil

| Properti | Nilai |
|----------|-------|
| Bentuk | Bulat (`--radius-full`) |
| Ukuran kecil | 40px |
| Ukuran sedang | 80px |
| Ukuran besar | 110px |
| Background kosong | `#e5e7eb` |
| Border | Tidak ada (atau 2px putih pada card) |

### Aturan

- Jika gambar gagal dimuat, tampilkan placeholder bulat dengan warna abu-abu.
- Gambar harus menggunakan `object-fit: cover`.
- Alt text harus diisi dengan nama orang atau deskripsi singkat.

## 9. Skeleton / Loading State

| Properti | Nilai |
|----------|-------|
| Background | `#f3f4f6` (abu-abu sangat terang) |
| Animasi | Pulse halus (1.5s, infinite) |
| Border radius | Sesuai komponen yang dimuat |

### Aturan

- Gunakan skeleton saat memuat data dari API.
- Jangan menggunakan spinner untuk halaman yang sudah pernah dimuat (gunakan skeleton halus).
- Skeleton harus memiliki bentuk yang mirip dengan konten asli (teks baris, gambar persegi).

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0