# Business Logic — Logika Bisnis Backend

Dokumen ini mendeskripsikan logika bisnis yang diimplementasikan dalam backend Django, berdasarkan audit source code.

## 1. Manajemen Profil Organisasi

### Satu Profil Hanya

Model `Profil` memiliki validasi di method `clean()` dan `save()`:

```python
def clean(self):
    if not self.pk and Profil.objects.exists():
        raise ValidationError("Profil hanya boleh satu baris. Ubah data yang sudah ada.")
```

**Logika:** Tabel profil hanya boleh menyimpan satu baris data. Jika mencoba membuat profil baru ketika sudah ada, sistem akan menolak.

## 2. Manajemen Berita

### Filter Publikasi

QuerySet custom `BeritaQuerySet.terbit()`:

```python
def terbit(self):
    return self.filter(status=Berita.Status.TERBIT, tanggal_terbit__lte=timezone.now())
```

**Logika:** Hanya berita dengan status `"terbit"` dan `tanggal_terbit` yang sudah lewat (belum atau sama dengan waktu sekarang) yang ditampilkan di endpoint publik. Berita draf dan berita dengan tanggal di masa depan disembunyikan.

### Generate Slug

```python
def save(self, *args, **kwargs):
    if not self.slug:
        self.slug = buat_slug_unik(Berita, self.judul, self)
    super().save(*args, **kwargs)
```

**Logika:** Slug dihasilkan otomatis dari judul jika kosong. Jika slug sudah ada, akan ditambahkan suffix -2, -3, dst.

## 3. Manajemen Pesan Kontak

### Validasi Minimal Karakter

```python
def validate_pesan(self, nilai):
    nilai = nilai.strip()
    if len(nilai) < 20:
        raise serializers.ValidationError("Pesan minimal 20 karakter.")
    return nilai
```

**Logika:** Isi pesan minimal 20 karakter untuk mencegah pesan terlalu pendek atau spam ringan.

### Throttling

Endpoint `POST /api/pesan/` menggunakan `PesanThrottle` dengan scope `"pesan"` (100 request per jam).

## 4. Autentikasi dan Otorisasi Admin

### IsStaffUser Permission

```python
class IsStaffUser(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.is_staff
        )
```

**Logika:** Hanya user yang terautentikasi dan memiliki `is_staff = True` yang dapat mengakses endpoint admin (`/api/kelola/*`).

## 5. Jadwal Shalat (Integrasi API Eksternal + Fallback Lokal)

### Alur Logika

1. Coba ambil data dari API eksternal (KHGT atau Jadwal Shalat API).
2. Jika API eksternal berhasil dan mengembalikan data yang valid (subuh dan maghrik tidak kosong), gunakan data tersebut.
3. Jika API eksternal gagal atau tidak dikonfigurasi, gunakan perhitungan lokal.

### Perhitungan Lokal (`_hitung_jadwal_shalat`)

Menggunakan rumus astronomi dengan parameter:
- `lintang` (latitude)
- `bujur` (longitude)
- `zona_jam` (zona waktu UTC+)

Waktu yang dihitung:
- Imsak: Subuh - 10 menit
- Subuh: Sudut zenith 90° + 20°
- Terbit: Sudut zenith 90° + 0.833°
- Dhuha: Terbit + 25 menit
- Dzuhur: Transit + 2 menit
- Ashar: Transit + hour angle (menurun 1 shadows)
- Maghrib: Sudut zenith 90° + 0.833°
- Isya: Sudut zenith 90° + 18°

### Cache

Data jadwal shalat dan KHGT di-cache selama 1 jam (3600 detik) menggunakan Django cache framework.

## 6. Kalender KHGT (Hijriyah)

### Integrasi API KHGT

1. Coba ambil data dari `KHGT_API_URL` (`/calendar/today`).
2. Jika berhasil, ekstrak `tanggal_hijriyah` dari respons.
3. Jika gagal, gunakan perhitungan lokal.

### Perhitungan Lokal Hijriyah

Menggunakan algoritma konversi tanggal Masehi ke Hijriyah (berdasarkan rumus yang mengacu pada siklus 30 tahun Hijriyah).

## 7. WhatsApp Integration

Endpoint `GET /api/whatsapp/` mengembalikan:
- Nomor WhatsApp (diformat dari `WHATSAPP_NOMOR` setting).
- Label kontak.
- Pesan awal.
- URL `wa.me` untuk membuka chat WhatsApp.

Nomor diformat: hapus karakter non-digit, jika dimulai dengan "0" ganti dengan "62".

## 8. Serialisasi Gambar Absolut

`GambarAbsolutField` di serializer:

```python
def to_representation(self, value):
    if not value:
        return None
    url = value.url
    if url.startswith("http"):
        return url
    if settings.PUBLIC_BASE_URL:
        return f"{settings.PUBLIC_BASE_URL}{url}"
    request = self.context.get("request")
    return request.build_absolute_uri(url) if request else url
```

**Logika:** Mengembalikan URL gambar secara absolut agar dapat diakses langsung oleh frontend. Jika `PUBLIC_BASE_URL` diatur, gunakan itu; jika tidak, gunakan request build_absolute_uri.

## 9. Manajemen Agenda

### Filter Waktu

ViewSet `AgendaViewSet.get_queryset()` mendukung filter query parameter `waktu`:
- `akan-datang`: Hanya agenda dengan `waktu_mulai >= sekarang`.
- `selesai`: Hanya agenda dengan `waktu_mulai < sekarang`.
- Tanpa parameter: Semua agenda.

## 10. Manajemen Pesan Masuk (Admin)

### Tandai Sudah Dibaca

Endpoint `POST /api/kelola/pesan/{id}/tandai-dibaca/`:

```python
@action(detail=True, methods=["post"], url_path="tandai-dibaca")
def tandai_dibaca(self, request, pk=None):
    pesan = self.get_object()
    pesan.sudah_dibaca = True
    pesan.save(update_fields=["sudah_dibaca"])
    return Response(self.get_serializer(pesan).data)
```

**Logika:** Hanya mengubah field `sudah_dibaca` menjadi `True`, tidak mengubah field lain.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0