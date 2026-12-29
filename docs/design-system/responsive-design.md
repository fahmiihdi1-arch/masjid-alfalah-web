# Responsive Design — Desain Responsif

Dokumen ini mendefinisikan aturan responsivitas untuk Website Profil Masjid Al-Falah Baluwarti pada berbagai ukuran perangkat.

## 1. Breakpoint Standar

| Nama | Nilai | Perangkat | Keterangan |
|------|-------|-----------|------------|
| `--bp-sm` | 640px | Smartphone lebar | Titik pemutusan tata letak mobile |
| `--bp-md` | 768px | Tablet portrait | Tablet kecil |
| `--bp-lg` | 1024px | Tablet landscape / Laptop kecil | Titik pemutusan tata letak desktop |
| `--bp-xl` | 1280px | Desktop | Layar lebar standar |
| `--bp-2xl` | 1536px | Desktop lebar | Layar sangat lebar |

## 2. Halaman Publik — Responsivitas

### Beranda

| Elemen | Mobile (< 640px) | Tablet (640px - 1024px) | Desktop (> 1024px) |
|--------|------------------|-------------------------|---------------------|
| Hero | Stack vertikal, teks rata kiri | 2 kolom (teks kiri, gambar kanan) | 2 kolom, teks kiri, gambar kanan |
| Statistik | 1 kolom | 2 kolom | 4 kolom |
| Fitur & Program | 1 kolom | 2 kolom | 3 kolom |
| Berita Terbaru | 1 kolom | 2 kolom | 3 kolom |
| Agenda Terdekat | 1 kolom | 2 kolom | 3 kolom |
| Jadwal Salat | Stack vertikal, teks kecil | Horizontal scroll atau wrap | Horizontal penuh |

### Navigasi Header

| Elemen | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| Menu | Drawer / Overlay dari kiri | Dropdown atau horizontal | Horizontal penuh |
| Tombol Menu | Muncul (hamburger) | Sembunyi (jika ruang cukup) | Sembunyi |
| Logo + Nama | Stack vertikal atau horizontal singkat | Horizontal | Horizontal |

### Halaman Detail (Berita, Agenda, Profil)

| Elemen | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| Container | Penuh layar, padding 1rem | Max-width 768px, padding 1.5rem | Max-width 1120px, padding 2rem |
| Gambar artikel | Lebah penuh, aspect-ratio 16:9 | Lebah penuh atau setengah lebar | Setengah lebar (kiri atau kanan) |
| Teks artikel | Penuh lebar | 70% lebar | 60% lebar |

### Halaman Kontak

| Elemen | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| Form + Info | Bertumpuk vertikal | Side-by-side | Side-by-side |
| Formulir | Lebah penuh | 50% lebar | 50% lebar |
| Info Sekretariat | Lebah penuh | 50% lebar | 50% lebar |

## 3. Admin Dashboard — Responsivitas

### Sidebar

| Ukuran | Perilaku |
|--------|----------|
| Mobile (< 640px) | Sidebar tersembunyi, muncul sebagai drawer overlay saat tombol menu diklik |
| Tablet (640px - 1024px) | Sidebar expanded tetap, atau collapsed jika ruang terbatas |
| Desktop (> 1024px) | Sidebar expanded selalu terlihat |

### Konten Admin

| Elemen | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| Statistik | 1 kolom | 2 kolom | 4 kolom |
| Form Berita/Agenda | Penuh lebar, bertumpuk | 60% lebar form, 40% daftar | 40% form, 60% daftar |
| Tabel Data | Scroll horizontal | Penuh lebar | Penuh lebar |

## 4. Komponen Responsif

### Grid Card

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
```

- `auto-fit` memastikan jumlah kolom menyesuaikan otomatis dengan lebar layar.
- `minmax(280px, 1fr)` memastikan setiap kolom minimal 280px.

### Typography Responsif

| Elemen | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| Judul Hero (`--text-3xl`) | `--text-2xl` | `--text-2xl` | `--text-3xl` |
| Judul Section (`--text-2xl`) | `--text-xl` | `--text-xl` | `--text-2xl` |
| Teks Tubuh (`--text-base`) | Default | Default | Default |

### Tombol

| Ukuran | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| Primary | Lebah penuh (jika dalam form mobile) | Standar | Standar |
| Secondary | Standar | Standar | Standar |

## 5. Area Interaksi (Touch Target)

| Elemen | Ukuran Minimum Mobile | Keterangan |
|--------|----------------------|------------|
| Tombol | 44px × 44px | Mudah dicopot dengan jari |
| Tautan navigasi | 44px × 44px | Mudah dicopot dengan jari |
| Input form | 44px tinggi | Mudah diisi pada layar sentuh |
| Item menu sidebar | 48px tinggi | Mudah dicopot |

## 6. Gambar dan Media

| Aspek | Pedoman |
|-------|---------|
| Gambar responsif | `max-width: 100%; height: auto;` |
| Aspect ratio | Gunakan `aspect-ratio` untuk card gambar (16:9) |
| Lazy loading | Gunakan `loading="lazy"` untuk gambar di bawah layar pertama |
| Format | WebP disarankan, fallback JPEG/PNG |

## 7. Implementasi CSS Variables

```css
:root {
  /* Breakpoints */
  --bp-sm: 640px;
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1280px;
  --bp-2xl: 1536px;
}

/* Contoh media query */
@media (max-width: 639px) {
  .grid-statistik {
    grid-template-columns: 1fr;
  }
  
  .sidebar-admin {
    position: fixed;
    left: -256px;
    transition: left 250ms ease-in-out;
  }
  
  .sidebar-admin.open {
    left: 0;
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .grid-statistik {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid-statistik {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## 8. Checklist Responsivitas

| Aspek | Mobile | Tablet | Desktop |
|-------|--------|--------|---------|
| Sidebar admin dapat dibuka/ditutup | ✅ | ✅ | ✅ |
| Navigasi header mudah dicopot | ✅ | ✅ | ✅ |
| Tabel dapat di-scroll horizontal | ✅ | ✅ | ❌ (tidak diperlukan) |
| Gambar tidak overflow | ✅ | ✅ | ✅ |
| Teks tetap dapat dibaca | ✅ | ✅ | ✅ |
| Form dapat diisi dengan jari | ✅ | ✅ | ❌ (mouse) |
| Grid tidak menempil | ✅ | ✅ | ✅ |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0