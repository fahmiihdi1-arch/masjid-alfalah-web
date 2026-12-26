from pathlib import Path

from django.core.files import File
from django.core.management.base import BaseCommand
from django.db import transaction

from portal.models import Agenda, Berita, Layanan, Pengurus, Profil, TautanTerkait
from portal.seed import data_riil

SEED_DIR = Path(__file__).resolve().parents[2] / "seed"


class Command(BaseCommand):
    help = "Mengisi database kosong dengan data riil dari portal/seed/data_riil.py."

    def add_arguments(self, parser):
        parser.add_argument(
            "--reset", action="store_true", help="Hapus data lama sebelum mengisi ulang."
        )

    @transaction.atomic
    def handle(self, *args, **opsi):
        if opsi["reset"]:
            for model in (Profil, Pengurus, Layanan, Berita, Agenda, TautanTerkait):
                model.objects.all().delete()
        elif Profil.objects.exists():
            self.stdout.write("Data sudah ada. Pakai --reset untuk mengisi ulang.")
            return

        self.buat(Profil, data_riil.PROFIL, "gambar_utama")
        for item in data_riil.PENGURUS:
            self.buat(Pengurus, item, "foto")
        for item in data_riil.LAYANAN:
            self.buat(Layanan, item, "gambar")
        for item in data_riil.BERITA:
            self.buat(Berita, item, "gambar")
        for item in data_riil.AGENDA:
            self.buat(Agenda, item)
        for item in data_riil.TAUTAN:
            self.buat(TautanTerkait, item)
        self.stdout.write(self.style.SUCCESS("seed_data selesai."))

    def buat(self, model, data, kolom_gambar=None):
        data = dict(data)
        nama_berkas = data.pop(kolom_gambar, None) if kolom_gambar else None
        objek = model(**data)
        if nama_berkas:
            jalur = SEED_DIR / "gambar" / nama_berkas
            if jalur.exists():
                with jalur.open("rb") as f:
                    getattr(objek, kolom_gambar).save(nama_berkas, File(f), save=False)
            else:
                self.stderr.write(self.style.WARNING(f"Gambar tidak ditemukan: {jalur}"))
        objek.save()
        return objek