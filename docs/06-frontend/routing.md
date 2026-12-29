# Routing — Navigasi dan Routing

## Sistem Routing

Website menggunakan **Next.js App Router** dengan routing berbasis file sistem. Setiap file `page.js` di dalam folder `app/` mewakili satu route.

## Daftar Route

### Route Publik

| Route | File | Metode Render | Deskripsi |
|-------|------|---------------|-----------|
| `/` | `app/page.js` | Server Component (async) | Halaman beranda dengan hero, statistik, fitur, berita, agenda |
| `/profil` | `app/profil/page.js` | Server Component (async) | Halaman profil masjid (sejarah, visi, misi, pengurus) |
| `/berita` | `app/berita/page.js` | Server Component (async) | Daftar berita dengan pencarian dan paginasi |
| `/berita/[slug]` | `app/berita/[slug]/page.js` | Server Component (async) | Detail berita dengan generateMetadata |
| `/agenda` | `app/agenda/page.js` | Server Component (async) | Daftar agenda kegiatan |
| `/layanan` | `app/layanan/page.js` | Server Component (async) | Program & layanan masjid |
| `/kontak` | `app/kontak/page.js` | Client Component (`"use client"`) | Formulir kontak |

### Route Admin

| Route | File | Metode Render | Deskripsi |
|-------|------|---------------|-----------|
| `/kelola/` | `app/kelola/page.js` | Client Component | Dashboard admin (memerlukan login) |
| `/kelola/login` | `app/kelola/login/page.js` | Client Component | Halaman login admin |
| `/kelola/berita` | `app/kelola/berita/page.js` | Client Component | CRUD berita |
| `/kelola/agenda` | `app/kelola/agenda/page.js` | Client Component | CRUD agenda |
| `/kelola/pesan` | `app/kelola/pesan/page.js` | Client Component | Daftar pesan masuk |

## Navigasi Antara Route

Navigasi dilakukan menggunakan komponen `Link` dari `next/link`:

```jsx
import Link from "next/link";

// Navigasi ke halaman lain
<Link href="/berita">Lihat Semua Berita</Link>

// Navigasi ke detail berita (dinamis)
<Link href={`/berita/${berita.slug}`}>{berita.judul}</Link>
```

## Header Navigasi

Komponen `Header.jsx` menyediakan navigasi utama dengan item berikut:

| Item | Path | Label |
|------|------|-------|
| Beranda | `/` | Beranda |
| Profil | `/profil` | Profil |
| Program | `/layanan` | Program |
| Berita | `/berita` | Berita |
| Agenda | `/agenda` | Agenda |
| Kontak | `/kontak` | Kontak |

Header juga menyediakan tombol menu untuk layar seluler dan tautan logo yang mengarahkan ke beranda.

## Route Group Admin

Route admin terletak di `/kelola/*` dan dilindungi oleh pemeriksaan token JWT di sisi klien:

1. `DashboardKelolaPage` memeriksa keberadaan token saat mount.
2. Jika tidak ada token, user diarahkan ke `/kelola/login`.
3. Jika token kadaluarsa (401), token dihapus dan user diarahkan ke login.

## Dynamic Route: Detail Berita

Route `/berita/[slug]` menggunakan parameter dinamis `slug`:

- File: `app/berita/[slug]/page.js`
- Fungsi `generateMetadata()` untuk menghasilkan metadata halaman berdasarkan judul berita.
- Jika berita tidak ditemukan (404), fungsi `notFound()` dari `next/navigation` dipanggil.

## Redirect dan Refresh

- `router.push()` untuk navigasi secara terprogram (misal setelah login berhasil).
- `router.replace()` untuk mengganti route saat ini (misal redirect ke login jika tidak ada token).
- `router.refresh()` untuk memuat ulang data halaman (misal setelah login).

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0