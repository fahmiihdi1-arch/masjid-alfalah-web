from django.contrib import admin
from .models import Agenda, Berita, Layanan, PesanMasuk, Pengurus, Profil, TautanTerkait

admin.site.site_header = "Admin Website Sistem Informasi Masjid"
admin.site.site_title = "Admin Website Masjid"
admin.site.index_title = "Kelola konten website"


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = ("nama", "jenis", "organisasi_induk", "telepon")

    def has_add_permission(self, request):
        return not Profil.objects.exists()  # hanya boleh satu baris

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "periode", "urutan")
    search_fields = ("nama", "jabatan")
    list_editable = ("urutan",)


@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ("nama", "ringkasan", "urutan")
    search_fields = ("nama", "ringkasan")
    prepopulated_fields = {"slug": ("nama",)}
    list_editable = ("urutan",)


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "status", "tanggal_terbit")
    list_filter = ("status",)
    search_fields = ("judul", "isi")
    prepopulated_fields = {"slug": ("judul",)}
    date_hierarchy = "tanggal_terbit"


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("nama_kegiatan", "waktu_mulai", "tempat")
    list_filter = ("waktu_mulai",)
    search_fields = ("nama_kegiatan", "tempat")


@admin.register(PesanMasuk)
class PesanMasukAdmin(admin.ModelAdmin):
    list_display = ("subjek", "nama", "email", "waktu_kirim", "sudah_dibaca")
    list_filter = ("sudah_dibaca",)
    search_fields = ("nama", "email", "subjek")

    # baca-saja: tidak bisa ditambah maupun diubah dari admin
    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False


@admin.register(TautanTerkait)
class TautanTerkaitAdmin(admin.ModelAdmin):
    list_display = ("nama", "url", "urutan")
    list_editable = ("urutan",)
# Register your models here.
