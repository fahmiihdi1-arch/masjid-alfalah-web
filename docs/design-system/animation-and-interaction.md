# Animation and Interaction — Animasi dan Mikro-Interaksi

Dokumen ini mendefinisikan prinsip animasi dan mikro-interaksi untuk Website Profil Masjid Al-Falah Baluwaldi. Pendekatan yang dianut adalah **Subtle Motion, Meaningful Interaction** — animasi halus, bermakna, dan tidak mengganggu pengalaman pengguna.

## 1. Prinsip Animasi

| Prinsip | Deskripsi |
|---------|-----------|
| Halus | Animasi menggunakan easing yang natural, tidak tiba-tiba |
| Bermakna | Setiap animasi harus memberikan feedback atau arahkan perhatian |
| Singkat | Durasi animasi UI antara 150ms - 300ms |
| Ringan | Menggunakan `transform` dan `opacity` untuk performa |
| Hormat pengguna | Mematuhi `prefers-reduced-motion` |
| Tidak berlebihan | Tidak ada animasi terus-menerus yang mengganggu pembacaan |

## 2. Durasi dan Easing Standar

| Jenis Interaksi | Durasi | Easing | Contoh Penggunaan |
|-----------------|--------|--------|-------------------|
| Hover button | 150ms | `ease-out` | Tombol utama, tombol sekunder |
| Hover card | 200ms | `ease-out` | Card berita, card agenda |
| Focus input | 150ms | `ease-out` | Input form |
| Toggle sidebar | 250ms | `ease-in-out` | Buka/tutup sidebar admin |
| Buka modal | 250ms | `ease-out` | Munculnya dialog |
| Tutup modal | 200ms | `ease-in` | Hilangnya dialog |
| Toast muncul | 200ms | `ease-out` | Notifikasi sukses/error |
| Page transition | 300ms | `ease-in-out` | Pergantian halaman (jika digunakan) |
| Skeleton pulse | 1.5s | `ease-in-out` infinite | State loading |

### Easing Values (CSS)

```css
/* Easing standar */
--ease-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

## 3. Mikro-Interaksi per Komponen

### Button

| Interaksi | Efek | Durasi |
|-----------|------|--------|
| Hover | Background gelap 10%, translateY -1px | 150ms |
| Active (klik) | translateY 0, scale 0.98 | 100ms |
| Focus | Ring fokus `--color-primary` opacity 0.5 | 150ms |

### Card

| Interaksi | Efek | Durasi |
|-----------|------|--------|
| Hover | Shadow bertambah (`--shadow-md` → `--shadow-lg`), translateY -2px | 200ms |
| Klik (jika navigasi) | Sedikit skala turun | 100ms |

### Input Form

| Interaksi | Efek | Durasi |
|-----------|------|--------|
| Focus | Border berwarna `--color-primary` | 150ms |
| Error | Border berwarna `--color-error`, shake halus (opsional) | 300ms |

### Sidebar Admin

| Interaksi | Efek | Durasi |
|-----------|------|--------|
| Buka/tutup | Slide dari kiri, opacity fade | 250ms |
| Hover item (collapsed) | Background lembut, tooltip muncul | 150ms |

### Modal / Dialog

| Interaksi | Efek | Durasi |
|-----------|------|--------|
| Muncul | Scale 0.95 → 1, opacity 0 → 1 | 250ms |
| Hilang | Scale 1 → 0.95, opacity 1 → 0 | 200ms |
| Overlay klik | Hilang dengan efek sama | 200ms |

### Toast / Notifikasi

| Interaksi | Efek | Durasi |
|-----------|------|--------|
| Muncul | Slide dari kanan, opacity 0 → 1 | 200ms |
| Hilang | Fade out | 200ms |

### Skeleton Loading

| Interaksi | Efek | Durasi |
|-----------|------|--------|
| Pulse | Background abu-abu berkedip halus | 1.5s infinite |

## 4. Page Transition

Jika diimplementasikan di masa depan (Next.js page transition):

| Aspek | Pedoman |
|-------|---------|
| Durasi | 300ms |
| Efek | Fade halus, tidak ada slide yang mencolok |
| Kondisi | Hanya untuk navigasi antar halaman utama, tidak untuk setiap klik kecil |

## 5. Animasi yang Dilarang

| Jenis Animasi | Alasan |
|---------------|--------|
| Marquee teks berjalan | Mengganggu pembacaan, tidak akasesibel |
| Animasi loop berlebihan | Membebani CPU, mengganggu fokus |
| Parallax berat | Membebani render, terutama mobile |
| Animasi flash/ledakan | Tidak sesuai karakter masjid, dapat memicu sensitivitas |
| Auto-play video dengan suara | Mengganggu pengguna, tidak sopan untuk konten keagamaan |

## 6. Aksesibilitas Animasi

### prefers-reduced-motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Aturan

- Semua animasi harus dapat dinonaktifkan melalui `prefers-reduced-motion`.
- Tidak ada animasi yang berjalan lebih dari 5 detik tanpa kontrol pengguna.
- Animasi tidak boleh memicu epilepsi (tidak ada flash lebih dari 3 kali per detik).
- Pengguna harus dapat menggerakkan kursor tanpa memicu animasi yang tidak diinginkan.

## 7. Implementasi Teknis

### Library yang Diizinkan

| Library | Keperluan | Alasan |
|---------|-----------|--------|
| CSS transition | Hover, focus, state change | Native, ringan, performant |
| CSS @keyframes | Skeleton pulse, fade-in | Native, ringan |
| Lenis (sudah ada) | Smooth scroll | Sudah diimplementasi, ringan |
| GSAP (sudah ada) | Split heading animasi | Sudah diimplementasi, untuk teks hero |
| Motion/Framer Motion (sudah ada) | Card animation | Sudah diimplementasi, untuk card |

### Library yang Dilarang (tanpa kebutuhan teknis jelas)

| Library | Alasan |
|---------|--------|
| AOS (Animate On Scroll) | Duplikasi fungsi GSAP/Lenis |
| Anime.js | Duplikasi fungsi CSS |
| Three.js untuk dekorasi | Terlalu berat untuk halaman informasi |
| Lottie untuk animasi UI umum | Cukup menggunakan CSS animation |

> **Catatan:** Lottie dan Vanta.js sudah digunakan untuk hero section dan fitur pelan. Ini dipertahankan karena memberikan karakter unik pada halaman beranda, bukan untuk navigasi umum.

## 8. Contoh Implementasi (CSS)

```css
/* Button hover */
.tombol {
  transition: background-color 150ms ease-out, transform 100ms ease-out, box-shadow 150ms ease-out;
}

.tombol:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-1px);
}

.tombol:active {
  transform: translateY(0) scale(0.98);
}

/* Card hover */
.kartu {
  transition: box-shadow 200ms ease-out, transform 200ms ease-out, border-color 200ms ease-out;
}

.kartu:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
  border-color: var(--color-primary);
}

/* Focus visible */
.tombol:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0