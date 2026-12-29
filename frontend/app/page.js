import Link from "next/link";
import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import { adaptProfil } from "@/lib/adapters/profil";
import { adaptHalamanBerita } from "@/lib/adapters/berita";
import { adaptHalamanAgenda } from "@/lib/adapters/agenda";
import { adaptHalamanLayanan } from "@/lib/adapters/konten";
import SplitHeading from "@/components/SplitHeading";
import HeroVantaSlide from "@/components/HeroVantaSlide";
import BarisJadwalKhgt from "@/components/BarisJadwalKhgt";
import LottieFiturPelan from "@/components/LottieFiturPelan";
import BeritaCard from "@/components/BeritaCard";
import AgendaCard from "@/components/AgendaCard";

export default async function BerandaPage() {
  let profil = null;
  let layanan = [];
  let berita = [];
  let agenda = [];

  try {
    profil = adaptProfil(await ambilApi("profil/", { revalidate: 120 }));
  } catch {}

  try {
    const dataLayanan = await ambilApi("layanan/?page_size=3", {
      revalidate: 120,
    });
    layanan = adaptHalamanLayanan(dataLayanan).items.slice(0, 3);
  } catch {}

  try {
    const dataBerita = await ambilApi("berita/?page_size=3", {
      revalidate: 60,
    });
    berita = adaptHalamanBerita(dataBerita).items.slice(0, 3);
  } catch {}

  try {
    const dataAgenda = await ambilApi("agenda/?page_size=3", {
      revalidate: 60,
    });
    agenda = adaptHalamanAgenda(dataAgenda).items.slice(0, 3);
  } catch {}

  const namaMasjid = profil?.nama || "Masjid Al-Falah";
  const tagline =
    profil?.tagline ||
    "Pusat ibadah, dakwah, pendidikan Islam, dan pemberdayaan jamaah.";

  const fotosHero = [
    ...(profil?.gambarUtama ? [urlGambar(profil.gambarUtama)] : []),
    "/images/foto1.png",
    "/images/foto2.png",
    "/images/foto3.png",
  ];

  const statistik = profil?.angkaPenting || [];

  return (
    <>
      {/* 1. Blok Hero (Slideshow Gradasi Foto) */}
      <HeroVantaSlide fotos={fotosHero}>
        <div className="wadah">
          <p className="hero-label">
            {profil?.namaSingkat || "PORTAL RESMI MASJID"}
          </p>
          <SplitHeading text={namaMasjid} as="h1" scrub={false} className="hero-judul" />
          <p className="hero-tagline">{tagline}</p>
          <div className="hero-aksi">
            <Link href="/jadwal-sholat" className="tombol">
              Jadwal Sholat
            </Link>
            <Link href="/agenda" className="tombol tombol-garis">
              Lihat Agenda
            </Link>
          </div>
        </div>
      </HeroVantaSlide>

      {/* 2. Strip Jadwal Shalat & Tanggal Hijriyah KHGT tepat di bawah blok hero */}
      <BarisJadwalKhgt />

      {/* 3. Statistik */}
      {statistik.length > 0 && (
        <div className="wadah">
          <div className="angka">
            {statistik.map((item, i) => (
              <div key={`${item.label}-${i}`} className="angka-kartu">
                <strong>{item.nilai}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Section Fitur & Program Unggulan dengan animasi Lottie looping pelan */}
      <section className="bagian">
        <div className="wadah">
          <div className="bagian-kepala fitur-kepala">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <LottieFiturPelan kecepatan={0.45} />
              <div>
                <SplitHeading text="Fitur & Program Utama" as="h2" />
                <p className="meta" style={{ marginBottom: 0 }}>
                  Layanan pembinaan jamaah, kajian rutin, pendidikan, dan informasi masjid.
                </p>
              </div>
            </div>
            <Link href="/layanan">Semua program &rarr;</Link>
          </div>

          {layanan.length > 0 ? (
            <div className="grid">
              {layanan.map((item) => (
                <div key={item.id} className="kartu kartu-isi">
                  <h3>{item.nama}</h3>
                  <p style={{ marginBottom: 0 }}>
                    {item.ringkasan || item.deskripsi}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="kosong">Belum ada program unggulan yang ditampilkan.</p>
          )}
        </div>
      </section>

      {/* 5. Berita Terbaru */}
      <section className="bagian" style={{ paddingTop: 0 }}>
        <div className="wadah">
          <div className="bagian-kepala">
            <SplitHeading text="Berita Terbaru" as="h2" />
            <Link href="/berita">Semua berita &rarr;</Link>
          </div>

          {berita.length > 0 ? (
            <div className="grid">
              {berita.map((item, idx) => (
                <BeritaCard key={item.id || item.slug} berita={item} index={idx} />
              ))}
            </div>
          ) : (
            <p className="kosong">Belum ada berita yang diterbitkan.</p>
          )}
        </div>
      </section>

      {/* 6. Agenda Terdekat */}
      <section className="bagian" style={{ paddingTop: 0 }}>
        <div className="wadah">
          <div className="bagian-kepala">
            <SplitHeading text="Agenda Terdekat" as="h2" />
            <Link href="/agenda">Semua agenda &rarr;</Link>
          </div>

          {agenda.length > 0 ? (
            <div className="grid">
              {agenda.map((item, idx) => (
                <AgendaCard key={item.id} agenda={item} index={idx} />
              ))}
            </div>
          ) : (
            <p className="kosong">Belum ada jadwal agenda terdekat.</p>
          )}
        </div>
      </section>
    </>
  );
}
