# Business Rules — Aturan Bisnis

Dokumen ini mencantumkan aturan bisnis yang berlaku dalam Website Profil Masjid Al-Falah Baluwarti berdasarkan implementasi aktual di repository.

## Daftar Aturan Bisnis

| ID | Kategori | Aturan | Implementasi | Status |
|----|----------|--------|--------------|--------|
| BR-01 | Data Master | Tabel `Profil` hanya boleh menyimpan satu baris data. Sistem menolak pembuatan profil baru jika sudah ada data yang esistng. | `backend/portal/models.py` — `Profil.clean()` dan `Profil.save()` | IMPLEMENTED |
| BR-02 | Publikasi Berita | Hanya berita dengan status `"terbit"` dan `tanggal_terbit <= waktu sekarang` yang ditampilkan dalam endpoint publik. Berita draf dan berita masa depan disembunyikan. | `backend/portal/models.py` — `BeritaQuerySet.terbit()` | IMPLEMENTED |
| BR-03 | Validasi Pesan Kontak | Isi pesan minimal 20 karakter. Validasi dilakukan di serializer sebelum disimpan ke database. | `backend/portal/serializers.py` — `PesanSerializer.validate_pesan()` | IMPLEMENTED |
| BR-04 | Akses Admin | Endpoint `/api/kelola/*` hanya dapat diakses oleh user yang terautentikasi dan memiliki status `is_staff = True`. | `backend/portal/permissions.py` — `IsStaffUser` | IMPLEMENTED |
| BR-05 | Throttling Pesan | Endpoint `POST /api/pesan/` dibatasi maksimal 100 request per jam per user (scope "pesan"). | `backend/portal/throttles.py` — `PesanThrottle` | IMPLEMENTED |
| BR-06 | Slug Otomatis | Field `slug` pada model `Berita` dan `Layanan` dihasilkan otomatis dari judul/nama jika kosong, dengan penanganan duplikasi (tambahkan -2, -3, dst). | `backend/portal/models.py` — `buat_slug_unik()` | IMPLEMENTED |
| BR-07 | Lokasi Default Jadwal Salat | Jika parameter lokasi (kota, lintang, bujur, zona) tidak disediakan, sistem menggunakan default dari environment variables: Surakarta, -7.5755, 110.8243, zona 7 (WIB). | `backend/config/settings.py`, `backend/portal/api_ibadah.py` | IMPLEMENTED |
| BR-08 | Fallback Jadwal Salat | Jika API eksternal (KHGT / jadwal shalat) gagal atau tidak tersedia, sistem menggunakan perhitungan lokal berdasarkan rumus astronomi (lintang, bujur, zona waktu, tanggal). | `backend/portal/api_ibadah.py` — `_hitung_jadwal_shalat()` | IMPLEMENTED |
| BR-09 | Cache API Eksternal | Data jadwal salat dan kalender KHGT di-cache selama 1 jam (3600 detik) untuk mengurangi panggilan ke API eksternal. | `backend/portal/api_ibadah.py` — `cache.get()` / `cache.set()` | IMPLEMENTED |
| BR-10 | URL Gambar Absolut | Serializer mengembalikan URL gambar secara absolut (termasuk `PUBLIC_BASE_URL` jika tersedia) agar dapat diakses langsung oleh frontend. | `backend/portal/serializers.py` — `GambarAbsolutField` | IMPLEMENTED |
| BR-11 | Token Sesisi Admin | Token JWT disimpan di `sessionStorage` browser (hapus saat tab ditutup), bukan `localStorage`. | `frontend/lib/auth.js` | IMPLEMENTED |
| BR-12 | Formulir Kontak Required | Field `nama`, `subjek`, dan `pesan` wajib diisi. Field `email` opsional. Validasi dilakukan di sisi frontend (`required` attribute) dan backend (serializer). | `frontend/app/kontak/page.js`, `backend/portal/serializers.py` | IMPLEMENTED |

## Contoh Alur Penegakan Aturan Bisnis

### Contoh BR-01: Satu Profil Organisasi

```mermaid
flowchart TD
    A[Admin mencoba buat Profil baru] --> B{Sudah ada data Profil?}
    B -- Ya --> C[Sistem menolak: "Profil hanya boleh satu baris"]
    B -- Tidak --> D[Sistem menyimpan data Profil baru]
```

### Contoh BR-02: Berita Draf Tidak Tampil Publik

```mermaid
flowchart TD
    A[Request GET /api/berita/] --> B[QuerySet.filter status=terbit]
    B --> C{tanggal_terbit <= now?}
    C -- Ya --> D[Sertakan dalam respons]
    C -- Tidak --> E[Sembunyikan dari respons publik]
```

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0