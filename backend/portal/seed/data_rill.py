"""DATA RIIL masjid. Ganti semua [ISI] dengan data nyata dari sumber resmi/pengurus.

Aturan pedoman: jangan mengarang data; jika tidak ada, tulis "belum tersedia".
Jangan memasang nomor HP pribadi, alamat rumah, atau foto yang wajahnya dapat
dikenali tanpa izin. Gambar berada di folder portal/seed/gambar/.
"""
from datetime import datetime
from zoneinfo import ZoneInfo

WIB = ZoneInfo("Asia/Jakarta")

PROFIL = {
    "nama": "[ISI] Nama resmi masjid",
    "nama_singkat": "[ISI] Nama singkat",
    "jenis": "aum_lainnya",
    "organisasi_induk": "[ISI] Contoh: PCM ... / PDM ...",
    "tagline": "[ISI] Tagline resmi, atau belum tersedia",
    "tentang": "[ISI] Tentang masjid.",
    "sejarah": "[ISI] Sejarah singkat. Pisahkan paragraf dengan baris baru.",
    "visi": "[ISI] Visi",
    "misi": "[ISI] Misi pertama\n[ISI] Misi kedua\n[ISI] Misi ketiga",
    "alamat": "[ISI] Alamat resmi masjid",
    "telepon": "[ISI] Telepon resmi sekretariat",
    "email": "",
    "jam_layanan": "[ISI] atau kosongkan",
    "gambar_utama": "hero.jpg",
    # Tiga angka penting, contoh: "Kapasitas jamaah" / "500"
    "angka_1_label": "[ISI] label", "angka_1_nilai": "[ISI] nilai",
    "angka_2_label": "[ISI] label", "angka_2_nilai": "[ISI] nilai",
    "angka_3_label": "[ISI] label", "angka_3_nilai": "[ISI] nilai",
}

PENGURUS = [
    {"nama": "[ISI]", "jabatan": "[ISI] Ketua", "periode": "[ISI] 2022–2027",
     "foto": "pengurus-ketua.jpg", "urutan": 1},
    # tambahkan pengurus lain
]

LAYANAN = [
    {"nama": "[ISI] Nama program", "ringkasan": "[ISI] Satu kalimat ringkasan",
     "deskripsi": "[ISI] Deskripsi lengkap", "gambar": "program-1.jpg", "urutan": 1},
    {"nama": "[ISI] Nama program", "ringkasan": "[ISI]", "deskripsi": "[ISI]",
     "gambar": "program-2.jpg", "urutan": 2},
    {"nama": "[ISI] Nama program", "ringkasan": "[ISI]", "deskripsi": "[ISI]",
     "gambar": "program-3.jpg", "urutan": 3},
]

BERITA = [  # minimal 7 berita agar pagination 6 per halaman terlihat
    {"judul": "[ISI] Judul berita", "ringkasan": "[ISI]", "isi": "[ISI]",
     "gambar": "berita-1.jpg", "status": "terbit",
     "tanggal_terbit": datetime(2026, 11, 20, 8, 0, tzinfo=WIB)},
    # tambahkan berita lain
]

AGENDA = [
    {"nama_kegiatan": "[ISI] Kegiatan", "waktu_mulai": datetime(2026, 12, 20, 19, 30, tzinfo=WIB),
     "tempat": "[ISI]", "keterangan": "[ISI]"},
    {"nama_kegiatan": "[ISI] Kegiatan yang sudah terlaksana",
     "waktu_mulai": datetime(2026, 11, 10, 19, 30, tzinfo=WIB),
     "tempat": "[ISI]", "keterangan": "[ISI]"},
]

TAUTAN = [
    {"nama": "PP Muhammadiyah", "url": "https://muhammadiyah.or.id", "urutan": 1},
    {"nama": "[ISI] Website PCM/PDM induk", "url": "https://[ISI]", "urutan": 2},
]