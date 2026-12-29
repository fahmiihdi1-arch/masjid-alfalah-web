# Dashboard UI — Desain Admin Dashboard

Dokumen ini mendefinisikan desain antarmuka dashboard admin untuk pengelolaan konten Masjid Al-Falah Baluwarti. Dashboard dirancang untuk pengurus masjid yang mengelola berita, agenda, dan pesan masuk.

## 1. Layout Dashboard

```
┌─────────────────────────────────────────────────────────────────────┐
│                      Header Admin (sticky)                          │
│  [Logo] [Selamat datang, Nama] [Notifikasi] [Profil] [Keluar]       │
├──────────────┬───────────────────────────────────────────────────────┤
│ Sidebar      │                                                       │
│ Vertikal     │  [Stat Cards]                                         │
│              │  [┌─────────┐ ┌─────────┐ ┌─────────┐]                │
│              │  │ Total   │ │ Berita  │ │ Agenda  │                   │
│              │  │ Pesan   │ │ Draf    │ │ Akan    │                   │
│              │  │ Baru    │ │         │ │ Datang  │                   │
│              │  └─────────┘ └─────────┘ └─────────┘                   │
│              │                                                       │
│              │  [Tabel Data]                                         │
│              │  [Judul | Status | Aksi]                              │
│              │  [─────────────────────────]                          │
│              │                                                       │
└──────────────┴───────────────────────────────────────────────────────┘
```

## 2. Halaman Dashboard Utama (`/kelola/`)

### Statistik Ringkasan

Card statistik ditampilkan di bagian atas dashboard dengan grid 4 kolom pada desktop.

| Kartu | Angka | Label | Ikon | Warna Aksen |
|-------|-------|-------|------|-------------|
| Total Berita | 15 | Berita Terbit | 📰 | Hijau |
| Berita Draf | 3 | Menunggu Publikasi | 📝 | Amber |
| Total Agenda | 8 | Kegiatan Akan Datang | 📅 | Hijau |
| Pesan Baru | 5 | Belum Dibaca | ✉️ | Abu-abu |

### Kartu Navigasi Cepat

Di bawah statistik, terdapat tiga kartu navigasi:

| Kartu | Judul | Deskripsi | Tombol |
|-------|-------|-----------|--------|
| Kelola Berita | Kelola Berita | Buat, ubah, atur status terbit/draf, unggah gambar | Buka Berita |
| Kelola Agenda | Kelola Agenda | Tambah, perbarui, hapus jadwal kajian | Buka Agenda |
| Pesan Jamaah | Pesan Jamaah | Tinjau pesan masuk dan tandai sudah dibaca | Buka Pesan |

### Aturan

- Setiap kartu statistik memiliki angka utama yang besar (`--text-3xl` atau `--text-4xl`) dan label di bawahnya (`--text-sm`, warna sekunder).
- Kartu navigasi memiliki ikon, judul, deskripsi singkat, dan tombol aksi.
- Tidak ada grafik yang kompleks pada dashboard utama (untuk mempertahankan kecepatan muat).

## 3. Halaman Kelola Berita (`/kelola/berita`)

### Struktur Halaman

```
┌─────────────────────────────────────────────────────────────┐
│ Kembali ke Dashboard    Kelola Berita                      │
├─────────────────────────────────────────────────────────────┤
│ [Notifikasi sukses/galat jika ada]                         │
├──────────┬──────────────────────────────────────────────────┤
│ Form     │ Daftar Berita                                    │
│ Tambah/  │                                                  │
│ Ubah     │ [Judul] [Status] [Aksi]                          │
│ Berita   │ [─────────────────────────────────────────────]   │
│          │ [Berita 1] [Terbit] [Edit] [Hapus]              │
│          │ [Berita 2] [Draf]   [Edit] [Hapus]              │
│          │                                                  │
└──────────┴──────────────────────────────────────────────────┘
```

### Form Berita

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| Judul Berita | Text | Ya | Minimal 5 karakter |
| Ringkasan | Textarea | Ya | Ringkasan singkat |
| Isi Berita | Textarea | Ya | Isi lengkap berita |
| Status Publikasi | Select | Ya | Terbit / Draf |
| Gambar Utama | File | Tidak | Format image/* |

### Aturan

- Form dan daftar berita ditampilkan side-by-side pada desktop, bertumpuk pada mobile.
- Status ditampilkan sebagai badge (hijau untuk terbit, abu-abu untuk draf).
- Tombol aksi (Edit, Hapus) dalam bentuk tombol kecil (`--text-sm`).
- Tombol hapus menggunakan warna danger (`--color-error`).

## 4. Halaman Kelola Agenda (`/kelola/agenda`)

### Struktur Halaman

Sama dengan halaman kelola berita, dengan form agenda:

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| Nama Kegiatan | Text | Ya | Nama kegiatan |
| Waktu Mulai | Datetime-local | Ya | Tanggal dan waktu |
| Tempat | Text | Tidak | Lokasi kegiatan |
| Keterangan | Textarea | Tidak | Detail tambahan |

### Daftar Agenda

| Kolom | Deskripsi |
|-------|-----------|
| Kegiatan | Nama kegiatan + tempat |
| Waktu | Tanggal dan waktu (format Indonesia) |
| Aksi | Edit / Hapus |

## 5. Halaman Kelola Pesan (`/kelola/pesan`)

### Struktur Halaman

Daftar pesan masuk dengan status dibaca/belum dibaca.

| Item | Deskripsi |
|------|-----------|
| Subjek | Judul pesan |
| Pengirim | Nama + email |
| Status | Badge "Baru" (merah muda) atau "Sudah dibaca" (hijau) |
| Aksi | Tombol "Tandai Dibaca" (hanya untuk pesan baru) |

### Aturan

- Pesan baru ditampilkan dengan indikator visual (badge merah atau titik biru).
- Pesan yang sudah ditandai dibaca tidak memiliki badge.
- Tombol "Tandai Dibaca" berubah status secara langsung tanpa reload halaman.

## 6. Halaman Login Admin (`/kelola/login`)

### Struktur

```
┌─────────────────────────────────────────┐
│         Masuk Dashboard Pengurus        │
│                                         │
│  [Username ________________]            │
│  [Password ________________]            │
│                                         │
│         [      Masuk      ]             │
│                                         │
└─────────────────────────────────────────┘
```

### Aturan

- Halaman login menggunakan container maksimal 400px, center layar.
- Judul halaman menggunakan `--text-2xl`.
- Pesan error ditampilkan di atas form, warna `--color-error`.
- Tombol masuk menggunakan warna primary (`--color-primary`).

## 7. Header Admin

| Komponen | Deskripsi |
|----------|-----------|
| Logo | Logo kecil di sebelah kiri |
| Selamat datang | Teks "Selamat datang, [Nama]" |
| Notifikasi | Ikon lencana dengan badge jumlah |
| Profil | Ikon pengguna atau avatar |
| Keluar | Teks "Keluar" dengan ikon logout |

### Aturan

- Header admin memiliki shadow lembut (`--shadow-sm`).
- Tinggi header minimal 64px.
- Tombol keluar menggunakan style tombol kecil, warna abu-abu atau merah.

## 8. Empty State

Ketika tidak ada data (berita, agenda, pesan):

| Elemen | Deskripsi |
|--------|-----------|
| Ikon | Ikon kosong (sudah ada di komponen `kosong`) |
| Teks | "Belum ada data tersedia" atau serupa |
| Tombol | Opsional, untuk menambah data baru |

### Aturan

- Empty state harus memiliki padding yang cukup (`--space-12`).
- Teks menggunakan warna `--color-text-secondary`, style italic.
- Tidak ada shadow pada empty state.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0