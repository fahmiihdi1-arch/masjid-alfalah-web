# Data Dictionary — Kamus Data

## Tabel Django (Managed)

### `profil`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel untuk menyimpan profil organisasi masjid (satu baris saja) |
| Primary Key | `id` (BigAutoField) |
| Kolom Utama | `nama`, `nama_singkat`, `jenis`, `tentang`, `alamat` |

### `pengurus`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel untuk menyimpan data pengurus masjid |
| Primary Key | `id` (BigAutoField) |
| Kolom Utama | `nama`, `jabatan`, `periode`, `foto` |

### `layanan`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel untuk menyimpan program dan layanan masjid |
| Primary Key | `id` (BigAutoField) |
| Kolom Utama | `nama`, `slug`, `ringkasan`, `deskripsi` |

### `berita`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel untuk menyimpan artikel berita masjid |
| Primary Key | `id` (BigAutoField) |
| Kolom Utama | `judul`, `slug`, `ringkasan`, `isi`, `status` |

### `agenda`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel untuk menyimpan jadwal kegiatan masjid |
| Primary Key | `id` (BigAutoField) |
| Kolom Utama | `nama_kegiatan`, `waktu_mulai`, `tempat` |

### `pesan_masuk`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel untuk menyimpan pesan kontak dari jamaah |
| Primary Key | `id` (BigAutoField) |
| Kolom Utama | `nama`, `email`, `subjek`, `pesan`, `sudah_dibaca` |

### `tautan_terkait`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel untuk menyimpan tautan eksternal terkait |
| Primary Key | `id` (BigAutoField) |
| Kolom Utama | `nama`, `url` |

## Tabel Supabase (Unmanaged)

### `profil_masjid`

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel profil masjid dari Supabase |
| Primary Key | `id` (SmallIntegerField) |
| Kolom Utama | `nama_masjid`, `alamat`, `deskripsi`, `visi`, `misi` |

### `berita` (Supabase)

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel berita dari Supabase |
| Primary Key | `id` (UUIDField) |
| Kolom Utama | `judul`, `slug`, `konten`, `status` |

### `agenda` (Supabase)

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel agenda dari Supabase |
| Primary Key | `id` (UUIDField) |
| Kolom Utama | `nama_agenda`, `tanggal_mulai`, `lokasi` |

### `program` (Supabase)

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel program dari Supabase |
| Primary Key | `id` (UUIDField) |
| Kolom Utama | `nama_program`, `deskripsi`, `status` |

### `pesanjamaah` (Supabase)

| Item | Nilai |
|------|-------|
| Deskripsi | Tabel pesan jamaah dari Supabase |
| Primary Key | `id` (UUIDField) |
| Kolom Utama | `nama`, `email`, `pesan` |

## Glosarium Istilah Database

| Istilah | Arti |
|--------|------|
| Managed | Tabel yang dikelola oleh Django migration (`makemigrations`/`migrate`) |
| Unmanaged | Tabel yang ada di database eksternal, Django hanya membaca (`managed = False`) |
| Slug | Teks pendek yang digunakan dalam URL, dihasilkan dari judul/nama |
| ImageField | Field Django untuk menyimpan file gambar |
| DateTimeField | Field untuk menyimpan tanggal dan waktu |
| UUIDField | Field untuk menyimpan identifier unik universal |
| SmallIntegerField | Field untuk bilangan bulat kecil (digunakan untuk ID manual) |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0