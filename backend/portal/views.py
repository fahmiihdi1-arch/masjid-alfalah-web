from django.shortcuts import render
from django.http import Http404
from django.utils import timezone
from rest_framework import filters, mixins, viewsets
from rest_framework.decorators import action
from rest_framework.generics import RetrieveAPIView
from rest_framework.pagination import PageNumberPagination
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import (
    Agenda, Berita, Layanan, PesanMasuk,
    Pengurus, Profil, TautanTerkait,
    ProfilMasjid, BeritaSupabase, AgendaSupabase,
    ProgramSupabase, PesanJamaahSupabase,
)
from .permissions import IsStaffUser
from .serializers import (
    AgendaSerializer,
    BeritaDetailSerializer,
    BeritaKelolaSerializer,
    BeritaListSerializer,
    LayananSerializer,
    PengurusSerializer,
    PesanKelolaSerializer,
    PesanSerializer,
    ProfilSerializer,
    TautanSerializer,
    ProfilMasjidSerializer,
    BeritaSupabaseSerializer,
    AgendaSupabaseSerializer,
    ProgramSupabaseSerializer,
    PesanJamaahSupabaseSerializer,
)
from .throttles import PesanThrottle


# --- Publik (tanpa login, hanya baca kecuali kirim pesan) ----------------------
class ProfilView(RetrieveAPIView):
    """Profil organisasi: satu objek, bukan list."""

    queryset = Profil.objects.all()
    serializer_class = ProfilSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        profil = Profil.objects.first()
        if profil is None:
            raise Http404("Profil belum diisi.")
        return profil


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    lookup_field = "slug"


class BeritaPagination(PageNumberPagination):
    page_size = 6


class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    pagination_class = BeritaPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]
    lookup_field = "slug"

    def get_queryset(self):
        return Berita.objects.terbit()  # draf dan berita masa depan tidak tampil

    def get_serializer_class(self):
        return BeritaDetailSerializer if self.action == "retrieve" else BeritaListSerializer


class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AgendaSerializer

    def get_queryset(self):
        qs = Agenda.objects.all()
        waktu = self.request.query_params.get("waktu")
        sekarang = timezone.now()
        if waktu == "akan-datang":
            return qs.filter(waktu_mulai__gte=sekarang).order_by("waktu_mulai")
        if waktu == "selesai":
            return qs.filter(waktu_mulai__lt=sekarang).order_by("-waktu_mulai")
        return qs


class TautanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanSerializer


class PesanViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """Formulir kontak: hanya membuat pesan. Dibatasi throttling."""

    queryset = PesanMasuk.objects.none()
    serializer_class = PesanSerializer
    permission_classes = [AllowAny]
    throttle_classes = [PesanThrottle]
    # throttle_classes = [PesanThrottle]

# --- Kelola (khusus staf) ----------------------------------------------------
class BeritaKelolaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all()  # termasuk draf
    serializer_class = BeritaKelolaSerializer
    permission_classes = [IsStaffUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]  # unggah gambar
    lookup_field = "slug"  # <-- tambahkan baris ini  # unggah gambar

class AgendaKelolaViewSet(viewsets.ModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [IsStaffUser]


class PesanKelolaViewSet(
    mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet
):
    """Pesan masuk: hanya dibaca dan ditandai sudah dibaca (tidak bisa dibuat/diubah)."""

    queryset = PesanMasuk.objects.all()
    serializer_class = PesanKelolaSerializer
    permission_classes = [IsStaffUser]

    @action(detail=True, methods=["post"], url_path="tandai-dibaca")
    def tandai_dibaca(self, request, pk=None):
        pesan = self.get_object()
        pesan.sudah_dibaca = True
        pesan.save(update_fields=["sudah_dibaca"])
        return Response(self.get_serializer(pesan).data)
# Create your views here.


# ==========================================
# API SUPABASE - PUBLIK
# ==========================================

class ProfilMasjidSupabaseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ProfilMasjid.objects.all()
    serializer_class = ProfilMasjidSerializer
    permission_classes = [AllowAny]


class BeritaSupabaseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = BeritaSupabase.objects.all()
    serializer_class = BeritaSupabaseSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "ringkasan", "konten"]


class AgendaSupabaseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AgendaSupabase.objects.all()
    serializer_class = AgendaSupabaseSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["nama_agenda", "lokasi"]


class ProgramSupabaseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ProgramSupabase.objects.all()
    serializer_class = ProgramSupabaseSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["nama_program", "kategori", "deskripsi"]


# ==========================================
# PESAN JAMAAH - PUBLIK
# ==========================================

class PesanJamaahKelolaSupabaseViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    viewsets.GenericViewSet,
):
    queryset = PesanJamaahSupabase.objects.all()
    serializer_class = PesanJamaahSupabaseSerializer
    permission_classes = [IsStaffUser]
