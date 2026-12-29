# Dokumentasi Proyek — Website Profil Masjid Al-Falah Baluwarti

Dokumentasi ini adalah panduan resmi dan referensi teknis untuk seluruh tim pengembang, analyst, database administrator, dan stakeholder terkait proyek website profil Masjid Al-Falah Baluwarti.

## Tentang Proyek

Website Profil Masjid Al-Falah Baluwarti adalah platform informasi digital resmi yang menyediakan informasi kegiatan masjid, jadwal salat, berita, agenda, serta informasi publik lainnya kepada masyarakat. Proyek ini dibangun dengan arsitektur terpisah antara backend Django dan frontend Next.js.

## Struktur Dokumentasi

Berikut adalah daftar dokumen yang tersedia, dikelompokkan menurut fungsi:

| No | Direktori | Deskripsi |
|----|-----------|-----------|
| 01 | [01-project-overview](./01-project-overview/) | Latar belakang, tujuan, cakupan, dan analisis stakeholder |
| 02 | [02-requirements](./02-requirements/) | Kebutuhan fungsional dan non-fungsional, use case, aturan bisnis |
| 03 | [03-system-architecture](./03-system-architecture/) | Arsitektur sistem, diagram C4, stack teknologi, aliran data |
| 04 | [04-database](./04-database/) | ERD, skema database, relasi, data dictionary, kebijakan RLS |
| 05 | [05-api-documentation](./05-api-documentation/) | Spesifikasi REST API, endpoint, autentikasi, respons, error |
| 06 | [06-frontend](./06-frontend/) | Arsitektur frontend, routing, komponen, state management, desain UI |
| 07 | [07-backend](./07-backend/) | Arsitektur backend, aplikasi Django, model, logika bisnis, autentikasi |
| 08 | [08-features](./08-features/) | Dokumentasi setiap fitur: jadwal salat, agenda, berita, admin, kas |
| 09 | [09-security](./09-security/) | Arsitektur keamanan, kontrol akses, model ancaman, pedoman keamanan |
| 10 | [10-quality-assurance](./10-quality-assurance/) | Strategi pengujian, rencana pengujian, kasus pengujian, standar kualitas |
| 11 | [11-deployment-operations](./11-deployment-operations/) | Panduan instalasi, konfigurasi lingkungan, deployment, pemantauan, pemeliharaan |
| 12 | [12-project-management](./12-project-management/) | Roadmap pengembangan, status implementasi, backlog, register risiko, catatan perubahan |
| —  | [appendices/](./appendices/) | Glosarium, referensi, konvensi dokumentasi |

## Prinsip Dokumentasi

Dokumentasi ini menyusun penulisan berdasarkan dua kondisi:

1. **As-Built Documentation:** Kondisi sistem yang benar-benar sudah diimplementasikan dalam repository.
2. **Target-State Documentation:** Kondisi sistem yang direncanakan untuk dikembangkan selanjutnya (termasuk fitur Sistem Informasi Kas Masjid yang belum diimplementasikan).

Setiap dokumen mencantumkan tanggal pembaruan dan mencatat asumsi atau keterbatasan jika informasi tidak dapat diverifikasi langsung dari source code.

## Cara Menggunakan Dokumentasi Ini

- **Developer baru:** Mulai dari `01-project-overview` dan `03-system-architecture` untuk memahami gambaran besar, lalu lanjut ke `06-frontend` dan `07-backend` untuk detail implementasi.
- **Database Administrator:** Lihat `04-database` untuk skema, relasi, dan data dictionary.
- **API Consumer / Integrator:** Lihat `05-api-documentation` untuk spesifikasi endpoint dan format respons.
- **Stakeholder Masjid:** Lihat `01-project-overview` dan `12-project-management` untuk gambaran progres dan roadmap.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi dokumentasi:** 1.0.0  
**Status:** Draft awal berdasarkan hasil audit repository