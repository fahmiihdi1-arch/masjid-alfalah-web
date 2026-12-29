# Accessibility — Aksesibilitas (WCAG)

Dokumen ini mendefinisikan standar aksesibilitas untuk Website Profil Masjid Al-Falah Baluwarti berdasarkan Web Content Accessibility Guidelines (WCAG) 2.1 level AA sebagai acuan utama.

## 1. Kontras Warna

| Kombinasi | Rasio Kontras | WCAG AA (Normal) | WCAG AA (Besar 18px+) | WCAG AAA |
|-----------|---------------|------------------|----------------------|----------|
| Teks primary (#1C2922) pada putih (#FFFFFF) | ~13:1 | ✅ Lulus | ✅ Lulus | ✅ Lulus |
| Teks putih pada hijau primary (#16845B) | ~4.6:1 | ✅ Lulus | ✅ Lulus | ❌ Tidak |
| Teks putih pada hijau gelap (#105B43) | ~7.2:1 | ✅ Lulus | ✅ Lulus | ✅ Lulus |
| Teks secondary (#718078) pada putih (#FFFFFF) | ~4.2:1 | ✅ Lulus (besar) | ✅ Lulus | ❌ Tidak (normal) |

### Aturan

- Teks normal minimal 4.5:1 kontras terhadap background.
- Teks besar (18px+ atau 14px bold) minimal 3:1 kontras.
- Grafik dan elemen UI minimal 3:1 kontras terhadap background seketika.
- Janganandalkan warna saja untuk menyampaikan informasi (tambahkan ikon atau teks).

## 2. Navigasi Keyboard

| Aspek | Pedoman |
|-------|---------|
| Urutan Tab | Urutan Tab harus mengikuti alur visual (kiri ke kanan, atas ke bawah). |
| Elemen interaktif | Semua tombol, tautan, input, dan select harus dapat diakses melalui Tab. |
| Focus indicator | Indikator fokus harus jelas terlihat (outline 2px warna hijau primary). |
| Skip link | Tautan "Lompat ke konten utama" di bagian atas halaman (opsional, disarankan). |
| Fokus terperangkap | Fokus tidak boleh terperangkap di dalam elemen (misal: modal yang tidak dapat ditutup keyboard). |

### Implementasi Focus

```css
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

## 3. Semantic HTML

| Elemen | Penggunaan yang Benar |
|--------|----------------------|
| `<header>` | Bagian atas halaman dengan logo dan navigasi |
| `<nav>` | Area navigasi utama |
| `<main>` | Konten utama halaman (satu per halaman) |
| `<section>` | Bagian konten yang terkait tema tertentu |
| `<article>` | Artikel berita atau konten mandiri |
| `<aside>` | Konten sekunder (sidebar, informasi tambahan) |
| `<footer>` | Bagian bawah halaman |
| `<button>` | Tombol aksi (bukan `<div>` atau `<span>`) |
| `<a>` | Tautan ke halaman lain (bukan tombol aksi) |
| `<label>` | Label untuk input form |
| `<fieldset>` | Pengelompokan input terkait |
| `<legend>` | Judul untuk fieldset |

## 4. Formulir dan Input

| Aspek | Pedoman |
|-------|---------|
| Label | Setiap input harus memiliki `<label>` yang terasosiasi (`for` dan `id`). |
| Placeholder | Placeholder tidak menggantikan label. Gunakan hanya sebagai contoh singkat. |
| Error message | Tampilkan pesan error yang deskriptif, tidak hanya "Error". |
| Required | Gunakan atribut `required` pada input wajib dan sertakan indikasi visual (bintang merah atau teks "(wajib)"). |
| Autocomplete | Gunakan atribut `autocomplete` untuk memudahkan pengisian (nama, email, password). |
| Fokus error | Saat validasi gagal, pindahkan fokus ke input pertama yang error. |

### Contoh Input yang Aksesibel

```html
<label for="nama">Nama Lengkap <span class="wajib">(wajib)</span></label>
<input
  type="text"
  id="nama"
  name="nama"
  required
  autocomplete="name"
  aria-required="true"
/>
<span class="error" id="nama-error" role="alert"></span>
```

## 5. Gambar dan Media

| Aspek | Pedoman |
|-------|---------|
| Alt text | Setiap gambar harus memiliki atribut `alt` yang deskriptif. |
| Gambas dekorasi | Gambar dekoratif harus memiliki `alt=""` dan `aria-hidden="true"`. |
| Gambar berfungsi | Gambar yang berfungsi sebagai tombol harus memiliki `alt` yang menggambarkan fungsi (misal: "Tutup menu"). |
| Video | Jika ada video, sertakan keterangan (caption) dan transkripsi. |
| Audio | Jika ada audio, sertakan transkripsi teks. |

## 6. ARIA (Accessible Rich Internet Applications)

| Aspek | Pedoman |
|-------|---------|
| Penggunaan | Gunakan ARIA hanya ketika HTML semantik tidak mencukupi. |
| Role | Gunakan `role="button"`, `role="dialog"`, `role="alert"`, `role="navigation"` sesuai kebutuhan. |
| Aria-label | Gunakan pada elemen tanpa teks terlihat (misal: tombol ikon saja). |
| Aria-expanded | Gunakan pada elemen yang dapat diperluas (dropdown, sidebar collapsed). |
| Aria-live | Gunakan `aria-live="polite"` untuk notifikasi toast yang muncul secara dinamis. |

### Contoh Tombol Ikon

```html
<button
  aria-label="Buka menu navigasi"
  aria-expanded="false"
  aria-controls="menu-navigasi"
>
  <span aria-hidden="true">☰</span>
</button>
```

## 7. Tombol dan Tautan

| Aspek | Pedoman |
|-------|---------|
| Teks tombol | Deskriptif ("Simpan Berita", bukan "OK"). |
| Teks tautan | Deskriptif ("Baca selengkapnya tentang agenda", bukan "Klik di sini"). |
| Tautan eksternal | Sertakan indikasi bahwa tautan membuka tab baru (`target="_blank"`, `rel="noopener noreferrer"`). |
| Ukuran tombol | Minimal 44px × 44px untuk layar sentuh. |

## 8. Reduced Motion

| Aspek | Pedoman |
|-------|---------|
| prefers-reduced-motion | Nonaktifkan animasi untuk pengguna yang mengatur mengurangi gerakan. |
| Durasi animasi | Jika animasi tetap ditampilkan, buat sangat singkat (< 100ms). |
| Auto-scroll | Hindari scroll otomatis yang tidak dapat dikontrol pengguna. |

## 9. Skala Teks

| Aspek | Pedoman |
|-------|---------|
| Perbesar 200% | Halaman tetap dapat digunakan ketika teks diperbesar 200% tanpa scroll horizontal. |
| Font relatif | Gunakan `rem` atau `%` bukan `px` untuk ukuran font. |
| Line height | Minimal 1.5 untuk paragraf, 2.0 untuk paragraf panjang. |
| Jarak paragraf | Minimal 1.5 spasi baris antara paragraf. |

## 10. Checklist Aksesibilitas Sebelum Rilis

| Item | Status | Keterangan |
|------|--------|------------|
| Kontras warna minimal 4.5:1 | ☐ | Periksa semua kombinasi teks-background |
| Semua input memiliki label | ☐ | Periksa formulir kontak dan admin |
| Navigasi keyboard bekerja | ☐ | Coba navigasi hanya dengan Tab |
| Focus indicator terlihat | ☐ | Periksa outline pada semua elemen interaktif |
| Gambar memiliki alt text | ☐ | Periksa semua `` |
| Tautan deskriptif | ☐ | Periksa semua `<a>` |
| Modal dapat ditutup dengan Esc | ☐ | Uji semua dialog admin |
| Toast memiliki aria-live | ☐ | Periksa notifikasi |
| Video memiliki caption | ☐ | Jika ada video |
| Halaman dapat diperbesar 200% | ☐ | Uji di browser |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0