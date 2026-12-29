import Link from "next/link";
import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import { adaptHalamanLayanan } from "@/lib/adapters/konten";
import SplitHeading from "@/components/SplitHeading";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "Program & Layanan",
};

export default async function LayananPage() {
  let layanan = [];

  try {
    const data = await ambilApi("layanan/?page_size=100", { revalidate: 120 });
    layanan = adaptHalamanLayanan(data).items;
  } catch {}

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading
          text="Program & Layanan Masjid"
          as="h1"
          scrub={false}
        />

        <p className="meta" style={{ marginBottom: "1.75rem" }}>
          Ragam kegiatan pembinaan, pendidikan, dan pelayanan jamaah.
        </p>

        <div className="bagian-kecil" style={{ marginTop: 0 }}>
          <SplitHeading text="Program & Layanan" as="h2" />

          {layanan.length > 0 ? (
            <div className="grid">
              {layanan.map((item, idx) => {
                const gambar = item.gambar ? urlGambar(item.gambar) : "";
                return (
                  <AnimatedCard
                    key={item.id || idx}
                    index={idx}
                    className="kartu"
                  >
                    {gambar && (
                      <img
                        src={gambar}
                        alt={item.nama}
                        className="kartu-gambar"
                        loading="lazy"
                      />
                    )}
                    <div className="kartu-isi">
                      <h3>{item.nama}</h3>
                      {item.ringkasan && (
                        <p className="meta" style={{ marginBottom: "0.5rem" }}>
                          {item.ringkasan}
                        </p>
                      )}
                      {item.deskripsi && (
                        <p style={{ marginBottom: 0 }}>{item.deskripsi}</p>
                      )}
                    </div>
                  </AnimatedCard>
                );
              })}
            </div>
          ) : (
            <p className="kosong">Program dan layanan belum tersedia.</p>
          )}
        </div>

        <div className="bagian-kecil">
          <div className="kartu kartu-isi">
            <h2>Agenda Kegiatan Masjid</h2>
            <p>
              Lihat jadwal kajian, majelis taklim, dan kegiatan rutin maupun
              insidental Masjid Al-Falah Baluwarti.
            </p>
            <Link href="/agenda" className="tombol tombol-kecil">
              Lihat Agenda Kegiatan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
