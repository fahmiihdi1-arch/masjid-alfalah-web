
import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import SplitHeading from "@/components/SplitHeading";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "Program & Layanan",
};

// Daftar agenda kegiatan Masjid Al-Falah
const daftarAgenda = [
  {
    nama: "Jumat Berkah",
    deskripsi:
      "Kegiatan berbagi dan bersedekah sebagai bentuk kepedulian terhadap sesama.",
  },
  {
    nama: "Kajian Menjelang Berbuka Puasa",
    deskripsi:
      "Kegiatan kajian keislaman untuk menambah ilmu dan wawasan agama menjelang waktu berbuka puasa.",
  },
  {
    nama: "Gerakan Subuh Berjamaah",
    deskripsi:
      "Mengajak jamaah untuk melaksanakan salat Subuh secara berjamaah dan memakmurkan masjid.",
  },
  {
    nama: "Kajian Berbuka Puasa Sunnah",
    deskripsi:
      "Kegiatan kajian keislaman yang dilaksanakan dalam rangka menyambut berbuka puasa sunnah.",
  },
  {
  nama: "Pembelajaran Al-Qur'an Semua Usia",
  deskripsi:
    "Kegiatan pembelajaran Al-Qur'an bagi seluruh kalangan usia, mulai dari anak-anak, remaja, hingga orang dewasa untuk meningkatkan kemampuan membaca dan memahami Al-Qur'an.",
  },
];

export default async function LayananPage() {
  let layanan = [];

  try {
    const data = await ambilApi("layanan/", { revalidate: 120 });
    layanan = Array.isArray(data) ? data : data?.results || [];
  } catch {}

  return (
    <section className="bagian">
      <div className="wadah">

        {/* JUDUL HALAMAN */}
        <SplitHeading
          text="Program & Layanan Masjid"
          as="h1"
          scrub={false}
        />

        <p className="meta" style={{ marginBottom: "1.75rem" }}>
          Ragam kegiatan pembinaan, pendidikan, dan pelayanan jamaah.
        </p>

        {/* PROGRAM DAN LAYANAN */}
        <div className="bagian-kecil">
          <SplitHeading text="Program & Layanan" as="h2" />

          {layanan.length > 0 ? (
            <div className="grid">
              {layanan.map((item, idx) => {
                const gambar = item.gambar
                  ? urlGambar(item.gambar)
                  : "";

                return (
                  <AnimatedCard
                    key={item.id || idx}
                    index={idx}
                    className="kartu"
                  >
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
                        <p
                          className="meta"
                          style={{ marginBottom: "0.5rem" }}
                        >
                          Jadwal: {item.jadwal}
                        </p>
                      )}

                      {item.deskripsi && (
                        <p style={{ marginBottom: 0 }}>
                          {item.deskripsi}
                        </p>
                      )}
                    </div>
                  </AnimatedCard>
                );
              })}
            </div>
          ) : (
            <p className="kosong">
            </p>
          )}
        </div>

        {/* AGENDA KEGIATAN */}
        <div className="bagian-kecil">
          <SplitHeading
            text="Agenda Kegiatan Masjid"
            as="h2"
          />

          <p className="meta" style={{ marginBottom: "1.75rem" }}>
            Berbagai kegiatan keagamaan dan sosial Masjid Al-Falah Baluwarti.
          </p>

          <div className="grid">
            {daftarAgenda.map((item, idx) => (
              <AnimatedCard
                key={item.nama}
                index={idx}
                className="kartu kartu-isi"
              >
                <h3>{item.nama}</h3>

                <p style={{ marginBottom: 0 }}>
                  {item.deskripsi}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
