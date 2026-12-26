from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.utils import timezone
from rest_framework.test import APITestCase

from .models import Berita, PesanMasuk, Profil

DATA_PESAN = {
    "nama": "Budi",
    "email": "budi@example.com",
    "subjek": "Tanya jadwal kajian",
    "pesan": "Assalamualaikum, mohon info jadwal kajian rutin pekan ini.",
}


class ApiTests(APITestCase):
    @classmethod
    def setUpTestData(cls):
        User = get_user_model()
        cls.staf = User.objects.create_user("staf", password="rahasia123", is_staff=True)
        cls.biasa = User.objects.create_user("biasa", password="rahasia123")
        Profil.objects.create(
            nama="Masjid Uji", nama_singkat="Uji", tentang="Tentang masjid uji", alamat="Jl. Uji 1"
        )
        cls.terbit = Berita.objects.create(
            judul="Berita Terbit", ringkasan="r", isi="isi", status="terbit"
        )
        cls.draf = Berita.objects.create(
            judul="Berita Draf", ringkasan="r", isi="isi", status="draf"
        )
        cls.depan = Berita.objects.create(
            judul="Berita Masa Depan",
            ringkasan="r",
            isi="isi",
            status="terbit",
            tanggal_terbit=timezone.now() + timedelta(days=7),
        )

    def setUp(self):
        cache.clear()  # reset hitungan throttling

    def header_token(self, username):
        respons = self.client.post(
            "/api/auth/token/", {"username": username, "password": "rahasia123"}, format="json"
        )
        return f"Bearer {respons.data['access']}"

    def test_semua_endpoint_publik_200(self):
        for url in ["profil", "pengurus", "layanan", "berita", "agenda", "tautan"]:
            with self.subTest(url=url):
                self.assertEqual(self.client.get(f"/api/{url}/").status_code, 200)

    def test_berita_draf_dan_masa_depan_tidak_muncul(self):
        daftar = self.client.get("/api/berita/").data["results"]
        self.assertEqual([b["judul"] for b in daftar], ["Berita Terbit"])
        self.assertEqual(self.client.get(f"/api/berita/{self.terbit.slug}/").status_code, 200)
        self.assertEqual(self.client.get(f"/api/berita/{self.draf.slug}/").status_code, 404)
        self.assertEqual(self.client.get(f"/api/berita/{self.depan.slug}/").status_code, 404)

    def test_pesan_valid_201_dan_tersimpan(self):
        respons = self.client.post("/api/pesan/", DATA_PESAN, format="json")
        self.assertEqual(respons.status_code, 201)
        self.assertEqual(PesanMasuk.objects.count(), 1)

    def test_pesan_tidak_valid_400(self):
        respons = self.client.post("/api/pesan/", {**DATA_PESAN, "pesan": "pendek"}, format="json")
        self.assertEqual(respons.status_code, 400)
        self.assertIn("pesan", respons.data)

    def test_kelola_tanpa_token_401(self):
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 401)

    def test_staf_bisa_buat_berita_nonstaf_403(self):
        data = {"judul": "Berita Baru Dari Staf", "ringkasan": "ringkas", "isi": "isi", "status": "draf"}
        self.client.credentials(HTTP_AUTHORIZATION=self.header_token("staf"))
        respons = self.client.post("/api/kelola/berita/", data)
        self.assertEqual(respons.status_code, 201)
        self.assertEqual(respons.data["slug"], "berita-baru-dari-staf")

        self.client.credentials(HTTP_AUTHORIZATION=self.header_token("biasa"))
        self.assertEqual(self.client.post("/api/kelola/berita/", data).status_code, 403)

    def test_throttling_pesan_429(self):
        for _ in range(5):
            self.assertEqual(self.client.post("/api/pesan/", DATA_PESAN, format="json").status_code, 201)
        self.assertEqual(self.client.post("/api/pesan/", DATA_PESAN, format="json").status_code, 429)