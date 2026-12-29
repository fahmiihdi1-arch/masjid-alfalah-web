# Design System — Sistem Desain UI/UX

Dokumen ini adalah pedoman utama untuk desain antarmuka pengguna (UI) dan pengalaman pengguna (UX) Website Profil Masjid Al-Falah Baluwarti. Desain ini mengadopsi konsep **Modern Minimalist Dashboard — Green & White Edition** dengan identitas visual hijau dan putih yang profesional, informatif, dan ringan.

## Tujuan Dokumentasi

Dokumen ini bertujuan untuk:

1. Menyediakan pedoman desain yang konsisten untuk seluruh tim pengembang dan desainer.
2. Memastikan setiap halaman (publik maupun admin dashboard) memiliki bahasa visual yang sama.
3. Menjadi referensi saat mengimplementasikan fitur baru ke source code.
4. Mempertahankan kualitas visual dan pengalaman pengguna yang ramah aksesibilitas.

## Struktur Dokumen

| File | Deskripsi |
|------|-----------|
| [design-principles.md](./design-principles.md) | Prinsip dasar desain yang dipegang teguh |
| [color-system.md](./color-system.md) | Sistem warna, palet, dan design tokens |
| [typography.md](./typography.md) | Skala tipografi, hierarki teks, dan font |
| [layout-and-grid.md](./layout-and-grid.md) | Sistem layout, grid, dan whitespace |
| [components.md](./components.md) | Spesifikasi komponen UI dasar |
| [navigation.md](./navigation.md) | Navigasi sidebar dan menu |
| [dashboard-ui.md](./dashboard-ui.md) | Desain dashboard admin |
| [animation-and-interaction.md](./animation-and-interaction.md) | Prinsip animasi dan mikro-interaksi |
| [responsive-design.md](./responsive-design.md) | Aturan responsivitas multi-perangkat |
| [accessibility.md](./accessibility.md) | Standar aksesibilitas (WCAG) |
| [performance-guidelines.md](./performance-guidelines.md) | Pedoman kinerja desain |

## Referensi Visual

Referensi visual disimpan di:

```
docs/design-system/references/
├── dashboard-reference.webp
└── sidebar-reference.webp
```

> **Catatan:** File referensi visual belum tersedia dalam repository. Desainer atau tim frontend diharapkan menambahkan file referensi ke direktori tersebut sebagai inspirasi visual, bukan untuk ditiru secara mentah.

## Hubungan dengan Dokumentasi Lainnya

Dokumen design system ini melengkapi (tidak menggantikan) dokumentasi yang sudah ada:

| Dokumen Existens | Hubungan |
|------------------|----------|
| `docs/06-frontend/ui-design-system.md` | Dokumentasi teknis implementasi CSS saat ini. Design system ini adalah spesifikasi desain yang akan mengarahkan evolusi dari dokumen tersebut. |
| `docs/06-frontend/component-architecture.md` | Struktur komponen React yang sudah ada. Design system memberikan spesifikasi visual untuk komponen-komponen tersebut. |
| `docs/08-features/` | Dokumentasi fitur-fitur yang ada. Design system memberikan pedoman tampilan untuk setiap fitur. |

## Prinsip Desain Singkat

- **Modern Minimalist:** Bersih, tidak berlebihan, fokus pada konten.
- **Green & White Identity:** Hijau sebagai identitas utama, putih sebagai background utama.
- **Subtle Motion:** Animasi halus dan bermakna, tidak mengganggu.
- **Accessibility First:** Dapat diakses oleh semua pengguna termasuk yang memiliki keterbatasan.
- **Performance First:** Desain tetap ringan dan cepat dimuat.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0  
**Status:** Draft — Siap untuk direview tim desain dan pengembang