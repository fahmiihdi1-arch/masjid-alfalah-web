# Feature: Mosque Cash Management — Sistem Informasi Kas Masjid

## Status Implementasi

**NOT IMPLEMENTED** — Fitur ini BELUM diimplementasikan. Dokumen ini merupakan spesifikasi target (target state) untuk pengembangan selanjutnya.

## 1. Ringkasan Fitur

**Nama Fitur:** Sistem Informasi Kas Masjid Al-Falah

**Tujuan:** Menyediakan informasi transparansi keuangan masjid melalui pencatatan pemasukan, pengeluaran, serta informasi saldo kas kepada publik dan admin.

**Rumus Dasar:**
```
Saldo Akhir = Saldo Awal + Total Pemasukan - Total Pengeluaran
```

## 2. Public Cash Information (Tampilan Publik)

### Informasi yang Ditampilkan Publik

| Item | Deskripsi |
|------|-----------|
| Saldo kas terkini | Saldo kas masjid pada saat ini |
| Total pemasukan | Jumlah total pemasukan dalam periode |
| Total pengeluaran | Jumlah total pengeluaran dalam periode |
| Ringkasan periode | Pemasukan dan pengeluaran per periode (bulanan/tahunan) |
| Riwayat transaksi | Daftar transaksi yang layak dipublikasikan |
| Visualisasi grafik | Grafik pemasukan dan pengeluaran |
| Filter periode | Filter berdasarkan rentang tanggal |
| Tanggal pembaruan | Tanggal terakhir saldo diperbarui |

### Spesifikasi UI Publik

**Public Cash Dashboard:**

```
┌─────────────────────────────────────────────────────────┐
│              SALDO KAS MASJID AL-FALAH                  │
├─────────────────────────────────────────────────────────┤
│  Saldo Terkait: Rp XXX.XXX.XXX   |  Diperbarui: [tgl]  │
├─────────────────────────────────────────────────────────┤
│  Total Pemasukan: Rp XXX.XXX.XXX                          │
│  Total Pengeluaran: Rp XXX.XXX.XXX                        │
├─────────────────────────────────────────────────────────┤
│  [Grafik: Pemasukan vs Pengeluaran per Bulan]            │
├─────────────────────────────────────────────────────────┤
│  [Tabel: Riwayat Transaksi Terkini]                      │
│  Tanggal | Kategori | Jenis | Nominal | Keterangan        │
│ ─────────┼──────────┼──────┼─────────┼─────────────────│
│  28/12   | Donasi   | Masuk | 500.000 | Jumat Berkah     │
└─────────────────────────────────────────────────────────┘
```

## 3. Admin Cash Management (Tampilan Admin)

### Fitur Admin

| Fitur | Deskripsi |
|-------|-----------|
| Dashboard keuangan | Ringkasan saldo, pemasukan, pengeluaran |
| Input pemasukan | Mencatat transaksi pemasukan kas |
| Input pengeluaran | Mencatat transaksi pengeluaran kas |
| Edit transaksi | Mengubah data transaksi esistng |
| Hapus/batalkan transaksi | Menghapus atau membatalkan dengan audit trail |
| Kategori transaksi | Klasifikasi transaksi (donasi, infaq, operasional, dll.) |
| Tanggal transaksi | Tanggal terjadinya transaksi |
| Nominal transaksi | Jumlah uang yang terlibat |
| Deskripsi transaksi | Keterangan transaksi |
| Bukti transaksi | Upload bukti transaksi (foto, dll.) |
| Laporan keuangan | Laporan bulanan dan tahunan |
| Rekap bulanan/tahunan | Ringkasan per periode |
| Export laporan | Export ke PDF/Excel |

### Spesifikasi UI Admin

**Admin Cash Dashboard:**

```
┌─────────────────────────────────────────────────────────┐
│              DASHBOARD KEUANGAN ADMIN                   │
├─────────────────────────────────────────────────────────┤
│  Saldo: Rp XXX.XXX.XXX  |  Pemasukan: Rp XXX.XXX.XXX   │
│  Pengeluaran: Rp XXX.XXX.XXX                            │
├─────────────────────────────────────────────────────────┤
│  [+] Tambah Pemasukan    [+] Tambah Pengeluaran         │
├─────────────────────────────────────────────────────────┤
│  [Tabel: Semua Transaksi]                               │
│  [Aksi: Edit | Hapus | Detail | Bukti]                  │
├─────────────────────────────────────────────────────────┤
│  [Laporan Bulanan] [Laporan Tahunan] [Export]           │
└─────────────────────────────────────────────────────────┘
```

**Add Transaction Page:**

```
┌─────────────────────────────────────────────────────────┐
│              TAMBAH TRANSAKSI KAS                       │
├─────────────────────────────────────────────────────────┤
│  Jenis: [○ Pemasukan] [○ Pengeluaran]                  │
│  Tanggal: [____________]                                │
│  Kategori: [Donasi___]                                  │
│  Nominal: Rp [____________]                             │
│  Deskripsi: [________________________________________]  │
│  Bukti: [Upload file]                                   │
│                                                         │
│  [Simpan] [Batal]                                       │
└─────────────────────────────────────────────────────────┘
```

## 4. Business Logic — Aturan Bisnis

### Struktur Data Transaksi

Setiap transaksi kas harus memiliki field berikut:

| Field | Tipe | Deskripsi |
|-------|------|-----------|
| id | UUID / BigAutoField | Primary key |
| jenis_transaksi | Enum | `pemasukan` atau `pengeluaran` |
| nominal | Decimal | Jumlah uang (positif) |
| tanggal | Date | Tanggal transaksi |
| kategori | CharField | Kategori transaksi |
| deskripsi | TextField | Keterangan transaksi |
| admin_pencatat | ForeignKey | User yang mencatat |
| timestamp_pencatatan | DateTime | Waktu pencatatan |
| bukti_transaksi | FileField | File bukti (opsional) |

### Aturan Bisnis

1. **Saldo harus konsisten:** Setiap transaksi baru harus memperbarui saldo kas.
2. **Nominal harus positif:** Nilai nominal harus lebih besar dari nol.
3. **Tanggal tidak boleh di masa depan:** Tanggal transaksi tidak boleh lebih dari hari ini.
4. **Audit trail:** Setiap perubahan (create, update, delete) harus dicatat dengan admin yang melakukan dan waktu perubahan.
5. **Hapus dengan audit:** Penghapusan transaksi harus mencatat alasan dan admin yang menghapus (soft delete direkomendasikan).

### Perhitungan Saldo

```
Saldo Akhir = Saldo Awal + Σ(Pemasukan) - Σ(Pengeluaran)
```

Saldo dapat disimpan sebagai:
- Tabel terpisah `SaldoKas` dengan satu baris (seperti model `Profil`).
- Atau dihitung secara dinamis dari semua transaksi.

## 5. Security & Transparency — Keamanan dan Transparansi

### Hak Akses

| Role | Akses Publik | Akses Admin |
|------|-------------|-------------|
| Masyarakat Umum | Lihat saldo, riwayat, grafik | Tidak ada |
| Pengurus / Admin | Lihat semua | CRUD transaksi, laporan, export |

### Data yang Boleh Dipublikasikan

- Saldo kas terkini
- Total pemasukan dan pengeluaran per periode
- Riwayat transaksi (tanpa data sensitif admin)
- Grafik keuangan

### Data Internal (Tidak Dipublikasikan)

- Detail admin pencatat (nama lengkap, kontak)
- File bukti transaksi (jika sensitif)
- Catatan internal admin

### Audit Trail

Setiap transaksi harus mencatat:
- Siapa yang mencatat (admin)
- Kapan pencatatan dilakukan (timestamp)
- Apa yang berubah (before/after untuk update/delete)

### Validasi Transaksi

- Nominal harus valid (angka positif)
- Tanggal harus valid (tidak di masa depan)
- Kategori harus dipilih dari daftar yang tersedia

---

**Tanggal dokumentasi:** 29 Desember 2026  
**Versi:** 1.0.0  
**Status:** PROPOSED / TARGET STATE — Belum diimplementasikan