# Risk Register — Register Risiko

Dokumen ini mencantumkan risiko yang terkait dengan Website Profil Masjid Al-Falah Baluwarti dan strategi mitigasinya.

## Daftar Risiko

| ID | Risiko | Deskripsi | Dampak | Probabilitas | Skor Risiko | Mitigasi | Pemilik |
|----|--------|-----------|--------|--------------|-------------|----------|---------|
| RK-01 | Database Supabase tidak terjangkau | Koneksi ke database Supabase terputus | Tinggi | Sedang | Tinggi | Siapkan backup database lokal, monitoring koneksi | Tim Pengembang |
| RK-02 | API eksternal jadwal shalat gagal | API KHGT atau jadwal shalat tidak respons | Sedang | Sedang | Sedang | Fallback perhitungan lokal sudah diimplementasikan | Tim Pengembang |
| RK-03 | `.env` dengan credential di-commit | File environment dengan secret ter-commit ke git | Tinggi | Rendah | Tinggi | Verifikasi `.gitignore`, gunakan secret management produksi | Tim Pengembang |
| RK-04 | Token admin dicuri | JWT access token dicuri melalui XSS atau session hijacking | Tinggi | Sedang | Tinggi | sessionStorage, masa berlaku singkat (30 menit) | Tim Pengembang |
| RK-05 | Tidak ada pengujian otomatis | Belum ada suit pengujian, risiko regresi saat perubahan | Sedang | Tinggi | Tinggi | Tulis unit test dan integration test | Tim Pengembang |
| RK-06 | File media tidak terlindungi | Gambar di folder `media/` dapat diakses langsung tanpa autentikasi | Rendah | Tinggi | Sedang | Gunakan private storage atau batasi akses | Tim Pengembang |
| RK-07 | Hardcoded path di `wsgi.py` | Path `/home/alfalah/...` dapat menyebabkan error di produksi | Sedang | Rendah | Rendah | Gunakan environment variable atau path relatif | Tim Pengembang |
| RK-08 | Tidak ada rate limiting login | Endpoint login rentan terhadap brute force | Tinggi | Sedang | Tinggi | Tambah throttling pada endpoint login | Tim Pengembang |
| RK-09 | Data sensitif di log | Password atau token tertulis ke log aplikasi | Sedang | Rendah | Sedang | Konfigurasi logging yang aman, jangan log sensitif | Tim Pengembang |
| RK-10 | Tidak ada audit log | Tidak ada catatan siapa yang mengubah data | Sedang | Tinggi | Sedang | Implementasi audit log untuk transaksi penting | Tim Pengembang |

## Matriks Risiko

```
Dampak Tinggi ────────────────────────────────────────
│  RK-01    RK-03    RK-04    RK-08                  │
│                                                                    │
Dampak Sedang ─────────────────────────────────────────
│  RK-02    RK-05    RK-06    RK-09    RK-10          │
│                                                                    │
Dampak Rendah ─────────────────────────────────────────
│  RK-07                                                                   │
└────────────────────────────────────────────────────────────
          Probabilitas Rendah                    Probabilitas Tinggi
```

## Prioritas Penanganan Risiko

| Prioritas | Risiko | Tindakan Segera |
|-----------|--------|-----------------|
| 1 | RK-03 | Verifikasi `.gitignore` dan pastikan `.env` tidak di-commit |
| 2 | RK-04 | Pastikan sessionStorage digunakan, perhatikan XSS |
| 3 | RK-08 | Tambah rate limiting pada endpoint login |
| 4 | RK-01 | Siapkan backup database dan monitoring |
| 5 | RK-05 | Mulai menulis pengujian otomatis |

## Strategi Mitigasi Umum

1. **Backup rutin:** Lakukan backup database dan file media secara harian.
2. **Monitoring:** Aktifkan pemantauan uptime dan error logging.
3. **Code review:** Lakukan code review untuk setiap perubahan kode.
4. **Security audit:** Lakukan audit keamanan secara berkala.
5. **Dokumentasi:** Pertahankan dokumentasi teknis yang up-to-date.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0