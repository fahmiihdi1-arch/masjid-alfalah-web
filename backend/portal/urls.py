from django.urls import path
from rest_framework.routers import DefaultRouter

from . import api_ibadah, views

router = DefaultRouter()
router.register("pengurus", views.PengurusViewSet, basename="pengurus")
router.register("layanan", views.LayananViewSet, basename="layanan")
router.register("berita", views.BeritaViewSet, basename="berita")
router.register("agenda", views.AgendaViewSet, basename="agenda")
router.register("tautan", views.TautanViewSet, basename="tautan")
router.register("pesan", views.PesanViewSet, basename="pesan")

router.register("kelola/berita", views.BeritaKelolaViewSet, basename="kelola-berita")
router.register("kelola/agenda", views.AgendaKelolaViewSet, basename="kelola-agenda")
router.register("kelola/pengurus", views.PengurusKelolaViewSet, basename="kelola-pengurus")
router.register("kelola/layanan", views.LayananKelolaViewSet, basename="kelola-layanan")
router.register("kelola/tautan", views.TautanKelolaViewSet, basename="kelola-tautan")
router.register("kelola/pesan", views.PesanKelolaViewSet, basename="kelola-pesan")

urlpatterns = [
    path("profil/", views.ProfilView.as_view(), name="profil"),
    path("kelola/profil/", views.ProfilKelolaView.as_view(), name="kelola-profil"),
    *router.urls,
    path("whatsapp/", api_ibadah.whatsapp_api, name="api-whatsapp"),
    path("jadwal-shalat/", api_ibadah.jadwal_shalat_api, name="api-jadwal-shalat"),
    path("khgt/", api_ibadah.khgt_api, name="api-khgt"),
]
