# Documentation Conventions — Konvensi Dokumentasi

Dokumen ini menjelaskan konvensi penulisan dan format yang digunakan dalam dokumentasi Website Profil Masjid Al-Falah Baluwarti.

## 1. Bahasa

Dokumentasi ditulis dalam **Bahasa Indonesia teknis** yang profesional. Terminologi software engineering digunakan dalam Bahasa Inggris (misal: "endpoint", "API", "middleware", "serializer") bila tidak ada istilah Indonesia yang umum.

## 2. Format File

Semua file dokumentasi menggunakan format **Markdown (.md)**.

## 3. Struktur Direktori

```
docs/
├── README.md
├── 01-project-overview/
├── 02-requirements/
├── 03-system-architecture/
├── 04-database/
├── 05-api-documentation/
├── 06-frontend/
├── 07-backend/
├── 08-features/
├── 09-security/
├── 10-quality-assurance/
├── 11-deployment-operations/
├── 12-project-management/
└── appendices/
```

## 4. Penamaan File

- Gunakan huruf kecil dan hubungkan kata dengan tanda hubung (`-`).
- Contoh: `api-overview.md`, `data-dictionary.md`, `threat-model.md`.

## 5. Heading dan Numbering

- Gunakan heading Markdown (`#`, `##`, `###`, `####`) secara hierarkis.
- Setiap dokumen dimulai dengan `#` sebagai judul utama.
- Jika diperlukan, gunakan numbering dalam tabel atau daftar.

## 6. Tabel

Gunakan tabel Markdown untuk data terstruktur. Contoh:

| Kolom 1 | Kolom 2 | Kolom 3 |
|---------|---------|---------|
| Nilai 1 | Nilai 2 | Nilai 3 |

## 7. Diagram

Semua diagram menggunakan **Mermaid**. Contoh:

```mermaid
graph TD
    A[Mulai] --> B[Proses]
    B --> C[Selesai]
```

Tipe diagram yang didukung:
- `graph` / `flowchart` — Diagram alur
- `sequenceDiagram` — Diagram urutan
- `erDiagram` — Diagram ER
- `C4Context`, `C4Container` — Diagram C4
- `useCaseDiagram` — Diagram use case

## 8. Kode

Gunakan fenced code block dengan penanda bahasa. Contoh:

```python
def halo():
    print("Halo Dunia")
```

```javascript
console.log("Halo Dunia");
```

```bash
npm install
```

## 9. Status Fitur

Gunakan label berikut untuk menandai status implementasi fitur:

| Label | Arti |
|-------|------|
| IMPLEMENTED | Sudah diimplementasikan dan berfungsi |
| PARTIALLY IMPLEMENTED | Sebagian diimplementasikan |
| NOT IMPLEMENTED | Belum diimplementasikan |
| NEEDS VERIFICATION | Perlu verifikasi lebih lanjut |
| OPEN | Masalah terbuka / belum dijawab |
| PROPOSED | Rencana / target state |

## 10. Tanggal dan Versi

Setiap dokumen harus mencantumkan:
- **Tanggal pembuatan** atau **Tanggal pembaruan terakhir**
- **Versi** dokumen

Contoh:
```
**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0
```

## 11. Cross-Reference

Gunakan link relatif untuk merujuk ke dokumen lain dalam direktori `docs/`. Contoh:

- `[API Overview](./05-api-documentation/api-overview.md)`
- `[Database Schema](./04-database/schema-reference.md)`

## 12. Asumsi dan Keterbatasan

Jika informasi tidak dapat diverifikasi dari source code, gunakan label:

- **NEEDS VERIFICATION** — Informasi perlu diverifikasi
- **OPEN ARCHITECTURE QUESTION** — Keputusan arsitektur belum jelas

## 13. Sensitivitas Informasi

**JANGAN** mencetak atau memasukkan hal berikut ke dokumentasi:
- Secret key (`DJANGO_SECRET_KEY`)
- Password database
- API key
- Token atau credential lainnya
- Informasi sensitif lainnya

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0