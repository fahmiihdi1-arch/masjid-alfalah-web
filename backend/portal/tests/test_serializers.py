from types import SimpleNamespace

from django.contrib.auth import get_user_model
from django.test import TestCase, override_settings
from rest_framework import serializers

from portal.models import Profil
from portal.serializers import (
    BeritaKelolaSerializer,
    GambarAbsolutField,
    PesanSerializer,
    ProfilSerializer,
    UserSerializer,
)


class ProfilSerializerTests(TestCase):
    def test_misi_dipecah_per_baris_dan_angka_kosong_disaring(self):
        profil = Profil(
            nama="Masjid Al-Falah",
            nama_singkat="Al-Falah",
            tentang="t",
            alamat="a",
            misi="Misi pertama\n\n  Misi kedua  ",
            angka_1_label="Jamaah",
            angka_1_nilai="500",
            angka_2_label="",
            angka_2_nilai="",
        )
        data = ProfilSerializer(profil).data
        self.assertEqual(data["misi"], ["Misi pertama", "Misi kedua"])
        self.assertEqual(data["angka_penting"], [{"label": "Jamaah", "nilai": "500"}])
        self.assertIsNone(data["gambar_utama"])


class PesanSerializerTests(TestCase):
    def test_pesan_kurang_dari_20_karakter_ditolak(self):
        serializer = PesanSerializer(
            data={
                "nama": "Jamaah",
                "email": "jamaah@example.com",
                "subjek": "Tanya",
                "pesan": "terlalu pendek",
            }
        )
        self.assertFalse(serializer.is_valid())
        self.assertIn("pesan", serializer.errors)

    def test_pesan_valid_di_strip(self):
        isi = "Assalamualaikum, saya ingin bertanya tentang jadwal kajian."
        serializer = PesanSerializer(
            data={
                "nama": "Jamaah",
                "email": "jamaah@example.com",
                "subjek": "Tanya",
                "pesan": f"  {isi}  ",
            }
        )
        self.assertTrue(serializer.is_valid(), serializer.errors)
        self.assertEqual(serializer.validated_data["pesan"], isi)


class BeritaKelolaSerializerTests(TestCase):
    def test_judul_kurang_dari_5_karakter_ditolak(self):
        serializer = BeritaKelolaSerializer()
        with self.assertRaises(serializers.ValidationError) as ctx:
            serializer.validate_judul("abc")
        self.assertIn("minimal 5 karakter", str(ctx.exception))

    def test_judul_di_strip(self):
        serializer = BeritaKelolaSerializer()
        self.assertEqual(serializer.validate_judul("  Kajian Rutin  "), "Kajian Rutin")


class GambarAbsolutFieldTests(TestCase):
    @override_settings(PUBLIC_BASE_URL="https://masjid.example.com/")
    def test_public_base_url_trailing_slash_tidak_menghasilkan_slash_ganda(self):
        field = GambarAbsolutField()
        nilai = SimpleNamespace(url="/media/berita/foto.jpg")
        self.assertEqual(
            field.to_representation(nilai),
            "https://masjid.example.com/media/berita/foto.jpg",
        )

    def test_nilai_kosong_menjadi_null(self):
        self.assertIsNone(GambarAbsolutField().to_representation(None))


class UserSerializerTests(TestCase):
    def test_tidak_menyertakan_password(self):
        user = get_user_model().objects.create_user(
            username="pengurus",
            password="rahasia123",
            email="pengurus@example.com",
        )
        data = UserSerializer(user).data
        self.assertEqual(data["username"], "pengurus")
        self.assertEqual(data["email"], "pengurus@example.com")
        self.assertNotIn("password", data)
