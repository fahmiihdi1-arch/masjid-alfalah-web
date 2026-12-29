# Performance Guidelines — Pedoman Kinerja Desain

Dokumen ini mendefinisikan standar kinerja untuk desain antarmuka Website Profil Masjid Al-Falah Baluwarti. Desain harus tetap ringan, cepat dimuat, dan efisien pada berbagai perangkat serta jaringan.

## 1. Target Kinerja

| Metrik | Target | Alat Pengukuran |
|--------|--------|-----------------|
| Waktu muat halaman pertama | < 3 detik (3G) | Lighthouse, Chrome DevTools |
| Waktu muat API | < 2 detik | Network tab, server logs |
| Largest Contentful Paint (LCP) | < 2.5 detik | Lighthouse |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse |
| First Input Delay (FID) | < 100ms | Lighthouse |
| Ukuran halaman total | < 2 MB | DevTools Network |
| Jumlah request HTTP | < 50 | DevTools Network |

## 2. Gambar dan Media

| Aspek | Pedoman |
|-------|---------|
| Format gambar | Gunakan WebP untuk gambar baru, fallback JPEG/PNG. |
| Ukuran gambar | Maksimal 200KB per gambar, resize sesuai dimensi tampilan. |
| Lazy loading | Gunakan `loading="lazy"` untuk gambar di bawah viewport pertama. |
| Aspect ratio | Tetapkan `width` dan `height` atau `aspect-ratio` untuk mencegah layout shift. |
| Hero image | Gambar hero dapat di-optimalkan dengan prioritas muat tinggi (`fetchpriority="high"`). |
| Ikon | Gunakan SVG untuk ikon vektor, bukan gambar raster (PNG/JPG). |

## 3. Animasi dan Transisi

| Aspek | Pedoman |
|-------|---------|
| Properti animasi | Gunakan hanya `transform` dan `opacity` untuk animasi performant. |
| Hindari | Jangan mengimposikan `width`, `height`, `top`, `left` dalam animasi (menyebabkan layout shift dan repaint). |
| Durasi | Animasi UI maksimal 300ms. |
| Library animasi | Hindari library animasi besar tanpa kebutuhan teknis yang jelas. |
| CSS vs JS | Prioritaskan CSS transition/animation untuk interaksi sederhana. |

## 4. Komponen dan Rendering

| Aspek | Pedoman |
|-------|---------|
| Komponen reusable | Buat komponen yang dapat digunakan kembali (Button, Card, Input, Badge). |
| Client-side rendering | Hindari rendering sisi klien yang tidak diperlukan. Gunakan Server Components (Next.js) untuk halaman publik. |
| Re-render | Hindari re-render berlebihan pada React. Gunakan `React.memo` atau `useMemo` jika diperlukan. |
| Lazy loading komponen | Gunakan `next/dynamic` untuk komponen berat yang tidak dibutuhkan segera. |
| State global | Hindari state global yang berlebihan. Gunakan state lokal komponen jika cukup. |

## 5. Font dan Tipografi

| Aspek | Pedoman |
|-------|---------|
| Font sistem | Gunakan font sistem (`system-ui`, `Segoe UI`, `Roboto`, dll.) untuk menghindari unduhan font eksternal. |
| Google Fonts | Jika memang diperlukan, gunakan hanya satu variasi font dan subset karakter yang diperlukan. |
| Font display | Gunakan `font-display: swap` untuk mencegah teks tersembunyi saat font sedang dimuat. |

## 6. CSS dan JavaScript

| Aspek | Pedoman |
|-------|---------|
| CSS kritis | Inline CSS kritis untuk halaman pertama, muat sisanya secara asinkron. |
| CSS unused | Hapus CSS yang tidak digunakan (purge unused CSS jika menggunakan framework). |
| JavaScript | Minimalkan JavaScript pada halaman publik. Gunakan hanya untuk interaktivitas yang diperlukan. |
| Code splitting | Next.js sudah menangani code switching otomatis per halaman. |
| Bundle size | Pantau ukuran bundle JavaScript, coba tetap di bawah 200KB (gzip) per halaman. |

## 7. Cache dan Revalidasi

| Aspek | Pedoman |
|-------|---------|
| Next.js revalidate | Gunakan `revalidate` pada `fetch` untuk halaman publik (misal: 60 detik untuk berita, 300 detik untuk profil). |
| API cache | Backend Django menggunakan cache untuk jadwal shalat dan KHGT (1 jam). |
| Browser cache | Tetapkan header cache yang sesuai untuk aset statis (gambar, CSS, JS). |
| Service Worker | Pertimbangkan PWA untuk pengalaman offline (prioritas rendah). |

## 8. Third-Party Scripts

| Aspek | Pedoman |
|-------|---------|
| Analitik | Jika diperlukan, muat analitik secara asinkron dan hanya pada halaman yang diperlukan. |
| Widget eksternal | Widget WhatsApp, kalender KHGT, dll. harus dimuat setelah konten utama. |
| Ikon library | Jika menggunakan library ikon, muat hanya ikon yang diperlukan (tree-shaking). |

## 9. Mobile Performance

| Aspek | Pedoman |
|-------|---------|
| Jaringan lambat | Uji pada simulasi "Slow 3G" di Chrome DevTools. |
| Perangkat rendah | Uji pada perangkat dengan RAM 2GB atau kurang. |
| Touch target | Minimal 44px × 44px untuk interaksi sentuh. |
| Scroll | Smooth scroll (Lenis) hanya jika tidak mengganggu performa scroll native. |

## 10. Checklist Kinerja Sebelum Rilis

| Item | Status | Keterangan |
|------|--------|------------|
| Lighthouse score > 90 | ☐ | Periksa semua halaman utama |
| Ukuran gambar dioptimalkan | ☐ | Semua gambar dikompresi dan dalam format WebP |
| Tidak ada layout shift | ☐ | CLS < 0.1 |
| Lazy loading gambar | ☐ | Gambar di bawah fold menggunakan `loading="lazy"` |
| Font sistem digunakan | ☐ | Tidak ada unduhan font eksternal besar |
| Tidak ada JS yang memblokir render | ☐ | Script non-kritis menggunakan `defer` atau `async` |
| Cache API dikonfigurasi | ☐ | Jadwal shalat dan KHGT di-cache |
| Uji pada perangkat mobile | ☐ | Uji pada setidaknya satu perangkat Android dan iOS |

## 11. Alat yang Direkomendasikan

| Keperluan | Alat |
|---------|------|
| Pengukuran kinerja | Lighthouse, Chrome DevTools, WebPageTest |
| Optimasi gambar | Squoosh, ImageOptim, Sharp |
| Analisis bundle | Next.js Bundle Analyzer (`@next/bundle-analyzer`) |
| Aksesibilitas + kinerja | axe DevTools, Lighthouse |
| Monitoring produksi | Vercel Analytics (jika di-deploy ke Vercel), Google PageSpeed Insights |

## 12. Implementasi Contoh (Next.js)

```jsx
// Gambar dengan optimasi
import Image from 'next/image';

<Image
  src="/images/foto1.png"
  alt="Masjid Al-Falah"
  width={800}
  height={600}
  priority={true} // Untuk hero image
  loading="lazy"  // Untuk gambar di bawah
  format="webp"
/>

// Dinamis import komponen berat
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <p>Memuat...</p>,
  ssr: false, // Jika hanya diperlukan client-side
});
```

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0