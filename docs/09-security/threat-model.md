# Threat Model — Model Ancaman

Dokumen ini mengidentifikasi ancaman potensi terhadap Website Profil Masjid Al-Falah Baluwarti berdasarkan implementasi aktual, menggunakan pendekatan yang mengacu pada OWASP Top 10 sebagai referensi konseptual.

## Daftar Ancaman

| ID | Ancaman | Deskripsi | Dampak | Skor Risiko | Mitigasi yang Ada | Status Mitigasi |
|----|---------|-----------|--------|-------------|-------------------|-----------------|
| T-01 | Token Churian | JWT access token dicuri dari sessionStorage atau melalui XSS | Admin dapat di-personifikasi | Tinggi | sessionStorage (hilang saat tab ditutup), masa berlaku 30 menit | Parsial |
| T-02 | Brute Force Login | Percobaan login berulang ke endpoint `/api/auth/token/` | Akun admin diretas | Tinggi | Tidak ada rate limiting pada login | BELUM |
| T-03 | Spam Kontak | Pengiriman pesan kontak berulang | Gangguan layanan, database penuh | Sedang | Throttling 100/jam pada `/api/pesan/` | Terimplementasi |
| T-04 | Akses Admin Tak Sah | User non-staff mencoba mengakses endpoint admin | Data admin bocor | Tinggi | `IsStaffUser` permission | Terimplementasi |
| T-05 | CSRF | Permintaan palsu dari situs lain | Tindakan tidak diinginkan atas akun admin | Tinggi | `CsrfViewMiddleware`, `CSRF_TRUSTED_ORIGINS` | Terimplementasi |
| T-06 | SQL Injection | Input berbahaya melalui parameter API | Data database dimanipulasi | Tinggi | Django ORM (parameterized query) | Terimplementasi |
| T-07 | XSS | Masukan berisi skrip berbahaya yang ditampilkan ke pengguna lain | Sesi admin dicuri, defacement | Sedang | Tidak ada sanitasi HTML eksplisit | BELUM |
| T-08 | File `.env` Terbuka | File environment dengan credential terkompromi | Database dan API key bocor | Tinggi | Tidak ada bukti `.env` di `.gitignore` | PERLU VERIFIKASI |
| T-09 | File Media Terbuka | Gambar di folder `media/` dapat diakses langsung | File internal terbuka untuk publik | Rendah | Django serve view (tidak ada autentikasi pada file media) | BELUM |
| T-10 | Informasi Sensitif di Log | Password atau token tertulis di log | Credential bocor | Sedang | Tidak ada konfigurasi log yang tercatat | BELUM |

## Matriks Risiko

```
Dampak Tinggi ────────────────────────────────────────
│  T-01    T-02    T-04    T-05    T-06    T-08    │
│                                                                    │
Dampak Sedang ─────────────────────────────────────────
│  T-03    T-07    T-10                                                      │
│                                                                    │
Dampak Rendah ─────────────────────────────────────────
│  T-09                                                                   │
└────────────────────────────────────────────────────────────
          Kemungkinan Rendah                    Kemungkinan Tinggi
```

## Prioritas Penanganan

| Prioritas | Ancaman | Tindakan |
|-----------|---------|----------|
| 1 | T-08 | Verifikasi `.gitignore` dan pastikan `.env` tidak di-commit |
| 2 | T-02 | Tambahkan rate limiting pada endpoint login |
| 3 | T-01 | Implementasi refresh token rotation, atau simpan token dengan lebih aman |
| 4 | T-07 | Tambahkan sanitasi output di frontend |
| 5 | T-09 | Batasi akses ke file media atau gunakan private storage |

## Asumsi

- Ancaman dianalisis berdasarkan source code yang tersedia, tanpa penetration testing.
- Tidak ada audit keamanan yang telah dilakukan terhadap aplikasi ini.

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0