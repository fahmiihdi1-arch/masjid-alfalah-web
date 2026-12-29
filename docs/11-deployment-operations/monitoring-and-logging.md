# Monitoring and Logging — Pemantauan dan Pencatatan

Dokumen ini menjelaskan strategi pemantauan dan pencatatan log untuk Website Profil Masjid Al-Falah Baluwarti.

## Status Saat Ini

Berdasarkan audit repository, **belum ada sistem monitoring dan logging formal** yang diimplementasikan. Berikut adalah kondisi saat ini:

| Aspek | Kondisi Saat Ini | Keterangan |
|-------|------------------|------------|
| Error Logging | Django default (console) | Error ditampilkan di console development |
| Access Logging | Tidak ada | Tidak ada catatan akses HTTP |
| Uptime Monitoring | Tidak ada | Tidak ada pemantauan ketersediaan |
| Performance Monitoring | Tidak ada | Tidak ada pengujian waktu respons |
| Database Monitoring | Tidak ada | Tidak ada pemantauan database |

## Logging Django (Default)

Django mencetak log ke console saat development:

```
[28/Dec/2026 23:41:02] "GET /api/ HTTP/1.1" 200 739
```

Untuk produksi, disarankan untuk mengonfigurasi `LOGGING` di `config/settings.py`.

## Rekomendasi Monitoring (Target State)

### 1. Uptime Monitoring

| Alat | Deskripsi |
|------|-----------|
| UptimeRobot | Pemantauan uptime gratis |
| StatusPage | Halaman status publik |
| Pingdom | Pemantauan ketersediaan |

Endpoint yang dipantau:
- `https://domain.com/api/` — Health check backend
- `https://domain.com/` — Health check frontend

### 2. Error Logging

Konfigurasi `LOGGING` di `config/settings.py` (contoh):

```python
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'ERROR',
            'class': 'logging.FileHandler',
            'filename': '/var/log/masjid-alfalah/error.log',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file'],
            'level': 'ERROR',
            'propagate': True,
        },
    },
}
```

### 3. Access Logging

Aktifkan access logging di web server (Nginx/Apache) atau Gunicorn untuk mencatat semua request HTTP.

### 4. Performance Monitoring

| Metrik | Alat | Target |
|--------|------|--------|
| Waktu respons halaman | Lighthouse / Chrome DevTools | < 3 detik |
| Waktu respons API | Backend logging / APM | < 2 detik |
| Uptime | UptimeRobot | > 99% |
| Error rate | Error logging | < 1% |

## Log yang Harus Dicatat

| Jenis Log | Deskripsi |
|-----------|-----------|
| Error aplikasi | Exception dan error Django |
| Akses admin | Login, logout, dan aktivitas admin |
| Error API | Endpoint yang mengembalikan 4xx/5xx |
| Database error | Kesalahan koneksi atau query database |
| Integrasi eksternal | Gagal panggil API KHGT / Jadwal Shalat |

## Rekomendasi Alat (Open Source / Gratis)

| Kebutuhan | Alat yang Disarankan |
|-----------|----------------------|
| Error Tracking | Sentry (versi gratis) |
| Uptime Monitoring | UptimeRobot |
| Log Aggregation | ELK Stack (Elasticsearch, Logstash, Kibana) atau Grafana Loki |
| Performance | Lighthouse CI |
| Uptime Status Page | Cachet atau StatusPage |

---

**Tanggal pembuatan:** 29 Desember 2026  
**Versi:** 1.0.0