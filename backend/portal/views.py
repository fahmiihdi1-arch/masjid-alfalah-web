import logging

from django.conf import settings
from django.db import connection
from django.http import Http404
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from drf_spectacular.utils import extend_schema
from rest_framework import filters, mixins, status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.generics import GenericAPIView, RetrieveAPIView
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Agenda, Berita, Layanan, PesanMasuk,
    Pengurus, Profil, TautanTerkait,
)
from .pagination import PortalPagination
from .permissions import IsStaffUser
from .serializers import (
    AgendaSerializer,
    BeritaDetailSerializer,
    BeritaKelolaSerializer,
    BeritaListSerializer,
    HealthResponseSerializer,
    LayananKelolaSerializer,
    LayananSerializer,
    LogoutSerializer,
    PengurusKelolaSerializer,
    PengurusSerializer,
    PesanKelolaSerializer,
    PesanSerializer,
    ProfilKelolaSerializer,
    ProfilSerializer,
    TautanSerializer,
    UserSerializer,
)
from .throttles import PesanThrottle

logger = logging.getLogger("portal")

CACHE_TTL = getattr(settings, "PUBLIC_API_CACHE_TTL", 60)


# --- Publik (tanpa login, hanya baca kecuali kirim pesan) ----------------------
@method_decorator(cache_page(CACHE_TTL), name="dispatch")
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


@method_decorator(cache_page(CACHE_TTL), name="dispatch")
class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]


@method_decorator(cache_page(CACHE_TTL), name="dispatch")
class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"


class BeritaPagination(PortalPagination):
    page_size = 6


@method_decorator(cache_page(CACHE_TTL), name="dispatch")
class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    pagination_class = BeritaPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]
    lookup_field = "slug"
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Berita.objects.terbit()  # draf dan berita masa depan tidak tampil

    def get_serializer_class(self):
        return BeritaDetailSerializer if self.action == "retrieve" else BeritaListSerializer


@method_decorator(cache_page(CACHE_TTL), name="dispatch")
class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = Agenda.objects.all()
        # Detail berdasarkan id selalu bisa diakses (termasuk agenda lampau),
        # kecuali filter ?waktu= diberikan secara eksplisit.
        if self.action == "retrieve" and "waktu" not in self.request.query_params:
            return qs
        # Default list: agenda yang akan datang. Gunakan ?waktu=semua untuk semua data.
        waktu = self.request.query_params.get("waktu") or "akan-datang"
        sekarang = timezone.now()
        if waktu == "semua":
            return qs
        if waktu == "selesai":
            return qs.filter(waktu_mulai__lt=sekarang).order_by("-waktu_mulai")
        return qs.filter(waktu_mulai__gte=sekarang).order_by("waktu_mulai")


@method_decorator(cache_page(CACHE_TTL), name="dispatch")
class TautanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanSerializer
    permission_classes = [AllowAny]


class PesanViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """Formulir kontak: hanya membuat pesan. Dibatasi throttling."""

    queryset = PesanMasuk.objects.none()
    serializer_class = PesanSerializer
    permission_classes = [AllowAny]
    throttle_classes = [PesanThrottle]


# --- Kelola (khusus staf) ------------------------------------------------------
class BeritaKelolaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all()  # termasuk draf
    serializer_class = BeritaKelolaSerializer
    permission_classes = [IsStaffUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]  # unggah gambar
    lookup_field = "slug"


class AgendaKelolaViewSet(viewsets.ModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [IsStaffUser]


class ProfilKelolaView(GenericAPIView):
    """Kelola satu-satunya objek profil (CRUD) khusus staf."""

    serializer_class = ProfilKelolaSerializer
    permission_classes = [IsStaffUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def _profil(self):
        profil = Profil.objects.first()
        if profil is None:
            raise Http404("Profil belum diisi.")
        return profil

    def get(self, request):
        return Response(self.get_serializer(self._profil()).data)

    def post(self, request):
        if Profil.objects.exists():
            return Response(
                {"detail": "Profil sudah ada. Gunakan PATCH atau PUT untuk mengubah."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def patch(self, request):
        serializer = self.get_serializer(
            self._profil(), data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def put(self, request):
        serializer = self.get_serializer(self._profil(), data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request):
        self._profil().delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class PengurusKelolaViewSet(viewsets.ModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusKelolaSerializer
    permission_classes = [IsStaffUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]


class LayananKelolaViewSet(viewsets.ModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananKelolaSerializer
    permission_classes = [IsStaffUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]


class TautanKelolaViewSet(viewsets.ModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanSerializer
    permission_classes = [IsStaffUser]


class PesanKelolaViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """Pesan masuk: dibaca, ditandai sudah dibaca, atau dihapus (tidak dibuat/diubah)."""

    queryset = PesanMasuk.objects.all()
    serializer_class = PesanKelolaSerializer
    permission_classes = [IsStaffUser]

    @action(detail=True, methods=["post"], url_path="tandai-dibaca")
    def tandai_dibaca(self, request, pk=None):
        pesan = self.get_object()
        PesanMasuk.objects.filter(pk=pesan.pk).update(sudah_dibaca=True)
        pesan.sudah_dibaca = True
        return Response(self.get_serializer(pesan).data)


# --- Autentikasi ---------------------------------------------------------------
class MeView(APIView):
    """Identitas pengguna yang sedang login."""

    permission_classes = [IsAuthenticated]

    @extend_schema(responses=UserSerializer, summary="Data pengguna yang login")
    def get(self, request):
        return Response(UserSerializer(request.user).data)


class LogoutView(APIView):
    """Blacklist refresh token milik pengguna yang sedang login."""

    permission_classes = [IsAuthenticated]

    @extend_schema(
        request=LogoutSerializer,
        responses={204: None, 400: None},
        summary="Logout dan blacklist refresh token",
    )
    def post(self, request):
        serializer = LogoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            token = RefreshToken(serializer.validated_data["refresh"])
            if str(token.payload.get("user_id")) != str(request.user.pk):
                return Response(
                    {"detail": "Refresh token bukan milik pengguna ini."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            token.blacklist()
        except TokenError:
            return Response(
                {"detail": "Refresh token tidak valid atau sudah kedaluwarsa."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return Response(status=status.HTTP_204_NO_CONTENT)


# --- Operasional ---------------------------------------------------------------
@extend_schema(
    responses={200: HealthResponseSerializer, 503: HealthResponseSerializer},
    summary="Healthcheck koneksi database",
)
@api_view(["GET"])
@permission_classes([AllowAny])
def healthcheck(request):
    """Dipakai Docker/load balancer untuk memastikan API dan database siap."""
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()
    except Exception:
        logger.exception("Healthcheck database gagal")
        return Response(
            {"status": "error", "database": "unavailable"},
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )
    return Response({"status": "ok", "database": "ok"})
