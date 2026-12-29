from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import override_settings
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from portal.models import (
    Agenda, Berita, Layanan, PesanMasuk, Pengurus, Profil, TautanTerkait,
)

User = get_user_model()


class BaseApiTests(APITestCase):
    def setUp(self):
        cache.clear()

    def buat_profil(self):
        return Profil.objects.create(
            nama="Masjid Al-Falah",
            nama_singkat="Al-Falah",
            tentang="Masjid",
            alamat="Baluwarti",
        )

    def buat_berita(self, judul, slug, status_berita, selisih_hari):
        return Berita.objects.create(
            judul=judul,
            slug=slug,
            ringkasan="Ringkasan",
            isi="Isi berita",
            status=status_berita,
            tanggal_terbit=timezone.now() + timedelta(days=selisih_hari),
        )


class EndpointPublikTests(BaseApiTests):
    def test_profil_publik_bisa_diakses_tanpa_login(self):
        self.buat_profil()
        response = self.client.get("/api/profil/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["nama"], "Masjid Al-Falah")

    def test_profil_404_jika_belum_diisi(self):
        response = self.client.get("/api/profil/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_daftar_publik_tanpa_login(self):
        Pengurus.objects.create(nama="Ahmad", jabatan="Ketua", periode="2022-2027")
        Layanan.objects.create(nama="Kajian", ringkasan="r", deskripsi="d")
        TautanTerkait.objects.create(nama="Situs", url="https://example.com")
        for path in ("/api/pengurus/", "/api/layanan/", "/api/tautan/"):
            response = self.client.get(path)
            self.assertEqual(response.status_code, status.HTTP_200_OK, path)

    def test_berita_hanya_menampilkan_terbit_dan_sudah_lewat(self):
        self.buat_berita("Draf", "draf", Berita.Status.DRAF, -1)
        self.buat_berita("Terbit Lalu", "terbit-lalu", Berita.Status.TERBIT, -1)
        self.buat_berita("Terbit Nanti", "terbit-nanti", Berita.Status.TERBIT, 2)

        response = self.client.get("/api/berita/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        judul = [item["judul"] for item in response.data["results"]]
        self.assertEqual(judul, ["Terbit Lalu"])

        self.assertEqual(
            self.client.get("/api/berita/terbit-lalu/").status_code,
            status.HTTP_200_OK,
        )
        self.assertEqual(
            self.client.get("/api/berita/draf/").status_code,
            status.HTTP_404_NOT_FOUND,
        )
        self.assertEqual(
            self.client.get("/api/berita/terbit-nanti/").status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_agenda_default_hanya_yang_akan_datang(self):
        sekarang = timezone.now()
        lewat = Agenda.objects.create(
            nama_kegiatan="Sudah Lewat", waktu_mulai=sekarang - timedelta(days=1),
            tempat="Masjid",
        )
        Agenda.objects.create(
            nama_kegiatan="Akan Datang", waktu_mulai=sekarang + timedelta(days=1),
            tempat="Masjid",
        )

        response = self.client.get("/api/agenda/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        nama = [item["nama_kegiatan"] for item in response.data["results"]]
        self.assertEqual(nama, ["Akan Datang"])

        semua = self.client.get("/api/agenda/?waktu=semua")
        self.assertEqual(len(semua.data["results"]), 2)

        selesai = self.client.get("/api/agenda/?waktu=selesai")
        nama_selesai = [item["nama_kegiatan"] for item in selesai.data["results"]]
        self.assertEqual(nama_selesai, ["Sudah Lewat"])

        # Detail agenda lampau tetap bisa dibuka lewat id.
        detail = self.client.get(f"/api/agenda/{lewat.pk}/")
        self.assertEqual(detail.status_code, status.HTTP_200_OK)
        self.assertEqual(detail.data["nama_kegiatan"], "Sudah Lewat")

    def test_pesan_publik_bisa_dikirim(self):
        payload = {
            "nama": "Jamaah",
            "email": "jamaah@example.com",
            "subjek": "Tanya kajian",
            "pesan": "Assalamualaikum, kapan jadwal kajian rutin di masjid?",
        }
        response = self.client.post("/api/pesan/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(PesanMasuk.objects.count(), 1)

    def test_pesan_terlalu_pendek_ditolak(self):
        payload = {
            "nama": "Jamaah",
            "email": "jamaah@example.com",
            "subjek": "Tanya",
            "pesan": "pendek",
        }
        response = self.client.post("/api/pesan/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_daftar_publik_mendukung_page_size(self):
        for i in range(3):
            Layanan.objects.create(
                nama=f"Layanan {i}", ringkasan="r", deskripsi="d"
            )
        response = self.client.get("/api/layanan/?page_size=2")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 3)
        self.assertEqual(len(response.data["results"]), 2)
        self.assertIsNotNone(response.data["next"])

    def test_whatsapp_publik(self):
        response = self.client.get("/api/whatsapp/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["nomor"], "6281234567890")
        self.assertTrue(response.data["wa_url"].startswith("https://wa.me/"))

    def test_jadwal_shalat_valid(self):
        response = self.client.get("/api/jadwal-shalat/?tanggal=2026-12-29")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["tanggal"], "2026-12-29")
        self.assertIn("subuh", response.data["jadwal"])
        self.assertIn("maghrib", response.data["jadwal"])

    def test_jadwal_shalat_menolak_parameter_tidak_valid(self):
        kasus = [
            "?tanggal=29-12-2026",
            "?lintang=abc",
            "?lintang=95",
            "?bujur=999",
            "?zona=7.5",
            "?zona=99",
        ]
        for qs in kasus:
            response = self.client.get(f"/api/jadwal-shalat/{qs}")
            self.assertEqual(
                response.status_code, status.HTTP_400_BAD_REQUEST, qs
            )
            self.assertIn("detail", response.data)

    def test_khgt_valid_dan_tanggal_tidak_valid(self):
        response = self.client.get("/api/khgt/?tanggal=2026-12-29")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("tanggal_hijriyah", response.data)
        self.assertIn("bulan_hijriyah", response.data["detail"])

        gagal = self.client.get("/api/khgt/?tanggal=bukan-tanggal")
        self.assertEqual(gagal.status_code, status.HTTP_400_BAD_REQUEST)

    @override_settings(CORS_ALLOWED_ORIGINS=["http://localhost:3000"])
    def test_cors_mengizinkan_origin_frontend(self):
        response = self.client.get(
            "/api/whatsapp/", HTTP_ORIGIN="http://localhost:3000"
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            response["Access-Control-Allow-Origin"], "http://localhost:3000"
        )

    def test_schema_openapi_memuat_semua_endpoint(self):
        response = self.client.get(
            "/api/schema/", HTTP_ACCEPT="application/json"
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        paths = response.json()["paths"]
        for path in (
            "/api/auth/token/",
            "/api/auth/token/refresh/",
            "/api/auth/me/",
            "/api/auth/logout/",
            "/api/profil/",
            "/api/whatsapp/",
            "/api/jadwal-shalat/",
            "/api/khgt/",
            "/health/",
        ):
            self.assertIn(path, paths)

    def test_healthcheck(self):
        response = self.client.get("/health/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "ok")
        self.assertEqual(response.data["database"], "ok")

    def test_respons_profil_dicache(self):
        self.buat_profil()
        self.assertEqual(self.client.get("/api/profil/").status_code, status.HTTP_200_OK)

        Profil.objects.all().delete()
        # Masih dari cache sebelum TTL habis
        self.assertEqual(self.client.get("/api/profil/").status_code, status.HTTP_200_OK)

        cache.clear()
        self.assertEqual(self.client.get("/api/profil/").status_code, status.HTTP_404_NOT_FOUND)


class AuthTests(BaseApiTests):
    def setUp(self):
        super().setUp()
        self.staf = User.objects.create_user(
            username="staf",
            email="staf@example.com",
            password="rahasia123",
            is_staff=True,
        )

    def login(self):
        return self.client.post(
            "/api/auth/token/",
            {"username": "staf", "password": "rahasia123"},
            format="json",
        )

    def test_me_butuh_login_dan_mengembalikan_identitas(self):
        self.assertEqual(
            self.client.get("/api/auth/me/").status_code,
            status.HTTP_401_UNAUTHORIZED,
        )
        tokens = self.login().data
        response = self.client.get(
            "/api/auth/me/",
            HTTP_AUTHORIZATION=f"Bearer {tokens['access']}",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["username"], "staf")
        self.assertTrue(response.data["is_staff"])
        self.assertNotIn("password", response.data)

    def test_login_dan_refresh_merotasi_token(self):
        login = self.login()
        self.assertEqual(login.status_code, status.HTTP_200_OK)
        self.assertIn("access", login.data)
        self.assertIn("refresh", login.data)

        refresh = self.client.post(
            "/api/auth/token/refresh/",
            {"refresh": login.data["refresh"]},
            format="json",
        )
        self.assertEqual(refresh.status_code, status.HTTP_200_OK)
        self.assertIn("access", refresh.data)
        self.assertIn("refresh", refresh.data)

    def test_logout_blacklist_refresh_token(self):
        tokens = self.login().data
        response = self.client.post(
            "/api/auth/logout/",
            {"refresh": tokens["refresh"]},
            format="json",
            HTTP_AUTHORIZATION=f"Bearer {tokens['access']}",
        )
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

        refresh = self.client.post(
            "/api/auth/token/refresh/",
            {"refresh": tokens["refresh"]},
            format="json",
        )
        self.assertEqual(refresh.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_logout_dengan_refresh_tidak_valid(self):
        tokens = self.login().data
        response = self.client.post(
            "/api/auth/logout/",
            {"refresh": "token-palsu"},
            format="json",
            HTTP_AUTHORIZATION=f"Bearer {tokens['access']}",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("detail", response.data)


class EndpointKelolaTests(BaseApiTests):
    def setUp(self):
        super().setUp()
        self.staf = User.objects.create_user(
            username="staf", password="rahasia123", is_staff=True
        )
        self.biasa = User.objects.create_user(
            username="biasa", password="rahasia123", is_staff=False
        )

    def test_kelola_butuh_login_staf(self):
        url = "/api/kelola/pesan/"
        self.assertEqual(self.client.get(url).status_code, status.HTTP_401_UNAUTHORIZED)

        self.client.force_authenticate(user=self.biasa)
        self.assertEqual(self.client.get(url).status_code, status.HTTP_403_FORBIDDEN)

        self.client.force_authenticate(user=self.staf)
        self.assertEqual(self.client.get(url).status_code, status.HTTP_200_OK)

    def test_tandai_dibaca_mengubah_status(self):
        pesan = PesanMasuk.objects.create(
            nama="Jamaah", email="j@example.com", subjek="Tanya", pesan="Isi pesan"
        )
        self.client.force_authenticate(user=self.staf)
        response = self.client.post(f"/api/kelola/pesan/{pesan.pk}/tandai-dibaca/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["sudah_dibaca"])
        pesan.refresh_from_db()
        self.assertTrue(pesan.sudah_dibaca)

    def test_kelola_berita_membuat_slug_unik(self):
        self.client.force_authenticate(user=self.staf)
        payload = {
            "judul": "Kajian Rutin",
            "ringkasan": "Ringkasan",
            "isi": "Isi berita",
        }
        pertama = self.client.post("/api/kelola/berita/", payload, format="json")
        kedua = self.client.post("/api/kelola/berita/", payload, format="json")
        self.assertEqual(pertama.status_code, status.HTTP_201_CREATED)
        self.assertEqual(kedua.status_code, status.HTTP_201_CREATED)
        self.assertEqual(pertama.data["slug"], "kajian-rutin")
        self.assertEqual(kedua.data["slug"], "kajian-rutin-2")

    def test_semua_endpoint_kelola_butuh_staf(self):
        endpoints = [
            ("get", "/api/kelola/profil/"),
            ("get", "/api/kelola/pengurus/"),
            ("get", "/api/kelola/layanan/"),
            ("get", "/api/kelola/tautan/"),
            ("get", "/api/kelola/berita/"),
            ("get", "/api/kelola/agenda/"),
            ("get", "/api/kelola/pesan/"),
        ]
        for method, url in endpoints:
            self.client.force_authenticate(user=None)
            self.assertEqual(
                getattr(self.client, method)(url).status_code,
                status.HTTP_401_UNAUTHORIZED,
                url,
            )
            self.client.force_authenticate(user=self.biasa)
            self.assertEqual(
                getattr(self.client, method)(url).status_code,
                status.HTTP_403_FORBIDDEN,
                url,
            )
            self.client.force_authenticate(user=self.staf)
            self.assertIn(
                getattr(self.client, method)(url).status_code,
                (status.HTTP_200_OK, status.HTTP_404_NOT_FOUND),
                url,
            )

    def test_kelola_profil_crud(self):
        self.client.force_authenticate(user=self.staf)
        self.assertEqual(
            self.client.get("/api/kelola/profil/").status_code,
            status.HTTP_404_NOT_FOUND,
        )
        payload = {
            "nama": "Masjid Al-Falah",
            "nama_singkat": "Al-Falah",
            "tentang": "Masjid",
            "alamat": "Baluwarti",
            "misi": "Misi satu\nMisi dua",
            "angka_1_label": "Jamaah",
            "angka_1_nilai": "500",
        }
        dibuat = self.client.post("/api/kelola/profil/", payload, format="json")
        self.assertEqual(dibuat.status_code, status.HTTP_201_CREATED)
        self.assertEqual(dibuat.data["misi"], "Misi satu\nMisi dua")
        # Hanya boleh satu baris profil.
        self.assertEqual(
            self.client.post("/api/kelola/profil/", payload, format="json").status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        diubah = self.client.patch(
            "/api/kelola/profil/", {"tagline": "Tagline baru"}, format="json"
        )
        self.assertEqual(diubah.status_code, status.HTTP_200_OK)
        self.assertEqual(diubah.data["tagline"], "Tagline baru")
        self.assertEqual(
            self.client.delete("/api/kelola/profil/").status_code,
            status.HTTP_204_NO_CONTENT,
        )
        self.assertFalse(Profil.objects.exists())

    def test_kelola_pengurus_crud(self):
        self.client.force_authenticate(user=self.staf)
        payload = {
            "nama": "Ahmad",
            "jabatan": "Ketua",
            "periode": "2022-2027",
            "urutan": 1,
        }
        dibuat = self.client.post("/api/kelola/pengurus/", payload, format="json")
        self.assertEqual(dibuat.status_code, status.HTTP_201_CREATED)
        pk = dibuat.data["id"]
        diubah = self.client.patch(
            f"/api/kelola/pengurus/{pk}/", {"jabatan": "Ketua Umum"}, format="json"
        )
        self.assertEqual(diubah.status_code, status.HTTP_200_OK)
        self.assertEqual(diubah.data["jabatan"], "Ketua Umum")
        daftar = self.client.get("/api/kelola/pengurus/")
        self.assertEqual(daftar.data["count"], 1)
        self.assertEqual(
            self.client.delete(f"/api/kelola/pengurus/{pk}/").status_code,
            status.HTTP_204_NO_CONTENT,
        )

    def test_kelola_layanan_crud_dan_slug_otomatis(self):
        self.client.force_authenticate(user=self.staf)
        payload = {
            "nama": "Kajian Rutin",
            "ringkasan": "Ringkasan",
            "deskripsi": "Deskripsi",
            "urutan": 2,
        }
        dibuat = self.client.post("/api/kelola/layanan/", payload, format="json")
        self.assertEqual(dibuat.status_code, status.HTTP_201_CREATED)
        self.assertEqual(dibuat.data["slug"], "kajian-rutin")
        pk = dibuat.data["id"]
        diubah = self.client.patch(
            f"/api/kelola/layanan/{pk}/", {"ringkasan": "Baru"}, format="json"
        )
        self.assertEqual(diubah.status_code, status.HTTP_200_OK)
        self.assertEqual(
            self.client.delete(f"/api/kelola/layanan/{pk}/").status_code,
            status.HTTP_204_NO_CONTENT,
        )

    def test_kelola_tautan_crud(self):
        self.client.force_authenticate(user=self.staf)
        dibuat = self.client.post(
            "/api/kelola/tautan/",
            {"nama": "Situs", "url": "https://example.com", "urutan": 1},
            format="json",
        )
        self.assertEqual(dibuat.status_code, status.HTTP_201_CREATED)
        pk = dibuat.data["id"]
        diubah = self.client.patch(
            f"/api/kelola/tautan/{pk}/", {"nama": "Situs Baru"}, format="json"
        )
        self.assertEqual(diubah.status_code, status.HTTP_200_OK)
        self.assertEqual(
            self.client.delete(f"/api/kelola/tautan/{pk}/").status_code,
            status.HTTP_204_NO_CONTENT,
        )

    def test_kelola_pesan_bisa_dihapus(self):
        pesan = PesanMasuk.objects.create(
            nama="Jamaah", email="j@example.com", subjek="Tanya", pesan="Isi pesan"
        )
        self.client.force_authenticate(user=self.staf)
        self.assertEqual(
            self.client.delete(f"/api/kelola/pesan/{pesan.pk}/").status_code,
            status.HTTP_204_NO_CONTENT,
        )
        self.assertFalse(PesanMasuk.objects.filter(pk=pesan.pk).exists())
