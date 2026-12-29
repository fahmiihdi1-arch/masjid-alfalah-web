# Typography — Sistem Tipografi

Dokumen ini mendefinisikan skala tipografi, hierarki teks, dan aturan penggunaan font untuk Website Profil Masjid Al-Falah Baluwarti.

## 1. Font Family

| Jenis | Font | Keterangan |
|-------|------|------------|
| Primary | `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `Roboto`, `Helvetica Neue`, `Arial`, sans-serif | Font sistem untuk kecepatan muat dan konsistensi lintas platform |
| Display (Judul) | Sama dengan primary | Tidak ada font custom tambahan untuk mempertahankan performa |
| Monospace (Kode) | `ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, monospace | Untuk kode, nomor transaksi, atau data teknis |

> **Catatan:** Tidak ada font custom (Google Fonts, dll.) yang diimplementasikan untuk mempertahankan kecepatan muat halaman dan menghindari dependency eksternal.

## 2. Type Scale

| Token | Ukuran | Line Height | Font Weight | Penggunaan |
|-------|--------|-------------|-------------|------------|
| `--text-xs` | 0.75rem (12px) | 1.5 | 400 | Caption, helper text, timestamp kecil |
| `--text-sm` | 0.875rem (14px) | 1.6 | 400 | Label input, meta data, teks sekunder |
| `--text-base` | 1rem (16px) | 1.65 | 400 | Teks tubuh utama, paragraf |
| `--text-lg` | 1.125rem (18px) | 1.6 | 500 | Subjudul, teks penting |
| `--text-xl` | 1.25rem (20px) | 1.5 | 600 | Judul section, judul card |
| `--text-2xl` | 1.5rem (24px) | 1.4 | 600 | Judul halaman utama |
| `--text-3xl` | 1.875rem (30px) | 1.3 | 700 | Judul hero section |
| `--text-4xl` | 2.25rem (36px) | 1.25 | 700 | Judul besar pada layar lebar |

## 3. Hierarki Teks

| Level | Token | Contoh Penggunaan |
|-------|-------|-------------------|
| H1 | `--text-3xl` ke `--text-4xl` | Judul halaman (hanya satu per halaman) |
| H2 | `--text-2xl` | Judul section dalam halaman |
| H3 | `--text-xl` | Judul subsection atau judul card |
| H4 | `--text-lg` | Judul kecil dalam card atau form |
| Body | `--text-base` | Paragraf konten utama |
| Caption | `--text-xs` | Tanggal, waktu, penulis, sumber |
| Label | `--text-sm` | Label form, label tombol sekunder |

## 4. Aturan Penggunaan

| Aspek | Pedoman |
|-------|---------|
| Line height | Teks tubuh minimal 1.6 untuk keterbacaan. Judul 1.2 - 1.4. |
| Letter spacing | Judul besar: -0.02em. Teks normal: normal. |
| Text align | Teks tubuh: kiri (left-aligned). Judul dapat center pada hero section. |
| Warna teks | Gunakan `--color-text-primary` untuk konten utama, `--color-text-secondary` untuk keterangan. |
| Huruf kapital | Hindari penggunaan ALL CAPS untuk teks panjang. Gunakan untuk label tombol pendek jika diperlukan. |

## 5. Implementasi CSS Variables

```css
:root {
  /* Font family */
  --font-primary: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Font sizes */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;

  /* Line heights */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.65;

  /* Font weights */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

## 6. Responsive Typography

| Breakpoint | Adjustment | Keterangan |
|------------|------------|------------|
| Mobile (< 640px) | `--text-3xl` menjadi `--text-2xl` | Judul hero tidak terlalu besar pada layar sempit |
| Tablet (640px - 1024px) | Default | Tidak ada penyesuaian |
| Desktop (> 1024px) | Default | Ukuran standar |

## 7. Aksesibilitas Tipografi

| Aspek | Standar |
|-------|---------|
| Ukuran minimum | 14px untuk teks yang dibaca pengguna |
| Jarak baris | Minimal 1.5 untuk paragraf |
| Jarak paragraf | Minimal 1em antara paragraf |
| Perubahan skala | Pengguna dapat memperbesar teks hingga 200% tanpa kehilangan konten |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0