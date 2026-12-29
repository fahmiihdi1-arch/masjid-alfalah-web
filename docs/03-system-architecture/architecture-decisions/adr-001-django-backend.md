# ADR-001 — Pemilihan Django sebagai Backend Framework

## Status

Disetujui

## Konteks

Proyek membutuhkan backend API yang dapat menyediakan data untuk frontend Next.js, mengelola autentikasi admin, dan berintegrasi dengan database PostgreSQL (Supabase). Beberapa opertif pertimbangan termasuk Django, Flask, FastAPI, dan Node.js (Express/NestJS).

## Keputusan

Memilih **Django 6.1.4** dengan **Django REST Framework** sebagai backend framework.

## Alasan

1. **Django Admin bawaan:** Menyediakan antarmuka admin yang siap pakai untuk pengelolaan data, sesuai kebutuhan pengurus masjid.
2. **Django REST Framework:** Memudahkan pembuatan REST API dengan ViewSets, Serializers, dan permission class.
3. **SimpleJWT:** Dukungan terintegrasi untuk autentikasi JWT yang digunakan frontend admin.
4. **drf-spectacular:** Dokumentasi API otomatis (OpenAPI/Swagger) tanpa konfigurasi tambahan.
5. **Ekosistem matang:** Banyak paket pendukung (django-cors-headers, whitenoise, dj-database-url, Pillow).
6. **Tim sudah terbiasa:** Bahasa Python adalah pilihan yang sesuai dengan keterampilan tim pengembang.

## Konsekuensi

- Backend berjalan terpisah dari frontend (decoupled architecture).
- Memerlukan server Python (Gunicorn) untuk produksi.
- File media disimpan di filesystem lokal (kecuali dikonfigurasi untuk S3).
- Migration database dikelola oleh Django (`makemigrations`, `migrate`).

## Alternatif yang Dipertimbangkan

| Alternatif | Kelebihan | Kekurangan | Alasan Tidak Dipilih |
|------------|-----------|------------|----------------------|
| Flask | Ringan, fleksibel | Perlu ekstensi banyak untuk API lengkap | Kurang siap pakai untuk admin dan autentikasi |
| FastAPI | Cepat, dokumentasi otomatis | Ekosistem admin lebih terbatas | Kurang cocok untuk kebutuhan admin dashboard |
| Node.js (Express) | Satu bahasa dengan frontend | Perlu konfigurasi lebih banyak untuk ORM dan auth | Tim lebih terbiasa dengan Python/Django |

---

**Tanggal:** 29 Desember 2026  
**Pengambil Keputusan:** Tim Arsitek Proyek