# Navigation — Navigasi

Dokumen ini mendefinisikan standar navigasi untuk Website Profil Masjid Al-Falah Baluwarti, mencakup navigasi publik (header) dan navigasi admin (sidebar).

## 1. Header Navigasi (Publik)

### Struktur

```
┌─────────────────────────────────────────────────────────────┐
│ [Logo] [Nama Masjid]          [Beranda] [Profil] [Program]   │
│                                                          [Berita] [Agenda] [Kontak]    │
└─────────────────────────────────────────────────────────────┘
```

### Komponen

| Komponen | Deskripsi |
|----------|-----------|
| Logo | Logo Masjid Al-Falah di sebelah kiri, dikaitkan ke halaman beranda |
| Nama Masjid | Teks nama masjid di samping logo |
| Menu Navigasi | Daftar tautan ke halaman utama (Beranda, Profil, Program, Berita, Agenda, Kontak) |
| Tombol Menu Mobile | Hamburger menu pada layar < 820px |

### Aturan

- Item navigasi aktif harus memiliki background lembut (`#e8f1ec`) dan warna teks hijau (`--color-primary`).
- Item navigasi hover harus memiliki background lembut.
- Logo dan nama masjid diklik untuk kembali ke halaman beranda.
- Menu navigasi pada mobile ditampilkan sebagai drawer/overlay dari kiri.
- Setiap item navigasi harus memiliki `aria-label` yang deskriptif.

### Item Navigasi Publik

| Label | Path | Keterangan |
|-------|------|------------|
| Beranda | `/` | Halaman utama |
| Profil | `/profil` | Informasi organisasi masjid |
| Program | `/layanan` | Program dan layanan masjid |
| Berita | `/berita` | Daftar berita dan informasi |
| Agenda | `/agenda` | Jadwal kegiatan masjid |
| Kontak | `/kontak` | Formulir kontak |

## 2. Sidebar Navigasi (Admin)

### Struktur

```
┌─────────────────────────────────────────┐
│ [Logo] [Nama Singkat]                   │
├─────────────────────────────────────────┤
│ [🏠] Beranda                            │
│ [📰] Beranta (aktif)  ●                 │
│ [📅] Agenda                       ○     │
│ [✉️] Pesan                        ○     │
├─────────────────────────────────────────┤
│ [🚪] Keluar                             │
└─────────────────────────────────────────┘
```

### Komponen

| Komponen | Deskripsi |
|----------|-----------|
| Logo Admin | Logo kecil di atas sidebar |
| Nama Singkat | Nama organisasi (opsional, disembunyikan saat collapsed) |
| Item Menu | Ikon + teks label |
| Indikator Aktif | Garis vertikal di sisi kiri item aktif, background lembut |
| Badge Notifikasi | Lingkaran kecil pada item dengan item baru (misal: pesan belum dibaca) |
| Tombol Keluar | Di bagian bawah sidebar, warna merah atau abu-abu |

### Mode

| Mode | Lebar | Keterangan |
|------|-------|------------|
| Expanded | 256px | Ikon + teks label terlihat penuh |
| Collapsed | 80px | Hanya ikon, teks disembunyikan, tooltip muncul saat hover |

### Item Menu Admin

| Label | Ikon | Path | Keterangan |
|-------|------|------|------------|
| Beranda | 🏠 | `/kelola/` | Dashboard admin |
| Berita | 📰 | `/kelola/berita` | Kelola berita |
| Agenda | 📅 | `/kelola/agenda` | Kelola agenda |
| Pesan | ✉️ | `/kelola/pesan` | Kelola pesan masuk |
| Keluar | 🚪 | `/kelola/login` | Logout |

### Aturan

- Item aktif harus memiliki indikator visual yang jelas (garis vertikal kiri + background lembut).
- Setiap item memiliki tooltip ketika dalam mode collapsed.
- Ikon harus sederhana, konsisten gaya (outline atau filled, pilih salah satu).
- Sidebar pada mobile berubah menjadi drawer yang dapat ditutup.
- Item "Keluar" harus dipisahkan dari item menu utama dengan garis pemisah.

## 3. Breadcrumb (Admin)

### Struktur

```
Beranda > Kelola Berita > Tambah Berita
```

### Aturan

- Breadcrumb hanya digunakan pada halaman admin yang memiliki hierarki lebih dari satu level.
- Setiap tahunan breadcrumb adalah tautan kecuali halaman saat ini.
- Pemisah menggunakan tanda panah kanan (`>`) atau garis miring (`/`).
- Ukuran font `--text-sm`, warna `--color-text-secondary`.

## 4. Paginasi

### Standar

```
« Sebelumnya   Halaman 1   Berikutnya »
```

### Aturan

- Paginasi hanya digunakan pada daftar berita dan tabel data yang panjang.
- Tombol "Sebelumnya" dan "Berikutnya" nonaktif pada halaman pertama/terakhir.
- Nomor halaman saat ini difokuskan (bold, warna hijau).
- Maksimal 5 tombol halaman ditampilkan sekaligus.
- Ukuran tombol paginasi `--text-sm`, padding 0.3rem 0.85rem.

## 5. Tautan WhatsApp

| Properti | Nilai |
|----------|-------|
| Posisi | Sudut kanan bawah (mengambang) |
| Background | Hijau WhatsApp standar (#16a34a) atau hijau primary (#16845B) |
| Ikon | 💬 |
| Teks | "WhatsApp" |
| Animasi | Muncul dengan fade-in halus |

### Aturan

- Tombol WhatsApp mengambang (fixed position) pada halaman publik.
- Tautan dibuka di tab baru (`target="_blank"`).
- Tautan harus memiliki `rel="noopener noreferrer"`.
- Saat tidak ada data WhatsApp dari API, tombol tidak ditampilkan.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0