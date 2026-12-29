# Models — Model Data Backend

Dokumen ini mencantumkan semua model Django yang didefinisikan di `backend/portal/models.py`, beserta field, tipe data, dan validasi.

## Model Managed (Dikelola oleh Django Migration)

### 1. `Profil`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | BigAutoField | Tidak | — | Primary key |
| nama | CharField(200) | Tidak | — | Nama organisasi |
| nama_singkat | CharField(60) | Tidak | — | Nama singkat |
| jenis | CharField(20) | Tidak | `aum_lainnya` | Jenis organisasi |
| organisasi_induk | CharField(200) | Ya | — | Organisasi induk |
| tagline | CharField(200) | Ya | — | Tagline |
| tentang | TextField | Tidak | — | Deskripsi tentang |
| sejarah | TextField | Ya | — | Sejarah |
| visi | TextField | Ya | — | Visi |
| misi | TextField | Ya | — | Misi (satu per baris) |
| alamat | TextField | Tidak | — | Alamat |
| telepon | CharField(30) | Ya | — | Telepon |
| email | EmailField(254) | Ya | — | Email |
| jam_layanan | CharField(200) | Ya | — | Jam layanan |
| gambar_utama | ImageField | Ya | — | Gambar profil |
| angka_1_label | CharField(60) | Ya | — | Label statistik 1 |
| angka_1_nilai | CharField(30) | Ya | — | Nilai statistik 1 |
| angka_2_label | CharField(60) | Ya | — | Label statistik 2 |
| angka_2_nilai | CharField(30) | Ya | — | Nilai statistik 2 |
| angka_3_label | CharField(60) | Ya | — | Label statistik 3 |
| angka_3_nilai | CharField(30) | Ya | — | Nilai statistik 3 |

**Validasi:** Hanya boleh satu baris data (`clean()` menolak jika sudah ada dan instance baru).

**Jenis pilihan (Jenis):**
- `prm`: PRM (Pimpinan Ranting Muhammadiyah)
- `aum_pendidikan`: AUM pendidikan
- `aum_kesehatan`: AUM kesehatan
- `aum_sosial`: AUM sosial
- `aum_ekonomi`: AUM ekonomi
- `aum_lainnya`: AUM lainnya (termasuk masjid)

### 2. `Pengurus`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | BigAutoField | Tidak | — | Primary key |
| nama | CharField(150) | Tidak | — | Nama pengurus |
| jabatan | CharField(150) | Tidak | — | Jabatan |
| periode | CharField(30) | Tidak | — | Periode jabatan |
| foto | ImageField | Ya | — | Foto pengurus |
| urutan | PositiveSmallIntegerField | Tidak | 0 | Urutan tampilan |

**Ordering:** `urutan`, `id`

### 3. `Layanan`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | BigAutoField | Tidak | — | Primary key |
| nama | CharField(150) | Tidak | — | Nama layanan |
| slug | SlugField(200) | Ya (blank) | — | Slug URL |
| ringkasan | CharField(300) | Tidak | — | Ringkasan |
| deskripsi | TextField | Tidak | — | Deskripsi |
| gambar | ImageField | Ya | — | Gambar |
| urutan | PositiveSmallIntegerField | Tidak | 0 | Urutan tampilan |

**Ordering:** `urutan`, `id`  
**Slug:** Digenerate otomatis jika kosong.

### 4. `Berita`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | BigAutoField | Tidak | — | Primary key |
| judul | CharField(200) | Tidak | — | Judul berita |
| slug | SlugField(220) | Ya (blank) | — | Slug URL |
| ringkasan | CharField(300) | Tidak | — | Ringkasan |
| isi | TextField | Tidak | — | Isi lengkap |
| gambar | ImageField | Ya | — | Gambar berita |
| tanggal_terbit | DateTimeField | Tidak | `timezone.now` | Tanggal publikasi |
| status | CharField(10) | Tidak | `draf` | Status: `draf` / `terbit` |

**Ordering:** `-tanggal_terbit`  
**Custom Manager:** `BeritaQuerySet.terbit()` hanya mengembalikan berita `terbit` dengan tanggal <= sekarang.

### 5. `Agenda`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | BigAutoField | Tidak | — | Primary key |
| nama_kegiatan | CharField(200) | Tidak | — | Nama kegiatan |
| waktu_mulai | DateTimeField | Tidak | — | Waktu mulai |
| tempat | CharField(200) | Tidak | — | Tempat |
| keterangan | TextField | Ya | — | Keterangan |

**Ordering:** `waktu_mulai`

### 6. `PesanMasuk`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | BigAutoField | Tidak | — | Primary key |
| nama | CharField(100) | Tidak | — | Nama pengirim |
| email | EmailField(254) | Tidak | — | Email pengirim |
| subjek | CharField(150) | Tidak | — | Subjek |
| pesan | TextField | Tidak | — | Isi pesan |
| waktu_kirim | DateTimeField | Tidak | `auto_now_add` | Waktu dikirim |
| sudah_dibaca | BooleanField | Tidak | False | Status dibaca |

**Ordering:** `-waktu_kirim`

### 7. `TautanTerkait`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | BigAutoField | Tidak | — | Primary key |
| nama | CharField(100) | Tidak | — | Nama tautan |
| url | URLField | Tidak | — | URL tujuan |
| urutan | PositiveSmallIntegerField | Tidak | 0 | Urutan tampilan |

**Ordering:** `urutan`, `id`

## Model Unmanaged (Supabase, `managed = False`)

### 8. `ProfilMasjid`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | SmallIntegerField | Tidak | — | Primary key |
| nama_masjid | CharField(150) | Tidak | — | Nama masjid |
| alamat | TextField | Ya | — | Alamat |
| deskripsi | TextField | Ya | — | Deskripsi |
| sejarah | TextField | Ya | — | Sejarah |
| visi | TextField | Ya | — | Visi |
| misi | TextField | Ya | — | Misi |
| telepon | CharField(20) | Ya | — | Telepon |
| email | CharField(150) | Ya | — | Email |
| logo_url | TextField | Ya | — | URL logo |
| foto_url | TextField | Ya | — | URL foto |
| latitude | DecimalField(10,7) | Ya | — | Lintang |
| longitude | DecimalField(10,7) | Ya | — | Bujur |
| created_at | DateTimeField | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | Ya | — | Waktu diupdate |

**db_table:** `profil_masjid`

### 9. `BeritaSupabase`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | UUIDField | Tidak | — | Primary key |
| judul | CharField(200) | Tidak | — | Judul |
| slug | CharField(220) | Tidak | — | Slug |
| kategori | CharField(100) | Ya | — | Kategori |
| ringkasan | TextField | Ya | — | Ringkasan |
| konten | TextField | Tidak | — | Konten |
| gambar_url | TextField | Ya | — | URL gambar |
| penulis | CharField(150) | Ya | — | Penulis |
| status | CharField(20) | Ya | — | Status |
| tanggal_publikasi | DateTimeField | Ya | — | Tanggal publikasi |
| created_at | DateTimeField | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | Ya | — | Waktu diupdate |

**db_table:** `berita`

### 10. `AgendaSupabase`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | UUIDField | Tidak | — | Primary key |
| nama_agenda | CharField(200) | Tidak | — | Nama agenda |
| slug | CharField(220) | Ya | — | Slug |
| deskripsi | TextField | Ya | — | Deskripsi |
| lokasi | TextField | Ya | — | Lokasi |
| tanggal_mulai | DateTimeField | Tidak | — | Tanggal mulai |
| tanggal_selesai | DateTimeField | Ya | — | Tanggal selesai |
| gambar_url | TextField | Ya | — | URL gambar |
| penanggung_jawab | CharField(150) | Ya | — | Penanggung jawab |
| status | CharField(20) | Ya | — | Status |
| created_at | DateTimeField | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | Ya | — | Waktu diupdate |

**db_table:** `agenda`

### 11. `ProgramSupabase`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | UUIDField | Tidak | — | Primary key |
| nama_program | CharField(200) | Tidak | — | Nama program |
| slug | CharField(220) | Ya | — | Slug |
| kategori | CharField(100) | Ya | — | Kategori |
| deskripsi | TextField | Ya | — | Deskripsi |
| tujuan | TextField | Ya | — | Tujuan |
| gambar_url | TextField | Ya | — | URL gambar |
| tanggal_mulai | DateField | Ya | — | Tanggal mulai |
| tanggal_selesai | DateField | Ya | — | Tanggal selesai |
| status | CharField(20) | Ya | — | Status |
| created_at | DateTimeField | Ya | — | Waktu dibuat |
| updated_at | DateTimeField | Ya | — | Waktu diupdate |

**db_table:** `program`

### 12. `PesanJamaahSupabase`

| Field | Tipe | Nullable | Default | Deskripsi |
|-------|------|----------|---------|-----------|
| id | UUIDField | Tidak | — | Primary key |
| nama | CharField(255) | Tidak | — | Nama |
| email | EmailField(254) | Ya | — | Email |
| nomor_telepon | CharField(30) | Ya | — | Nomor telepon |
| subjek | CharField(255) | Ya | — | Subjek |
| pesan | TextField | Tidak | — | Isi pesan |

**db_table:** `pesanjamaah`

**Catatan:** Serializer `PesanJamaahSupabaseSerializer` mereferensikan field `status` dan `balasan` yang **tidak didefinisikan** dalam model ini — potensi inkonsistensi (NEEDS VERIFICATION).

## Fungsi Helper

### `buat_slug_unik(model, teks, instance=None)`

Membuat slug dari teks, dengan penanganan duplikasi (menambahkan -2, -3, dst. jika slug sudah digunakan).

**Digunakan oleh:** Model `Layanan` dan `Berita` saat `save()`.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0