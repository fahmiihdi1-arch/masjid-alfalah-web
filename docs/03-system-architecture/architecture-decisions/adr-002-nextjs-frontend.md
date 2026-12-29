# ADR-002 — Pemilihan Next.js sebagai Frontend Framework

## Status

Disetujui

## Konteks

Proyek membutuhkan frontend yang responsif, SEO-friendly, dan dapat di-deploy dengan cepat. Opsi yang dipertimbangkan termasuk Next.js, React (Create React App / Vite), dan Vue.js.

## Keputusan

Memilih **Next.js 16.5.1** dengan **React 19.3.1** sebagai frontend framework.

## Alasan

1. **App Router:** Mendukung Server Components dan routing berbasis file yang cocok untuk halaman publik dan admin.
2. **SEO-friendly:** Server-side rendering memastikan konten dapat diindeks mesin pencari.
3. **API Routes (opsional):** Jika diperlukan, dapat menambahkan backend ringan di dalam Next.js.
4. **Ekosistem React:** Banyak komponen dan library yang kompatibel (GSAP, Lenis, Lottie, Motion).
5. **Docker support:** Dockerfile yang tersedia memudahkan deployment kontainer.

## Konsekuensi

- Memerlukan Node.js 20 untuk development dan produksi.
- Menggunakan Turbopack untuk development (Next.js 16).
- File `.env.local` digunakan untuk variabel environment lokal.

## Alternatif yang Dipertimbangkan

| Alternatif | Kelebihan | Kekurangan | Alasan Tidak Dipilih |
|------------|-----------|------------|----------------------|
| React + Vite | Cepat, ringan | Perlu konfigurasi tambahan untuk SSR/SEO | Kurang cocok untuk situs informasi yang perlu SEO |
| Vue.js | Ringan, mudah dipelajari | Ekosistem komponen lebih kecil dari React | Tim lebih terbiasa dengan React |

---

**Tanggal:** 29 Desember 2026  
**Pengambil Keputusan:** Tim Arsitek Proyek