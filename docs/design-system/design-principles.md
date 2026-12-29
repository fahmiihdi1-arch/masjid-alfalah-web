# Design Principles — Prinsip Desain

Dokumen ini menetapkan prinsip dasar yang menjadi landasan pengembangan antarmuka pengguna Website Profil Masjid Al-Falah Baluwarti. Semua keputusan desain harus sejalan dengan prinsip-prinsip berikut.

## 1. Modern Minimalist — Modern dan Minimalis

Antarmuka harus bersih, tidak padat, dan menghindari dekorasi berlebihan. Setiap elemen visual harus memiliki tujuan fungsional.

| Aspek | Pedoman |
|-------|---------|
| Ruang kosong (whitespace) | Gunakan secara optimal untuk memberikan napas pada konten. Hindari elemen menempel satu sama lain. |
| Dekorasi | Hindari border, gradient, atau efek visual yang tidak memberikan nilai informasi. |
| Konten 우선 | Konten informasi masjid (jadwal salat, agenda, berita) harus mudah ditemukan dan dibaca. |
| Elemen visual | Setiap elemen harus memiliki fungsi. Jika elemen hanya untuk estetika tanpa fungsi, pertimbangkan untuk dihapus. |

## 2. Green & White Identity — Identitas Hijau dan Putih

Warna hijau merupakan identitas utama organisasi Muhammadiyah dan Masjid Al-Falah. Putih mewakili kebersihan, kedamaian, dan kejelasan.

| Peran | Warna | Penggunaan |
|-------|-------|------------|
| Primary | Hijau (#16845B) | Tombol utama, tautan utama, aksen navigasi aktif |
| Secondary | Hijau lembut | Background sekunder, hover state |
| Background | Putih dan off-white | Halaman utama, area konten |
| Surface | Putih | Card, panel, form |
| Teks Utama | Gelap (#1C2922) | Judul, teks tubuh utama |
| Teks Sekunder | Abu-abu (#718078) | Keterangan, label, meta data |

## 3. Informative & Easy to Understand — Informatif dan Mudah Dipahami

Informasi keagamaan dan organisasi masjid harus disajikan secara visual yang jelas.

| Aspek | Pedoman |
|-------|---------|
| Hierarki | Judul utama, subjudul, dan teks tubuh harus memiliki perbedaan ukuran dan bobot yang jelas. |
| Visualisasi data | Jadwal salat, statistik, dan grafik harus mudah dibaca sekilas. |
| Bahasa | Gunakan Bahasa Indonesia yang sopan, jelas, dan mudah dipahami masyarakat umum. |
| Ikon | Gunakan ikon sederhana yang universally recognized (misal: kalender untuk agenda, buku untuk berita). |

## 4. Interactive & Elegant Animation — Interaktif dan Animasi Elegan

Animasi harus halus, bermakna, dan tidak mengganggu pengalaman pengguna.

| Aspek | Pedoman |
|-------|---------|
| Transisi | Gunakan CSS transition untuk hover dan state change. |
| Durasi | Animasi singkat (200-300ms) untuk interaksi UI. |
| Easing | Gunakan ease-out untuk masuk, ease-in untuk keluar. |
| Reduced motion | Hormati prefers-reduced-motion untuk pengguna yang sensitif terhadap gerakan. |

## 5. Accessibility First — Aksesibilitas sebagai Prioritas

Antarmuka harus dapat digunakan oleh semua pengguna, termasuk yang menggunakan teknologi assistive.

| Aspek | Pedoman |
|-------|---------|
| Kontras | Rasio kontras minimal 4.5:1 untuk teks normal, 3:1 untuk teks besar. |
| Navigasi keyboard | Semua elemen interaktif harus dapat diakses melalui tombol Tab. |
| Focus indicator | Indikator fokus harus jelas terlihat pada semua elemen interaktif. |
| Semantic HTML | Gunakan elemen HTML yang sesuai (button, nav, main, section, dll.). |
| Label | Setiap input harus memiliki label yang deskriptif. |

## 6. Performance First — Kinerja sebagai Prioritas

Desain harus tetap ringan dan cepat dimuat, terutama pada perangkat dengan spesifikasi rendah dan jaringan tidak stabil.

| Aspek | Pedoman |
|-------|---------|
| Dependency | Hindari library animasi besar tanpa kebutuhan teknis yang jelas. |
| Gambar | Optimalkan ukuran dan format gambar (WebP, kompresi). |
| Rendering | Hindari re-render berlebihan dan client-side rendering yang tidak diperlukan. |
| Animasi | Gunakan transform dan opacity untuk animasi performant. |

## 7. Mosque-Centric Character — Karakter Khusus Website Masjid

Desain harus mencerminkan nilai-nilai keagamaan, kedamaian, dan keibadahan, bukan sekadar dashboard perusahaan generik.

| Aspek | Pedoman |
|-------|---------|
| Nada warna | Hijau yang tenang, tidak mencolok berlebihan, menyediakan nuansa kedamaian. |
| Typography | Font yang mudah dibaca, formal namun ramah. |
| Ikonografi | Gunakan ikon yang relevan dengan keagamaan (misal: masjid, kalender hijriyah, tasbih) jika diperlukan. |
| Konten | Jadwal salat, KHGT, dan agenda keagamaan harus mendapatkan penonjolan visual. |

## 8. Consistency — Konsistensi

Semua halaman harus memiliki konsistensi dalam warna, tipografi, spacing, border radius, komponen, dan interaksi.

| Aspek | Pedoman |
|-------|---------|
| Design tokens | Semua nilai desain (warna, spacing, radius) harus didefinisikan sebagai design tokens. |
| Komponen | Komponen yang sama harus tampil dan berperilaku sama di seluruh halaman. |
| Pattern | Pola interaksi (tombol, form, modal) harus konsisten antara halaman publik dan admin. |

## Keputusan Desain yang Masih Terbuka (Open Questions)

| ID | Pertanyaan | Status |
|----|-----------|--------|
| DQ-01 | Apakah akan menggunakan Tailwind CSS atau CSS variables murni untuk implementasi design tokens? | OPEN |
| DQ-02 | Apakah logo masjid akan tetap digunakan atau akan diredesign? | OPEN |
| DQ-03 | Apakah akan menambahkan mode gelap (dark mode) di masa depan? | OPEN |
| DQ-04 | Apakah ikon akan menggunakan library (Lucide, Heroicons, dll.) atau SVG custom? | OPEN |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0