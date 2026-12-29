from django.core.exceptions import ValidationError
from django.test import TestCase

from portal.models import Berita, Layanan, Profil, buat_slug_unik


class SlugUnikTests(TestCase):
    def test_slug_dari_teks(self):
        self.assertEqual(buat_slug_unik(Berita, "Kajian Subuh"), "kajian-subuh")

    def test_slug_menambahkan_suffix_jika_sudah_dipakai(self):
        Berita.objects.create(
            judul="Kajian Subuh", slug="kajian-subuh", ringkasan="r", isi="i"
        )
        self.assertEqual(buat_slug_unik(Berita, "Kajian Subuh"), "kajian-subuh-2")

    def test_slug_menambah_suffix_berurutan(self):
        Berita.objects.create(
            judul="Kajian", slug="kajian", ringkasan="r", isi="i"
        )
        Berita.objects.create(
            judul="Kajian", slug="kajian-2", ringkasan="r", isi="i"
        )
        self.assertEqual(buat_slug_unik(Berita, "Kajian"), "kajian-3")

    def test_slug_mengabaikan_instance_sendiri(self):
        berita = Berita.objects.create(
            judul="Kajian", slug="kajian", ringkasan="r", isi="i"
        )
        self.assertEqual(buat_slug_unik(Berita, "Kajian", berita), "kajian")

    def test_teks_tanpa_huruf_menjadi_tanpa_judul(self):
        self.assertEqual(buat_slug_unik(Berita, "!!!"), "tanpa-judul")


class ModelDenganSlugTests(TestCase):
    def test_berita_membuat_slug_unik_saat_save(self):
        b1 = Berita.objects.create(judul="Kajian Rutin", ringkasan="r", isi="i")
        b2 = Berita.objects.create(judul="Kajian Rutin", ringkasan="r", isi="i")
        self.assertEqual(b1.slug, "kajian-rutin")
        self.assertEqual(b2.slug, "kajian-rutin-2")

    def test_layanan_membuat_slug_unik_saat_save(self):
        l1 = Layanan.objects.create(nama="Bakti Sosial", ringkasan="r", deskripsi="d")
        l2 = Layanan.objects.create(nama="Bakti Sosial", ringkasan="r", deskripsi="d")
        self.assertEqual(l1.slug, "bakti-sosial")
        self.assertEqual(l2.slug, "bakti-sosial-2")


class ProfilTests(TestCase):
    def test_hanya_boleh_satu_profil(self):
        Profil.objects.create(
            nama="Masjid Al-Falah",
            nama_singkat="Al-Falah",
            tentang="t",
            alamat="a",
        )
        with self.assertRaises(ValidationError):
            Profil.objects.create(
                nama="Masjid Lain",
                nama_singkat="Lain",
                tentang="t",
                alamat="a",
            )
