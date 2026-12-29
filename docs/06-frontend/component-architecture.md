# Component Architecture — Arsitektur Komponen

## Ringkasan

Komponen frontend diorganisir dalam satu folder `components/` tanpa sub-folder berdasarkan jenis. Komponen-komponen ini dibangun dengan React dan menggunakan "use client" untuk komponen yang memerlukan interaktivitas.

## Daftar Komponen

| Komponen | File | Tipe | Deskripsi |
|----------|------|------|-----------|
| Header | `Header.jsx` | Client | Navigasi utama dengan logo dan menu |
| Footer | `Footer.jsx` | Server | Footer dengan identitas, tautan, dan akses pengurus |
| Providers | `Providers.jsx` | Client | Wrapper MotionConfig dan SmoothScroll |
| SplitHeading | `SplitHeading.jsx` | Client | Heading dengan animasi split kata GSAP |
| HeroVantaSlide | `HeroVantaSlide.jsx` | Client | Hero slideshow dengan foto dan Vanta.js |
| BeritaCard | `BeritaCard.jsx` | Server/Client | Kartu berita dengan gambar dan tanggal |
| AgendaCard | `AgendaCard.jsx` | Server/Client | Kartu agenda dengan waktu dan tempat |
| AnimatedCard | `AnimatedCard.jsx` | Client | Kartu dengan animasi masuk (motion/react) |
| LottieFiturPelan | `LottieFiturPelan.jsx` | Client | Animasi Lottie fitur masjid |
| BarisJadwalKhgt | `BarisJadwalKhgt.jsx` | Client | Baris jadwal shalat dan kalender KHGT |
| TombolWhatsAppMasjid | `TombolWhatsAppMasjid.jsx` | Client | Tombol tautan WhatsApp |
| WidgetWhatsAppMengambang | `WidgetWhatsAppMengambang.jsx` | Client | Widget WhatsApp mengambang di layar |
| PanelIbadahMuhammadiyah | `PanelIbadahMuhammadiyah.jsx` | Client | Panel jadwal shalat dan ChatHPT |
| SmoothScroll | `SmoothScroll.jsx` | Client | Smooth scroll dengan Lenis |

## Hierarki Komponen (Mermaid)

```mermaid
graph TD
    RootLayout[Root Layout]
    Providers[Providers]
    Header[Header]
    Footer[Footer]
    WidgetWA[Widget WhatsApp Mengambang]
    
    RootLayout --> Providers
    Providers --> Header
    Providers --> Main[Halaman Konten]
    Providers --> Footer
    Providers --> WidgetWA
    
    Header --> Link[Navigasi Link]
    
    Main --> Beranda[Beranda Page]
    Main --> Profil[Profil Page]
    Main --> Berita[Berita Page]
    Main --> DetailBerita[Detail Berita Page]
    Main --> Agenda[Agenda Page]
    Main --> Layanan[Layanan Page]
    Main --> Kontak[Kontak Page]
    Main --> Kelola[Halaman Admin]
    
    Beranda --> HeroVantaSlide[HeroVantaSlide]
    Beranda --> BarisJadwalKhgt[BarisJadwalKhgt]
    Beranda --> BeritaCard[BeritaCard]
    Beranda --> AgendaCard[AgendaCard]
    
    Profil --> AnimatedCard[AnimatedCard]
    Layanan --> AnimatedCard
    
    DetailBerita --> BeritaCard
    
    Kelola --> KelolaBerita[Kelola Berita Page]
    Kelola --> KelolaAgenda[Kelola Agenda Page]
    Kelola --> KelolaPesan[Kelola Pesan Page]
    Kelola --> Login[Login Page]
    
    KelolaBerita --> AnimatedCard
    KelolaAgenda --> AnimatedCard
```

## Detail Komponen Utama

### Header.jsx

- **Tipe:** Client Component (`"use client"`)
- **Props:** `profil` (data profil dari API)
- **Fungsi:** Menampilkan logo, nama masjid, menu navigasi, dan tombol menu mobile.
- **State:** `buka` (status menu mobile), `logoError` (status error gambar logo).

### Footer.jsx

- **Tipe:** Server Component
- **Props:** `profil`, `tautan` (daftar tautan)
- **Fungsi:** Menampilkan identitas masjid, tautan terkait, dan akses pengurus (login dashboard, kirim pesan).

### SplitHeading.jsx

- **Tipe:** Client Component
- **Props:** `text`, `as` (tag HTML), `scrub`, `className`
- **Fungsi:** Menampilkan heading dengan animasi kata yang muncul satu per satu menggunakan GSAP dan ScrollTrigger.
- **Dependensi:** `gsap`, `@gsap/react`

### HeroVantaSlide.jsx

- **Tipe:** Client Component
- **Props:** `fotos` (array URL gambar), `children`
- **Fungsi:** Menampilkan hero section dengan slideshow foto crossfade dan latar Vanta.js.
- **State:** `aktif` (index foto aktif), `gagalFoto` (daftar foto yang gagal dimuat).

### BarisJadwalKhgt.jsx

- **Tipe:** Client Component
- **Props:** `kota` (default: "Surakarta")
- **Fungsi:** Menampilkan jadwal shalat 5 waktu dan kalender Hijriyah/Gregorian.
- **State:** `jadwal`, `khgt`, `pakaiFallback`
- **API:** Memanggil `/api/jadwal-shalat/` dan `/api/khgt/`.

### WidgetWhatsAppMengambang.jsx

- **Tipe:** Client Component
- **Props:** `pesanAwal`
- **Fungsi:** Menampilkan tombol WhatsApp mengambang di sudut kanan bawah layar.
- **API:** Memanggil `/api/whatsapp/`.

### AnimatedCard.jsx

- **Tipe:** Client Component
- **Props:** `children`, `index`, `className`
- **Fungsi:** Wrapper kartu dengan animasi masuk menggunakan `motion/react` (Framer Motion).

## State Management per Komponen

| Komponen | State Lokal | State Global |
|----------|-------------|--------------|
| Header | buka, logoError | — |
| KontakPage | form, statusKirim, sedangKirim | token (sessionStorage) |
| LoginKelolaPage | username, password, galat, memuat | token (sessionStorage) |
| KelolaBeritaPage | daftar, form, editSlug, pesanInfo, memuat, menyimpan | token (sessionStorage) |
| KelolaAgendaPage | daftar, form, editId, pesanInfo, memuat, menyimpan | token (sessionStorage) |
| KelolaPesanPage | daftar, memuat, pesanInfo | token (sessionStorage) |
| DashboardKelolaPage | siap | token (sessionStorage) |
| BarisJadwalKhgt | jadwal, khgt, pakaiFallback | — |
| WidgetWhatsAppMengambang | wa | — |

## Reusable Patterns

1. **AnimatedCard:** Digunakan untuk seluruh kartu konten (profil, layanan, berita, admin) dengan animasi staggered.
2. **BeritaCard / AgendaCard:** Kartu khusus untuk menampilkan data berita dan agenda dengan konsisten.
3. **TombolWhatsAppMasjid / WidgetWhatsAppMengambang:** Dua variasi tombol WhatsApp (inline dan mengambang).
4. **SplitHeading:** Heading dengan animasi GSAP yang digunakan di hampir semua halaman.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0