from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone
from django.utils.text import slugify

def buat_slug_unik(model, teks, instance=None):
    """Buat slug dari teks; tambahkan -2, -3, ... jika sudah dipakai."""
    dasar = slugify(teks)[:180] or "tanpa-judul"
    slug, n = dasar, 2
    qs = model.objects.all()
    if instance is not None and instance.pk:
        qs = qs.exclude(pk=instance.pk)
    while qs.filter(slug=slug).exists():
        slug = f"{dasar}-{n}"
        n += 1
    return slug


class Profil(models.Model):
    class Jenis(models.TextChoices):
        PRM = "prm", "PRM (Pimpinan Ranting Muhammadiyah)"
        AUM_PENDIDIKAN = "aum_pendidikan", "AUM pendidikan"
        AUM_KESEHATAN = "aum_kesehatan", "AUM kesehatan"
        AUM_SOSIAL = "aum_sosial", "AUM sosial"
        AUM_EKONOMI = "aum_ekonomi", "AUM ekonomi"
        AUM_LAINNYA = "aum_lainnya", "AUM lainnya (termasuk masjid)"

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=60)
    jenis = models.CharField(max_length=20, choices=Jenis, default=Jenis.AUM_LAINNYA)
    organisasi_induk = models.CharField(
        max_length=200, blank=True, help_text='Contoh: "PCM Kartasura"'
    )
    tagline = models.CharField(max_length=200, blank=True)
    tentang = models.TextField()
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True, help_text="Satu misi per baris.")
    alamat = models.TextField()
    telepon = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=200, blank=True)
    gambar_utama = models.ImageField(upload_to="profil/", blank=True)
    angka_1_label = models.CharField(max_length=60, blank=True)
    angka_1_nilai = models.CharField(max_length=30, blank=True)
    angka_2_label = models.CharField(max_length=60, blank=True)
    angka_2_nilai = models.CharField(max_length=30, blank=True)
    angka_3_label = models.CharField(max_length=60, blank=True)
    angka_3_nilai = models.CharField(max_length=30, blank=True)

    class Meta:
        verbose_name_plural = "profil"

    def clean(self):
        if not self.pk and Profil.objects.exists():
            raise ValidationError("Profil hanya boleh satu baris. Ubah data yang sudah ada.")

    def save(self, *args, **kwargs):
        self.clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    periode = models.CharField(max_length=30, help_text="Contoh: 2022–2027")
    foto = models.ImageField(upload_to="pengurus/", blank=True)
    urutan = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name_plural = "pengurus"

    def __str__(self):
        return f"{self.nama} — {self.jabatan}"


class Layanan(models.Model):
    nama = models.CharField(max_length=150)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300)
    deskripsi = models.TextField()
    gambar = models.ImageField(upload_to="layanan/", blank=True)
    urutan = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "layanan/program"
        verbose_name_plural = "layanan/program"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(Layanan, self.nama, self)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        """Hanya berita berstatus terbit dengan tanggal yang sudah lewat."""
        return self.filter(status=Berita.Status.TERBIT, tanggal_terbit__lte=timezone.now())


class Berita(models.Model):
    class Status(models.TextChoices):
        DRAF = "draf", "Draf"
        TERBIT = "terbit", "Terbit"

    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300)
    isi = models.TextField()
    gambar = models.ImageField(upload_to="berita/", blank=True)
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=10, choices=Status, default=Status.DRAF)

    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit"]
        verbose_name_plural = "berita"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(Berita, self.judul, self)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200)
    keterangan = models.TextField(blank=True)

    class Meta:
        ordering = ["waktu_mulai"]
        verbose_name_plural = "agenda"

    def __str__(self):
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    nama = models.CharField(max_length=100)
    email = models.EmailField()
    subjek = models.CharField(max_length=150)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]
        verbose_name = "pesan masuk"
        verbose_name_plural = "pesan masuk"

    def __str__(self):
        return f"{self.subjek} — {self.nama}"


class TautanTerkait(models.Model):
    nama = models.CharField(max_length=100)
    url = models.URLField()
    urutan = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "tautan terkait"
        verbose_name_plural = "tautan terkait"

    def __str__(self):
        return self.nama
# Create your models here.


# ==========================================
# MODEL KHUSUS DATABASE SUPABASE
# ==========================================

class ProfilMasjid(models.Model):
    id = models.SmallIntegerField(primary_key=True)
    nama_masjid = models.CharField(max_length=150)
    alamat = models.TextField(blank=True, null=True)
    deskripsi = models.TextField(blank=True, null=True)
    sejarah = models.TextField(blank=True, null=True)
    visi = models.TextField(blank=True, null=True)
    misi = models.TextField(blank=True, null=True)
    telepon = models.CharField(max_length=20, blank=True, null=True)
    email = models.CharField(max_length=150, blank=True, null=True)
    logo_url = models.TextField(blank=True, null=True)
    foto_url = models.TextField(blank=True, null=True)
    latitude = models.DecimalField(
        max_digits=10, decimal_places=7, blank=True, null=True
    )
    longitude = models.DecimalField(
        max_digits=10, decimal_places=7, blank=True, null=True
    )
    created_at = models.DateTimeField(blank=True, null=True)
    updated_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'profil_masjid'


class BeritaSupabase(models.Model):
    id = models.UUIDField(primary_key=True)
    judul = models.CharField(max_length=200)
    slug = models.CharField(unique=True, max_length=220)
    kategori = models.CharField(max_length=100, blank=True, null=True)
    ringkasan = models.TextField(blank=True, null=True)
    konten = models.TextField()
    gambar_url = models.TextField(blank=True, null=True)
    penulis = models.CharField(max_length=150, blank=True, null=True)
    status = models.CharField(max_length=20, blank=True, null=True)
    tanggal_publikasi = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)
    updated_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'berita'


class AgendaSupabase(models.Model):
    id = models.UUIDField(primary_key=True)
    nama_agenda = models.CharField(max_length=200)
    slug = models.CharField(max_length=220, unique=True, blank=True, null=True)
    deskripsi = models.TextField(blank=True, null=True)
    lokasi = models.TextField(blank=True, null=True)
    tanggal_mulai = models.DateTimeField()
    tanggal_selesai = models.DateTimeField(blank=True, null=True)
    gambar_url = models.TextField(blank=True, null=True)
    penanggung_jawab = models.CharField(max_length=150, blank=True, null=True)
    status = models.CharField(max_length=20, blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)
    updated_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'agenda'


class ProgramSupabase(models.Model):
    id = models.UUIDField(primary_key=True)
    nama_program = models.CharField(max_length=200)
    slug = models.CharField(max_length=220, unique=True, blank=True, null=True)
    kategori = models.CharField(max_length=100, blank=True, null=True)
    deskripsi = models.TextField(blank=True, null=True)
    tujuan = models.TextField(blank=True, null=True)
    gambar_url = models.TextField(blank=True, null=True)
    tanggal_mulai = models.DateField(blank=True, null=True)
    tanggal_selesai = models.DateField(blank=True, null=True)
    status = models.CharField(max_length=20, blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)
    updated_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'program'



class PesanJamaahSupabase(models.Model):
    id = models.UUIDField(primary_key=True)
    nama = models.CharField(max_length=255)
    email = models.EmailField(null=True, blank=True)
    nomor_telepon = models.CharField(
        max_length=30,
        null=True,
        blank=True
    )
    subjek = models.CharField(
        max_length=255,
        null=True,
        blank=True
    )
    pesan = models.TextField()

    class Meta:
        managed = False
        db_table = "pesanjamaah"
