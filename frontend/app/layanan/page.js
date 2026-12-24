import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import SplitHeading from "@/components/SplitHeading";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "Program & Layanan",
};

export default async function LayananPage() {
  let layanan = [];

  try {
    const data = await ambilApi("layanan/", { revalidate: 120 });
    layanan = Array.isArray(data) ? data : data?.results || [];
  } catch {}

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading text="Program & Layanan Masjid" as="h1" scrub={false} />
        <p className="meta" style={{ marginBottom: "1.75rem" }}>
          Ragam kegiatan pembinaan, pendidikan, dan pelayanan jamaah.
        </p>

        {layanan.length > 0 ? (
          <div className="grid">
            {layanan.map((item, idx) => {
              const gambar = item.gambar ? urlGambar(item.gambar) : "";
              return (
                <AnimatedCard key={item.id || idx} index={idx} className="kartu">
                  {gambar && (
                    <img
                      src={gambar}
                      alt={item.nama || item.judul}
                      className="kartu-gambar"
                      loading="lazy"
                    />
                  )}
                  <div className="kartu-isi">
                    <h3>{item.nama || item.judul}</h3>
                    {item.jadwal && (
                      <p className="meta" style={{ marginBottom: "0.5rem" }}>
                        Jadwal: {item.jadwal}
                      </p>
                    )}
                    {item.deskripsi && <p style={{ marginBottom: 0 }}>{item.deskripsi}</p>}
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        ) : (
          <p className="kosong">Belum ada program atau layanan yang ditampilkan.</p>
        )}
      </div>
    </section>
  );
}