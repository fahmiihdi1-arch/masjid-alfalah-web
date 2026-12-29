# Color System — Sistem Warna

Dokumen ini mendefinisikan sistem warna untuk Website Profil Masjid Al-Falah Baluwarti. Warna utama adalah hijau dan putih, yang mencerminkan identitas organisasi Muhammadiyah dan karakter keagamaan masjid.

## 1. Palet Warna Dasar (Design Tokens)

Semua warna didefinisikan sebagai design tokens agar mudah diterjemahkan menjadi CSS variables atau Tailwind configuration.

### Primary Colors

| Token | Nilai HEX | Deskripsi | Penggunaan |
|-------|-----------|-----------|------------|
| `--color-primary` | `#16845B` | Hijau utama | Tombol utama, tautan navigasi aktif, aksen utama |
| `--color-primary-dark` | `#105B43` | Hijau gelap | Hover state primary, teks pada background hijau |
| `--color-primary-soft` | `#E8F5EE` | Hijau sangat lembut | Background sekunder, badge informasi |
| `--color-primary-light` | `#F2FAF5` | Hijau muda | Background card, area highlight ringan |

### Neutral Colors

| Token | Nilai HEX | Deskripsi | Penggunaan |
|-------|-----------|-----------|------------|
| `--color-white` | `#FFFFFF` | Putih murni | Background halaman, surface card |
| `--color-off-white` | `#F7F9F7` | Putih keabu-abuan | Background area luas, section pembatas |
| `--color-text-primary` | `#1C2922` | Gelap tua (hampir hitam) | Judul, teks tubuh utama |
| `--color-text-secondary` | `#718078` | Abu-abu netral | Label, keterangan, meta data, caption |
| `--color-border` | `#E6ECE8` | Abu-abu kehijauan | Border card, garis pemisah, input border |

### Semantic Colors

| Token | Nilai HEX | Deskripsi | Penggunaan |
|-------|-----------|-----------|------------|
| `--color-success` | `#16845B` | Hijau | Pesan sukses, status aktif, indikator positif |
| `--color-warning` | `#D97706` | Amber | Peringatan, status pending, indikator perhatian |
| `--color-error` | `#B91C1C` | Merah | Pesan error, status gagal, tombol hapus (danger) |
| `--color-info` | `#0F766E` | Teal | Informasi umum, indikator netral |

## 2. State Variations (Hover, Active, Focus, Disabled, Setiap warna harus memiliki variasi state yang konsisten.

### Button Primary

| State | Nilai | Keterangan |
|-------|-------|------------|
| Default | `#16845B` | Warna utama |
| Hover | `#105B43` | Gelap 10% dari default |
| Active | `#0E4E3A` | Gelap 20% dari default |
| Focus | `#16845B` + ring `#3CB893` | Ring fokus untuk accesibilitas |
| Disabled | `#9CC3B1` | Abu-abu kehijauan, opacity 50% |

### Button Secondary (Outline)

| State | Border | Background | Text |
|-------|--------|------------|------|
| Default | `#16845B` | Transparent | `#16845B` |
| Hover | `#105B43` | `#F2FAF5` | `#105B43` |
| Active | `#0E4E3A` | `#E8F5EE` | `#0E4E3A` |
| Disabled | `#9CC3B1` | Transparent | `#9CC3B1` |

### Input Field

| State | Border | Background | Text |
|-------|--------|------------|------|
| Default | `#E6ECE8` | `#FFFFFF` | `#1C2922` |
| Focus | `#16845B` | `#FFFFFF` | `#1C2922` |
| Error | `#B91C1C` | `#FEF2F2` | `#B91C1C` |
| Disabled | `#E6ECE8` | `#F7F9F7` | `#718078` |

### Card

| State | Border | Shadow | Background |
|-------|--------|--------|------------|
| Default | `#E6ECE8` | `0 4px 12px rgba(22, 132, 91, 0.08)` | `#FFFFFF` |
| Hover | `#16845B` | `0 8px 24px rgba(22, 132, 91, 0.12)` | `#FFFFFF` |
| Active | `#105B43` | `0 8px 24px rgba(22, 132, 91, 0.15)` | `#F7F9F7` |

### Badge / Status

| Status | Background | Text | Border |
|--------|------------|------|--------|
| Active / Terbit | `#E8F5EE` | `#105B43` | Transparent |
| Pending / Draf | `#FEF3C7` | `#92400E` | Transparent |
| Error / Gagal | `#FEF2F2` | `#991B1B` | Transparent |
| Info | `#F0FDFA` | `#0F766E` | Transparent |

## 3. Design Tokens (CSS Variables)

Contoh implementasi sebagai CSS variables:

```css
:root {
  /* Primary */
  --color-primary: #16845B;
  --color-primary-dark: #105B43;
  --color-primary-soft: #E8F5EE;
  --color-primary-light: #F2FAF5;

  /* Neutral */
  --color-white: #FFFFFF;
  --color-off-white: #F7F9F7;
  --color-text-primary: #1C2922;
  --color-text-secondary: #718078;
  --color-border: #E6ECE8;

  /* Semantic */
  --color-success: #16845B;
  --color-warning: #D97706;
  --color-error: #B91C1C;
  --color-info: #0F766E;

  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(22, 132, 91, 0.06);
  --shadow-md: 0 4px 12px rgba(22, 132, 91, 0.08);
  --shadow-lg: 0 8px 24px rgba(22, 132, 91, 0.12);
}
```

## 4. Penggunaan Warna pada Komponen Utama

| Komponen | Background | Teks | Border | Shadow |
|----------|------------|------|--------|--------|
| Tombol Primary | `--color-primary` | `--color-white` | Transparent | `--shadow-md` |
| Tombol Secondary | Transparent | `--color-primary` | `--color-primary` | Tidak ada |
| Card | `--color-white` | `--color-text-primary` | `--color-border` | `--shadow-md` |
| Sidebar | `--color-white` | `--color-text-primary` | `--color-border` (kanan) | Tidak ada |
| Header | `--color-white` | `--color-text-primary` | `--color-border` (bawah) | `--shadow-sm` |
| Footer | `--color-primary-dark` | `--color-white` | Transparent | Tidak ada |
| Form Input | `--color-white` | `--color-text-primary` | `--color-border` | Tidak ada |
| Tabel | `--color-white` | `--color-text-primary` | `--color-border` | Tidak ada |

## 5. Kontras dan Aksesibilitas

| Kombinasi | Rasio Kontras | Status WCAG AA | Status WCAG AAA |
|-----------|---------------|----------------|-----------------|
| Teks primary (#1C2922) pada putih (#FFFFFF) | ~13:1 | ✅ Lulus | ✅ Lulus |
| Teks secondary (#718078) pada putih (#FFFFFF) | ~4.2:1 | ✅ Lulus (besar) | ❌ Tidak (normal) |
| Teks putih pada hijau primary (#16845B) | ~4.6:1 | ✅ Lulus | ❌ Tidak (normal) |
| Teks putih pada hijau gelap (#105B43) | ~7.2:1 | ✅ Lulus | ✅ Lulus |

> **Catatan:** Teks secondary (#718078) pada background putih tidak memenuhi WCAG AAA untuk teks normal. Gunakan hanya untuk elemen yang tidak kritis atau tambahkan ukuran font yang lebih besar.

## 6. Warna yang Dilarang

| Warna | Alasan |
|-------|--------|
| Hijau neon / mint terang | Tidak sesuai karakter masjid, terlalu mencolok |
| Merah terang (#FF0000) | Terlalu agresif untuk status error, gunakan #B91C1C |
| Biru corporate standar | Tidak sesuai identitas hijau putih |
| Hitam murni (#000000) | Terlalu kontras, gunakan #1C2922 |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0