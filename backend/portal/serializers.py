from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import (
    Agenda, Berita, Layanan, PesanMasuk, Pengurus,
    Profil, TautanTerkait,
)


class GambarAbsolutField(serializers.ImageField):
    """Mengembalikan URL gambar absolut yang bisa langsung dipakai frontend."""

    def to_representation(self, value):
        if not value:
            return None
        url = value.url
        if url.startswith("http"):  # object storage sudah memberi URL penuh
            return url
        if settings.PUBLIC_BASE_URL:
            return f"{settings.PUBLIC_BASE_URL.rstrip('/')}{url}"
        request = self.context.get("request")
        return request.build_absolute_uri(url) if request else url


class ProfilSerializer(serializers.ModelSerializer):
    gambar_utama = GambarAbsolutField(read_only=True)
    jenis_label = serializers.CharField(source="get_jenis_display", read_only=True)
    misi = serializers.SerializerMethodField()
    angka_penting = serializers.SerializerMethodField()

    class Meta:
        model = Profil
        fields = [
            "nama", "nama_singkat", "jenis", "jenis_label", "organisasi_induk",
            "tagline", "tentang", "sejarah", "visi", "misi", "alamat", "telepon",
            "email", "jam_layanan", "gambar_utama", "angka_penting",
        ]

    def get_misi(self, obj) -> list[str]:
        return [baris.strip() for baris in obj.misi.splitlines() if baris.strip()]

    def get_angka_penting(self, obj) -> list[dict]:
        angka = [
            {"label": obj.angka_1_label, "nilai": obj.angka_1_nilai},
            {"label": obj.angka_2_label, "nilai": obj.angka_2_nilai},
            {"label": obj.angka_3_label, "nilai": obj.angka_3_nilai},
        ]
        return [a for a in angka if a["label"] and a["nilai"]]


class ProfilKelolaSerializer(serializers.ModelSerializer):
    """Untuk dashboard pengurus: baca/tulis seluruh data profil."""

    gambar_utama = GambarAbsolutField(required=False, allow_null=True)
    jenis_label = serializers.CharField(source="get_jenis_display", read_only=True)

    class Meta:
        model = Profil
        fields = [
            "nama", "nama_singkat", "jenis", "jenis_label", "organisasi_induk",
            "tagline", "tentang", "sejarah", "visi", "misi", "alamat", "telepon",
            "email", "jam_layanan", "gambar_utama", "angka_1_label",
            "angka_1_nilai", "angka_2_label", "angka_2_nilai", "angka_3_label",
            "angka_3_nilai",
        ]


class PengurusSerializer(serializers.ModelSerializer):
    foto = GambarAbsolutField(read_only=True)

    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class PengurusKelolaSerializer(serializers.ModelSerializer):
    """Untuk dashboard pengurus: bisa unggah/ganti foto pengurus."""

    foto = GambarAbsolutField(required=False, allow_null=True)

    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class LayananSerializer(serializers.ModelSerializer):
    gambar = GambarAbsolutField(read_only=True)

    class Meta:
        model = Layanan
        fields = ["id", "nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan"]


class LayananKelolaSerializer(serializers.ModelSerializer):
    """Untuk dashboard pengurus: bisa unggah/ganti gambar layanan."""

    gambar = GambarAbsolutField(required=False, allow_null=True)

    class Meta:
        model = Layanan
        fields = ["id", "nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan"]
        read_only_fields = ["slug"]


class BeritaListSerializer(serializers.ModelSerializer):
    gambar = GambarAbsolutField(read_only=True)

    class Meta:
        model = Berita
        fields = ["id", "judul", "slug", "ringkasan", "gambar", "tanggal_terbit"]


class BeritaDetailSerializer(BeritaListSerializer):
    class Meta(BeritaListSerializer.Meta):
        fields = BeritaListSerializer.Meta.fields + ["isi"]


class BeritaKelolaSerializer(serializers.ModelSerializer):
    """Untuk dashboard pengurus: bisa membuat/mengubah, termasuk unggah gambar."""

    gambar = GambarAbsolutField(required=False, allow_null=True)

    class Meta:
        model = Berita
        fields = ["id", "judul", "slug", "ringkasan", "isi", "gambar", "tanggal_terbit", "status"]
        read_only_fields = ["slug"]

    def validate_judul(self, nilai):
        nilai = nilai.strip()
        if len(nilai) < 5:
            raise serializers.ValidationError("Judul minimal 5 karakter.")
        return nilai


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ["id", "nama_kegiatan", "waktu_mulai", "tempat", "keterangan"]


class TautanSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = ["id", "nama", "url", "urutan"]


class PesanSerializer(serializers.ModelSerializer):
    """Untuk formulir kontak publik (hanya membuat pesan)."""

    class Meta:
        model = PesanMasuk
        fields = ["id", "nama", "email", "subjek", "pesan"]
        read_only_fields = ["id"]

    def validate_pesan(self, nilai):
        nilai = nilai.strip()
        if len(nilai) < 20:
            raise serializers.ValidationError("Pesan minimal 20 karakter.")
        return nilai


class PesanKelolaSerializer(serializers.ModelSerializer):
    """Untuk dashboard pengurus: semua field baca-saja."""

    class Meta:
        model = PesanMasuk
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = fields


class UserSerializer(serializers.ModelSerializer):
    """Identitas pengguna yang sedang login (endpoint /api/auth/me/)."""

    class Meta:
        model = get_user_model()
        fields = [
            "id", "username", "email", "first_name", "last_name", "is_staff",
        ]
        read_only_fields = fields


class LogoutSerializer(serializers.Serializer):
    """Body untuk POST /api/auth/logout/."""

    refresh = serializers.CharField()


# ==========================================
# SERIALIZER RESPONS UNTUK SCHEMA OPENAPI
# ==========================================

class KoordinatSerializer(serializers.Serializer):
    lintang = serializers.FloatField()
    bujur = serializers.FloatField()


class JadwalShalatHarianSerializer(serializers.Serializer):
    imsak = serializers.CharField()
    subuh = serializers.CharField()
    terbit = serializers.CharField()
    dhuha = serializers.CharField()
    dzuhur = serializers.CharField()
    ashar = serializers.CharField()
    maghrib = serializers.CharField()
    isya = serializers.CharField()


class JadwalShalatResponseSerializer(serializers.Serializer):
    sumber = serializers.CharField(help_text="khgt_api atau kalkulasi_lokal")
    tanggal = serializers.DateField()
    lokasi = serializers.CharField()
    koordinat = KoordinatSerializer()
    zona_waktu = serializers.CharField()
    jadwal = JadwalShalatHarianSerializer()


class WhatsAppResponseSerializer(serializers.Serializer):
    nomor = serializers.CharField()
    nomor_format = serializers.CharField()
    label = serializers.CharField()
    pesan_awal = serializers.CharField()
    wa_url = serializers.URLField()


class KhgtResponseSerializer(serializers.Serializer):
    sumber = serializers.CharField(help_text="khgt_api atau kalkulasi_cadangan")
    standar = serializers.CharField()
    tanggal_masehi = serializers.DateField()
    masehi_formatted = serializers.CharField(required=False, allow_blank=True)
    hari = serializers.CharField(required=False)
    tanggal_hijriyah = serializers.CharField()
    detail = serializers.DictField()


class HealthResponseSerializer(serializers.Serializer):
    status = serializers.CharField(help_text="ok atau error")
    database = serializers.CharField(help_text="ok atau unavailable")
