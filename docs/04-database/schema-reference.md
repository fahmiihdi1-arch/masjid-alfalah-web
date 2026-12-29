# Schema Reference — Referensi Skema Database

Dokumen ini memberikan referensi lengkap untuk setiap tabel dalam database, termasuk nama kolom, tipe data, primary key, foreign key, nullable, dan default value.

## Tabel Django (Managed)

### 1. `profil`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | BigAutoField | Ya | Tidak | — | Primary key |
| nama | varchar(200) | — | Tidak | — | Nama organisasi |
| nama_singkat | varchar(60) | — | Tidak | — | Nama singkat organisasi |
| jenis | varchar(20) | — | Tidak | `aum_lainnya` | Jenis organisasi (Pilihan: prm, aum_pendidikan, aum_kesehatan, aum_sosial, aum_ekonomi, aum_lainnya) |
| organisasi_induk | varchar(200) | — | Ya (blank) | — | Organisasi induk |
| tagline | varchar(200) | — | Ya (blank) | — | Tagline |
| tentang | TextField | — | Tidak | — | Deskripsi tentang organisasi |
| sejarah | TextField | — | Ya (blank) | — | Sejarah organisasi |
| visi | TextField | — | Ya (blank) | — | Visi organisasi |
| misi | TextField | — | Ya (blank) | — | Misi organisasi (satu per baris) |
| alamat | TextField | — | Tidak | — | Alamat lengkap |
| telepon | varchar(30) | — | Ya (blank) | — | Nomor telepon |
| email | EmailField(254) | — | Ya (blank) | — | Alamat email |
| jam_layanan | varchar(200) | — | Ya (blank) | — | Jam layanan |
| gambar_utama | ImageField | — | Ya (blank) | — | Gambar profil utama |
| angka_1_label | varchar(60) | — | Ya (blank) | — | Label statistik 1 |
| angka_1_nilai | varchar(30) | — | Ya (blank) | — | Nilai statistik 1 |
| angka_2_label | varchar(60) | — | Ya (blank) | — | Label statistik 2 |
| angka_2_nilai | varchar(30) | — | Ya (blank) | — | Nilai statistik 2 |
| angka_3_label | varchar(60) | — | Ya (blank) | — | Label statistik 3 |
| angka_3_nilai | varchar(30) | — | Ya (blank) | — | Nilai statistik 3 |

**Constraint:** Hanya boleh satu baris data (divalidasi di model `clean()`).

### 2. `pengurus`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | BigAutoField | Ya | Tidak | — | Primary key |
| nama | varchar(150) | — | Tidak | — | Nama pengurus |
| jabatan | varchar(150) | — | Tidak | — | Jabatan |
| periode | varchar(30) | — | Tidak | — | Periode jabatan (contoh: 2022–2027) |
| foto | ImageField | — | Ya (blank) | — | Foto pengurus |
| urutan | PositiveSmallIntegerField | — | Tidak | 0 | Urutan tampilan |

**Ordering:** `urutan`, `id`

### 3. `layanan`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | BigAutoField | Ya | Tidak | — | Primary key |
| nama | varchar(150) | — | Tidak | — | Nama layanan/program |
| slug | SlugField(200) | UK | Ya (blank) | — | Slug untuk URL |
| ringkasan | varchar(300) | — | Tidak | — | Ringkasan singkat |
| deskripsi | TextField | — | Tidak | — | Deskripsi lengkap |
| gambar | ImageField | — | Ya (blank) | — | Gambar layanan |
| urutan | PositiveSmallIntegerField | — | Tidak | 0 | Urutan tampilan |

**Ordering:** `urutan`, `id`  
**Slug:** Digenerate otomatis dari nama jika kosong.

### 4. `berita`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | BigAutoField | Ya | Tidak | — | Primary key |
| judul | varchar(200) | — | Tidak | — | Judul berita |
| slug | SlugField(220) | UK | Ya (blank) | — | Slug untuk URL |
| ringkasan | varchar(300) | — | Tidak | — | Ringkasan berita |
| isi | TextField | — | Tidak | — | Isi lengkap berita |
| gambar | ImageField | — | Ya (blank) | — | Gambar berita |
| tanggal_terbit | DateTimeField | — | Tidak | `timezone.now` | Tanggal publikasi |
| status | varchar(10) | — | Tidak | `draf` | Status: `draf` atau `terbit` |

**Ordering:** `-tanggal_terbit`  
**Manager:** `BeritaQuerySet.terbit()` hanya mengembalikan berita status `terbit` dengan tanggal <= sekarang.

### 5. `agenda`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | BigAutoField | Ya | Tidak | — | Primary key |
| nama_kegiatan | varchar(200) | — | Tidak | — | Nama kegiatan |
| waktu_mulai | DateTimeField | — | Tidak | — | Waktu mulai kegiatan |
| tempat | varchar(200) | — | Tidak | — | Tempat kegiatan |
| keterangan | TextField | — | Ya (blank) | — | Keterangan tambahan |

**Ordering:** `waktu_mulai`

### 6. `pesan_masuk`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | BigAutoField | Ya | Tidak | — | Primary key |
| nama | varchar(100) | — | Tidak | — | Nama pengirim |
| email | EmailField(254) | — | Tidak | — | Email pengirim |
| subjek | varchar(150) | — | Tidak | — | Subjek pesan |
| pesan | TextField | — | Tidak | — | Isi pesan |
| waktu_kirim | DateTimeField | — | Tidak | `auto_now_add` | Waktu pesan dikirim |
| sudah_dibaca | BooleanField | — | Tidak | False | Status sudah dibaca |

**Ordering:** `-waktu_kirim`

### 7. `tautan_terkait`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | BigAutoField | Ya | Tidak | — | Primary key |
| nama | varchar(100) | — | Tidak | — | Nama tautan |
| url | URLField | — | Tidak | — | URL tujuan |
| urutan | PositiveSmallIntegerField | — | Tidak | 0 | Urutan tampilan |

**Ordering:** `urutan`, `id`

---

## Tabel Supabase (Unmanaged / `managed = False`)

### 8. `profil_masjid`

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | SmallIntegerField | Ya | Tidak | — | Primary key |
| nama_masjid | varchar(150) | — | Tidak | — | Nama masjid |
| alamat | TextField | — | Ya | — | Alamat |
| deskripsi | TextField | — | Ya | — | Deskripsi |
| sejarah | TextField | — | Ya | — | Sejarah |
| visi | TextField | — | Ya | — | Visi |
| misi | TextField | — | Ya | — | Misi |
| telepon | varchar(20) | — | Ya | — | Telepon |
| email | varchar(150) | — | Ya | — | Email |
| logo_url | TextField | — | Ya | — | URL logo |
| foto_url | TextField | — | Ya | — | URL foto |
| latitude | DecimalField(10,7) | — | Ya | — | Lintang |
| longitude | DecimalField(10,7) | — | Ya | — | Bujur |
| created_at | DateTimeField | — | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | — | Ya | — | Waktu diupdate |

**db_table:** `profil_masjid`  
**Managed:** Tidak (hanya read-only via Django)

### 9. `berita` (Supabase)

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | UUIDField | Ya | Tidak | — | Primary key |
| judul | varchar(200) | — | Tidak | — | Judul |
| slug | varchar(220) | UK | Tidak | — | Slug |
| kategori | varchar(100) | — | Ya | — | Kategori |
| ringkasan | TextField | — | Ya | — | Ringkasan |
| konten | TextField | — | Tidak | — | Konten lengkap |
| gambar_url | TextField | — | Ya | — | URL gambar |
| penulis | varchar(150) | — | Ya | — | Penulis |
| status | varchar(20) | — | Ya | — | Status publikasi |
| tanggal_publikasi | DateTimeField | — | Ya | — | Tanggal publikasi |
| created_at | DateTimeField | — | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | — | Ya | — | Waktu diupdate |

**db_table:** `berita`  
**Managed:** Tidak

### 10. `agenda` (Supabase)

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | UUIDField | Ya | Tidak | — | Primary key |
| nama_agenda | varchar(200) | — | Tidak | — | Nama agenda |
| slug | varchar(220) | UK | Ya | — | Slug |
| deskripsi | TextField | — | Ya | — | Deskripsi |
| lokasi | TextField | — | Ya | — | Lokasi |
| tanggal_mulai | DateTimeField | — | Tidak | — | Tanggal mulai |
| tanggal_selesai | DateTimeField | — | Ya | — | Tanggal selesai |
| gambar_url | TextField | — | Ya | — | URL gambar |
| penanggung_jawab | varchar(150) | — | Ya | — | Penanggung jawab |
| status | varchar(20) | — | Ya | — | Status |
| created_at | DateTimeField | — | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | — | Ya | — | Waktu diupdate |

**db_table:** `agenda`  
**Managed:** Tidak

### 11. `program` (Supabase)

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | UUIDField | Ya | Tidak | — | Primary key |
| nama_program | varchar(200) | — | Tidak | — | Nama program |
| slug | varchar(220) | UK | Ya | — | Slug |
| kategori | varchar(100) | — | Ya | — | Kategori |
| deskripsi | TextField | — | Ya | — | Deskripsi |
| tujuan | TextField | — | Ya | — | Tujuan |
| gambar_url | TextField | — | Ya | — | URL gambar |
| tanggal_mulai | DateField | — | Ya | — | Tanggal mulai |
| tanggal_selesai | DateField | — | Ya | — | Tanggal selesai |
| status | varchar(20) | — | Ya | — | Status |
| created_at | DateTimeField | — | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | — | Ya | — | Waktu diupdate |

**db_table:** `program`  
**Managed:** Tidak

### 12. `pesanjamaah` (Supabase)

| Kolom | Tipe Data | PK | Nullable | Default | Deskripsi |
|-------|-----------|----|----------|---------|-----------|
| id | UUIDField | Ya | Tidak | — | Primary key |
| nama | varchar(255) | — | Tidak | — | Nama |
| email | EmailField(254) | — | Ya | — | Email |
| nomor_telepon | varchar(30) | — | Ya | — | Nomor telepon |
| subjek | varchar(255) | — | Ya | — | Subjek |
| pesan | TextField | — | Tidak | — | Isi pesan |

**db_table:** `pesanjamaah`  
**Managed:** Tidak  
**Note:** Serializer `PesanJamaahSupabaseSerializer` juga mencakup field `status` dan `balasan` yang **tidak ada** dalam model — ini adalah potensi inkonsistensi (NEEDS VERIFICATION).

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0