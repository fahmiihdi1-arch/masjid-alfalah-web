# Error Handling — Penanganan Error API

Dokumen ini mencantumkan pola penanganan error yang digunakan dalam backend Django dan frontend Next.js, beserta daftar status code dan contoh response error.

## Status Code HTTP yang Digunakan

| Status Code | Keterangan | Endpoint yang Digunakan |
|-------------|------------|-------------------------|
| 200 | OK | Semua endpoint GET berhasil |
| 201 | Created | POST berhasil (misal buat pesan, buat berita) |
| 204 | No Content | DELETE berhasil (tidak ada konten respons) |
| 400 | Bad Request | Validasi gagal (misal pesan < 20 karakter, format tanggal salah) |
| 401 | Unauthorized | Token tidak valid atau tidak disertakan (endpoint admin) |
| 403 | Forbidden | User tidak memiliki izin staff (endpoint admin) |
| 404 | Not Found | Data tidak ditemukan (misal berita slug tidak ada) |
| 405 | Method Not Allowed | Method HTTP tidak didukung untuk endpoint |
| 429 | Too Many Requests | Melebihi batas throttling (misal pesan kontak > 100/jam) |
| 500 | Internal Server Error | Kesalahan server internal |

## Format Respons Error

### Dari Backend (Django REST Framework)

**Validasi Gagal (400):**

```json
{
  "pesan": "Pesan minimal 20 karakter."
}
```

**Unauthorized (401):**

```json
{
  "detail": "Invalid token."
}
```

atau

```json
{
  "detail": "Authentication credentials were not provided."
}
```

**Not Found (404):**

```json
{
  "detail": "Not found."
}
```

**Forbidden (403):**

```json
{
  "detail": "Anda tidak memiliki izin untuk mengakses fitur ini."
}
```

**Throttling (429):**

```json
{
  "detail": "Request was throttled."
}
```

### Penanganan Error di Frontend (`frontend/lib/api.js`)

Fungsi `ambilApi()` menangani error dengan cara berikut:

```javascript
if (!res.ok) {
  let detail = `HTTP ${res.status}`;
  try {
    const data = await res.json();
    detail = typeof data === "string" ? data : JSON.stringify(data);
  } catch {}
  const err = new Error(detail);
  err.status = res.status;
  throw err;
}
```

Error yang dilempar memiliki properti:
- `err.message`: Detail error (dari response JSON atau status text)
- `err.status`: Kode status HTTP

## Contoh Penanganan Error di Komponen Frontend

### Halaman Kontak (`frontend/app/kontak/page.js`)

```javascript
try {
  await ambilApi("pesan/", {
    method: "POST",
    revalidate: 0,
    body: JSON.stringify(form),
  });
  setStatusKirim({ tipe: "sukses", teks: "Pesan Anda berhasil dikirim..." });
} catch {
  setStatusKirim({ tipe: "galat", teks: "Pesan gagal dikirim. Silakan periksa isian Anda atau coba beberapa saat lagi." });
}
```

### Halaman Kelola Berita (`frontend/app/kelola/berita/page.js`)

```javascript
try {
  await ambilApi(`kelola/berita/${editSlug}/`, {
    method: "PATCH",
    revalidate: 0,
    token,
    body: payload,
  });
  setPesanInfo({ tipe: "sukses", teks: "Berita berhasil diperbarui." });
} catch {
  setPesanInfo({ tipe: "galat", teks: "Gagal menyimpan berita. Periksa isian formulir." });
}
```

Jika status 401, token dihapus dan user diarahkan ke halaman login:

```javascript
if (err?.status === 401) {
  hapusToken();
  router.replace("/kelola/login");
}
```

### Baris Jadwal Shalat (`frontend/components/BarisJadwalKhgt.jsx`)

Menggunakan `Promise.allSettled` untuk menangani gagal salah satu API:

```javascript
Promise.allSettled([panggilGet(queryJadwal), panggilGet("khgt/")]).then(
  ([rJadwal, rKhgt]) => {
    let adaGagal = false;
    if (rJadwal.status === "fulfilled") {
      setJadwal(rJadwal.value);
    } else {
      adaGagal = true;
    }
    // ...
    setPakaiFallback(adaGagal);
  }
);
```

Jika kedua API gagal, ditampilkan nilai fallback statis (`JADWAL_FALLBACK`).

## Daftar Error yang Diketahui

| ID | Kode | Pesan | Konteks |
|----|------|-------|---------|
| ERR-001 | 400 | Parameter tanggal harus berformat YYYY-MM-DD. | Endpoint jadwal-shalat / khgt |
| ERR-002 | 400 | Pesan minimal 20 karakter. | Endpoint pesan kontak |
| ERR-003 | 400 | Judul minimal 5 karakter. | Endpoint kelola berita |
| ERR-011 | 400 | Parameter lintang/bujur/zona tidak valid. | Endpoint jadwal-shalat |
| ERR-012 | 400 | Refresh token tidak valid atau sudah kedaluwarsa. | Endpoint auth/logout |
| ERR-004 | 401 | Invalid token. | Endpoint admin |
| ERR-005 | 401 | Authentication credentials were not provided. | Endpoint admin tanpa token |
| ERR-006 | 403 | Anda tidak memiliki izin untuk mengakses fitur ini. | Endpoint admin (non-staff) |
| ERR-007 | 404 | Profil belum diisi. | Endpoint profil (belum ada data) |
| ERR-008 | 404 | Not found. | Endpoint detail (berita/agenda tidak ditemukan) |
| ERR-009 | 429 | Request was throttled. | Endpoint pesan kontak (lebih dari 100/jam) |
| ERR-010 | 500 | Internal Server Error | Kesalahan server tidak diketahui |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0