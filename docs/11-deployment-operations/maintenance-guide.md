# Maintenance Guide — Panduan Pemeliharaan

Dokumen ini memberikan panduan untuk pemeliharaan Website Profil Masjid Al-Falah Baluwarti setelah deployment.

## Jadwal Pemeliharaan

| Aktivitas | Frekuensi | Deskripsi |
|-----------|-----------|-----------|
| Backup database | Harian | Cadangkan database PostgreSQL |
| Update dependensi | Bulanan | Perbarui Python dan Node.js packages |
| Review log error | Mingguan | Periksa log error untuk pola masalah |
| Monitoring uptime | Kontinu | Pastikan website dapat diakses |
| Review konten | Mingguan | Pastikan berita dan agenda up-to-date |
| Audit keamanan | Triwulanan | Periksa kerentanan keamanan |

## Backup dan Restore

### Backup Database (PostgreSQL / Supabase)

```bash
# Jika menggunakan pg_dump (PostgreSQL mandiri)
pg_dump -h <host> -U <user> -d <dbname> > backup_$(date +%Y%m%d).sql

# Jika menggunakan Supabase, gunakan Supabase dashboard atau CLI
```

### Restore Database

```bash
psql -h <host> -U <user> -d <dbname> < backup_file.sql
```

### Backup File Media

```bash
# Folder media di backend
cp -r backend/media/ backup_media_$(date +%Y%m%d)/
```

## Update Dependensi

### Backend (Python)

```bash
cd backend
pip install --upgrade -r requirements.txt
# Atau menggunakan uv
uv lock --upgrade
uv sync
```

### Frontend (Node.js)

```bash
cd frontend
npm update
npm audit fix
```

## Migrasi Database

Setiap kali ada perubahan model:

```bash
cd backend
python manage.py makemigrations portal
python manage.py migrate
```

## Manajemen Konten

### Menambah Berita

1. Login ke admin di `/kelola/login`.
2. Buka `/kelola/berita`.
3. Klik "Tambah Berita Baru".
4. Isi formulir dan klik "Publikasikan".

### Menambah Agenda

1. Login ke admin.
2. Buka `/kelola/agenda`.
3. Klik "Tambah Agenda Baru".
4. Isi formulir dan klik "Tambah Agenda".

### Meninjau Pesan Masuk

1. Login ke admin.
2. Buka `/kelola/pesan`.
3. Lihat daftar pesan.
4. Klik "Tandai Dibaca" pada pesan yang telah ditinjau.

## Troubleshooting Umum

| Masalah | Penyebab | Solusi |
|---------|----------|--------|
| Backend tidak bisa start | `DJANGO_SECRET_KEY` tidak diatur | Set di `.env` |
| Frontend tidak bisa ambil data | API URL salah | Periksa `.env.local` |
| Gambar tidak muncul | `MEDIA_URL` atau `PUBLIC_BASE_URL` salah | Periksa konfigurasi media |
| Database connection error | Kredensial database salah | Periksa `SUPABASE_DB_*` |
| Admin tidak bisa login | User tidak memiliki `is_staff` | Set `is_staff=True` di Django admin |

## Kontak Darurat

| Peran | Kontak |
|-------|--------|
| Pengembang Utama | [Diisi oleh tim] |
| Administrator Server | [Diisi oleh tim] |
| Pengurus Masjid | [Diisi oleh tim] |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0