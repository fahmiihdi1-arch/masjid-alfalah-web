# Layout and Grid — Sistem Layout dan Grid

Dokumen ini mendefinisikan sistem layout, grid, dan whitespace untuk Website Profil Masjid Al-Falah Baluwarti. Layout harus bersih, terstruktur, dan memberikan ruang yang cukup untuk konten.

## 1. Layout Utama

### Halaman Publik

```
┌─────────────────────────────────────────────────────────────┐
│                    Header (sticky)                          │
├──────────┬──────────────────────────────────────────────────┤
│          │                                                  │
│  (kosong │      Konten Utama (max-width: 1120px)           │
│   atau   │                                                  │
│  sidebar │      [Hero] [Statistik] [Berita] [Agenda]       │
│  minimal │                                                  │
│          │                                                  │
├──────────┴──────────────────────────────────────────────────┤
│                    Footer                                   │
└─────────────────────────────────────────────────────────────┘
```

### Halaman Admin Dashboard

```
┌─────────────────────────────────────────────────────────────┐
│                    Header (sticky)                          │
├──────────┬──────────────────────────────────────────────────┤
│ Sidebar  │                                                  │
│ Vertikal │      Dashboard Content                          │
│          │      [Stat Cards] [Charts] [Tables]             │
│          │                                                  │
└──────────┴──────────────────────────────────────────────────┘
```

## 2. Container dan Max Width

| Komponen | Max Width | Padding Horizontal | Keterangan |
|----------|-----------|-------------------|------------|
| Container utama | 1120px | 1rem (mobile), 1.5rem (desktop) | Konten halaman publik |
| Container admin | 100% (lebih lebar) | 1.5rem | Dashboard admin menggunakan lebih banyak ruang |
| Card dalam grid | 100% | 0 | Card mengisi kolom grid sepenuhnya |
| Form | 620px | 1rem | Formulir kontak dan login |

## 3. Grid System

Grid menggunakan pendekatan CSS Grid atau Flexbox dengan responsivitas:

| Kolom | Mobile | Tablet | Desktop | Keterangan |
|-------|--------|--------|---------|------------|
| Statistik | 1 kolom | 2 kolom | 4 kolom | Card statistik pada beranda |
| Berita | 1 kolom | 2 kolom | 3 kolom | Card berita pada halaman berita |
| Agenda | 1 kolom | 2 kolom | 3 kolom | Card agenda pada halaman agenda |
| Layanan | 1 kolom | 2 kolom | 3 kolom | Card layanan pada halaman layanan |
| Dashboard admin | 1 kolom | 2 kolom | 3-4 kolom | Statistik dan widget admin |

```css
/* Contoh grid responsif */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
```

## 4. Whitespace dan Spacing

| Token | Nilai | Penggunaan |
|-------|-------|------------|
| `--space-1` | 0.25rem (4px) | Spasi elemen kecil dalam komponen |
| `--space-2` | 0.5rem (8px) | Spasi antar elemen terkait |
| `--space-3` | 0.75rem (12px) | Spasi antar field form |
| `--space-4` | 1rem (16px) | Padding card, margin section |
| `--space-5` | 1.25rem (20px) | Margin antar komponen besar |
| `--space-6` | 1.5rem (24px) | Padding section besar |
| `--space-8` | 2rem (32px) | Margin antar halaman utama |
| `--space-12` | 3rem (48px) | Padding hero section |

### Padding Section

| Tipe | Padding Vertikal | Keterangan |
|------|-----------------|------------|
| Section kecil | 2rem (32px) | Section dalam halaman |
| Section besar | 3rem (48px) | Section utama (hero, fitur) |
| Hero | 4rem - 8rem (clamp) | Hero section dengan clamping responsif |

## 5. Border Radius

| Token | Nilai | Penggunaan |
|-------|-------|------------|
| `--radius-sm` | 6px | Tombol kecil, badge, input |
| `--radius-md` | 10px | Card, form, dialog |
| `--radius-lg` | 14px | Card utama, hero section |
| `--radius-full` | 9999px | Tombol pilbulat, avatar bulat |

## 6. Shadow System

| Token | Nilai | Penggunaan |
|-------|-------|------------|
| `--shadow-sm` | 0 2px 4px rgba(22, 132, 91, 0.06) | Elemen kecil, input focus |
| `--shadow-md` | 0 4px 12px rgba(22, 132, 91, 0.08) | Card standar, dropdown |
| `--shadow-lg` | 0 8px 24px rgba(22, 132, 91, 0.12) | Card hover, modal, drawer |
| `--shadow-none` | none | Elemen flat |

## 7. Halaman Publik — Detail Layout

### Beranda

```
┌─────────────────────────────────────────────────────────────┐
│ Hero Section (full width, background hijau)                │
│  [Logo] [Menu]                                             │
│  [Judul Hero] [Tagline] [Tombol CTA]                       │
├─────────────────────────────────────────────────────────────┤
│ Jadwal Salat & KHGT (strips, background putih)             │
├─────────────────────────────────────────────────────────────┤
│ Statistik (grid card)                                      │
├─────────────────────────────────────────────────────────────┤
│ Fitur & Program (grid card 3 kolom)                        │
├─────────────────────────────────────────────────────────────┤
│ Berita Terbaru (grid card 3 kolom)                         │
├─────────────────────────────────────────────────────────────┤
│ Agenda Terdekat (grid card 3 kolom)                        │
└─────────────────────────────────────────────────────────────┘
```

### Profil, Berita, Agenda, Layanan, Kontak

Semua halaman publik menggunakan container max-width 1120px dengan padding 3rem 0.

## 8. Admin Dashboard — Detail Layout

### Sidebar

| Properti | Nilai |
|----------|-------|
| Lebar expanded | 256px |
| Lebar collapsed | 80px |
| Tinggi | Full height (fixed) |
| Posisi | Kiri, sticky |
| Background | Putih (`--color-white`) |
| Border kanan | 1px `--color-border` |

### Konten Admin

```
┌─────────────────────────────────────────────────────────────┐
│ Header Admin (sticky, 64px)                                 │
│ [Logo] [Search] [User Profile]                              │
├──────────┬──────────────────────────────────────────────────┤
│ Sidebar  │ Page Title                                       │
│ Vertikal │ [Breadcrumb]                                     │
│          │                                                  │
│          │ [Stat Cards Grid]                                │
│          │ [Main Content: Tabel / Form]                     │
│          │                                                  │
└──────────┴──────────────────────────────────────────────────┘
```

## 9. Breakpoint Responsif

| Nama | Nilai | Keterangan |
|------|-------|------------|
| `--bp-sm` | 640px | Smartphone lebar |
| `--bp-md` | 768px | Tablet portrait |
| `--bp-lg` | 1024px | Tablet landscape / Laptop kecil |
| `--bp-xl` | 1280px | Desktop |
| `--bp-2xl` | 1536px | Desktop lebar |

## 10. Implementasi CSS Variables

```css
:root {
  /* Container */
  --container-max-width: 1120px;
  --container-max-width-admin: 1400px;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;

  /* Border Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-full: 9999px;

  /* Breakpoints */
  --bp-sm: 640px;
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1280px;
  --bp-2xl: 1536px;
}
```

## 11. Catatan Implementasi

- Layout publik tidak menggunakan sidebar (kecuali navigasi mobile drawer).
- Layout admin menggunakan sidebar vertikal tetap.
- Semua container harus memiliki padding horizontal yang cukup untuk mencegah konten menempel di tepi layar.
- Grid menggunakan `auto-fit` dengan `minmax` untuk responsivitas otomatis tanpa media query berlebihan.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0