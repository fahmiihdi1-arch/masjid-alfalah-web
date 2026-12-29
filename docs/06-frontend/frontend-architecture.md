# Frontend Architecture — Arsitektur Frontend

## Ringkasan

Frontend Website Profil Masjid Al-Falah Baluwarti dibangun menggunakan **Next.js 16.5.1** dengan **React 19.3.1**. Menggunakan App Router untuk routing, dengan pemisahan antara halaman publik dan halaman admin.

## Struktur Direktori Frontend

```
frontend/
├── app/                          # Next.js App Router
│   ├── layout.js                 # Root layout (Header, Footer, Widget WhatsApp)
│   ├── page.js                   # Halaman beranda
│   ├── globals.css               # CSS global
│   ├── profil/
│   │   └── page.js               # Halaman profil masjid
│   ├── berita/
│   │   ├── page.js               # Daftar berita
│   │   └── [slug]/
│   │       └── page.js           # Detail berita
│   ├── agenda/
│   │   └── page.js               # Daftar agenda
│   ├── layanan/
│   │   └── page.js               # Program & layanan
│   ├── kontak/
│   │   └── page.js               # Formulir kontak
│   └── kelola/                   # Route admin dashboard
│       ├── page.js               # Dashboard admin
│       ├── login/
│       │   └── page.js           # Login admin
│       ├── berita/
│       │   └── page.js           # Kelola berita (CRUD)
│       ├── agenda/
│       │   └── page.js           # Kelola agenda (CRUD)
│       └── pesan/
│           └── page.js           # Kelola pesan masuk
├── components/                   # Komponen React
│   ├── Header.jsx                # Header navigasi
│   ├── Footer.jsx                # Footer website
│   ├── Providers.jsx             # Provider (MotionConfig, SmoothScroll)
│   ├── SplitHeading.jsx          # Heading dengan animasi GSAP
│   ├── HeroVantaSlide.jsx        # Hero slideshow dengan Vanta.js
│   ├── BeritaCard.jsx            # Kartu berita
│   ├── AgendaCard.jsx            # Kartu agenda
│   ├── AnimatedCard.jsx          # Kartu dengan animasi motion
│   ├── LottieFiturPelan.jsx      # Animasi Lottie fitur
│   ├── BarisJadwalKhgt.jsx       # Baris jadwal shalat & KHGT
│   ├── TombolWhatsAppMasjid.jsx  # Tombol WhatsApp
│   ├── WidgetWhatsAppMengambang.jsx # Widget WhatsApp mengambang
│   ├── PanelIbadahMuhammadiyah.jsx # Panel jadwal shalat & ChatHPT
│   └── SmoothScroll.jsx          # Smooth scroll dengan Lenis
├── lib/                          # Library utilitas
│   ├── api.js                    # Fungsi ambilApi() untuk data fetching
│   ├── auth.js                   # Manajemen token JWT
│   └── media.js                  # Fungsi urlGambar() untuk URL gambar
├── public/                       # Aset statis
│   └── images/                   # Gambar (logo, foto1, foto2, foto3)
├── next.config.mjs               # Konfigurasi Next.js
├── package.json                  # Dependensi Node.js
└── .env.local                    # Variabel environment lokal
```

## Arsitektur Komponen

```
RootLayout (app/layout.js)
├── Providers (components/Providers.jsx)
│   ├── MotionConfig (motion/react)
│   └── SmoothScroll (components/SmoothScroll.jsx)
│       ├── Header (components/Header.jsx)
│       ├── main (halaman konten)
│       ├── Footer (components/Footer.jsx)
│       └── WidgetWhatsAppMengambang (components/WidgetWhatsAppMengambang.jsx)
```

## State Management

Frontend tidak menggunakan state management library eksternal (seperti Redux, Zustand, atau Context API untuk state global). State dikelola secara lokal menggunakan:

- **React `useState`:** Untuk state komponen (form, status, data yang diambil).
- **React `useEffect`:** Untuk side effects (data fetching saat mount).
- **React `useCallback` dan `useMemo`:** Untuk optimasi render (dalam halaman kelola berita dan agenda).
- **`sessionStorage`:** Untuk menyimpan token JWT (auth state global sederhana).

## Data Fetching Strategy

Frontend menggunakan fungsi `ambilApi()` dari `frontend/lib/api.js` yang merupakan wrapper di atas native `fetch()`.

### Karakteristik Data Fetching:

1. **Server Components (async):** Halaman publik (`page.js`) menggunakan `async/await` untuk mengambil data saat render server-side.
2. **Client Components (`"use client"`):** Halaman admin dan beberapa komponen menggunakan `useEffect` untuk data fetching client-side.
3. **Revalidasi:** Parameter `revalidate` digunakan untuk mengontrol cache Next.js (misal `revalidate: 60` untuk cache 60 detik, `revalidate: 0` untuk non-cache).
4. **Error Handling:** Semua pemanggilan API dibungkus dalam `try/catch` dengan penanganan error yang diam-diam (untuk halaman publik) atau menampilkan notifikasi (untuk halaman admin).

### Contoh Data Fetching (Server Component):

```javascript
// app/profil/page.js
export default async function ProfilPage() {
  let profil = null;
  try {
    profil = await ambilApi("profil/", { revalidate: 300 });
  } catch {}
  // ...
}
```

### Contoh Data Fetching (Client Component):

```javascript
// app/kelola/berita/page.js
const muatBerita = useCallback(async () => {
  const token = ambilAccessToken();
  const data = await ambilApi("kelola/berita/", { revalidate: 0, token });
  setDaftar(Array.isArray(data) ? data : data?.results || []);
}, [router]);
```

## Routing

Menggunakan **Next.js App Router** dengan struktur berbasis file.

### Route Publik

| Path | File | Deskripsi |
|------|------|-----------|
| `/` | `app/page.js` | Beranda |
| `/profil` | `app/profil/page.js` | Profil masjid |
| `/berita` | `app/berita/page.js` | Daftar berita |
| `/berita/[slug]` | `app/berita/[slug]/page.js` | Detail berita |
| `/agenda` | `app/agenda/page.js` | Agenda kegiatan |
| `/layanan` | `app/layanan/page.js` | Program & layanan |
| `/kontak` | `app/kontak/page.js` | Formulir kontak |

### Route Admin (`/kelola/*`)

| Path | File | Deskripsi |
|------|------|-----------|
| `/kelola/` | `app/kelola/page.js` | Dashboard admin |
| `/kelola/login` | `app/kelola/login/page.js` | Login admin |
| `/kelola/berita` | `app/kelola/berita/page.js` | Kelola berita |
| `/kelola/agenda` | `app/kelola/agenda/page.js` | Kelola agenda |
| `/kelola/pesan` | `app/kelola/pesan/page.js` | Kelola pesan masuk |

## UI Design System

### Warna (dari `frontend/app/globals.css`)

| Variabel | Nilai | Penggunaan |
|----------|-------|------------|
| `--hijau` | `#0f5132` | Warna utama (tombol, aksen) |
| `--hijau-tua` | `#0a3622` | Warna gelap (header, judul) |
| `--emas` | `#c9a227` | Warna aksen emas |
| `--krem` | `#f8f5ee` | Background halaman |
| `--teks` | `#1f2937` | Warna teks utama |
| `--abu` | `#6b7280` | Warna teks sekunder |
| `--garis` | `#e5e7eb` | Warna garis pemisah |
| `--putih` | `#ffffff` | Warna putih |

### Komponen UI Umum

| Komponen | File | Deskripsi |
|----------|------|-----------|
| Tombol | CSS `.tombol` | Tombol utama dengan warna hijau |
| Kartu | CSS `.kartu` | Kartu dengan shadow dan border |
| Heading Animasi | `SplitHeading.jsx` | Heading dengan efek split kata GSAP |
| Kartu Animasi | `AnimatedCard.jsx` | Kartu dengan animasi masuk (motion) |
| Formulir | CSS `.formulir` | Kontainer form dengan padding dan border |
| Notifikasi | CSS `.pemberitahuan` | Pesan sukses/galat |

### Animasi

| Library | Penggunaan |
|---------|------------|
| GSAP | Split heading animasi, scroll trigger |
| Lenis | Smooth scroll |
| Motion (Framer Motion) | Kartu animasi masuk dan hover |
| Lottie | Animasi fitur (JSON-based) |
| Vanta.js | Efek latar 3D di hero section |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0