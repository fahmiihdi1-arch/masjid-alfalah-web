import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import SplitHeading from "@/components/SplitHeading";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "Profil Masjid",
};

export default async function ProfilPage() {
  let profil = null;
  let pengurus = [];

  try {
    profil = await ambilApi("profil/", { revalidate: 300 });
  } catch {}

  try {
    const dataPengurus = await ambilApi("pengurus/", { revalidate: 300 });
    pengurus = Array.isArray(dataPengurus) ? dataPengurus : dataPengurus?.results || [];
  } catch {}

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading text={profil?.nama || "Profil Masjid"} as="h1" scrub={false} />

        {profil?.sejarah && (
          <div className="artikel" style={{ marginTop: "1.5rem" }}>
            <h2>Sejarah</h2>
            <p style={{ whiteSpace: "pre-line" }}>{profil.sejarah}</p>
          </div>
        )}

        {(profil?.visi || profil?.misi) && (
          <div className="dua-kolom" style={{ marginTop: "1.5rem" }}>
            {profil.visi && (
              <div className="kartu kartu-isi">
                <h2>Visi</h2>
                <p style={{ whiteSpace: "pre-line", marginBottom: 0 }}>{profil.visi}</p>
              </div>
            )}
            {profil.misi && (
              <div className="kartu kartu-isi">
                <h2>Misi</h2>
                <p style={{ whiteSpace: "pre-line", marginBottom: 0 }}>{profil.misi}</p>
              </div>
            )}
          </div>
        )}

        <div className="bagian-kecil">
          <SplitHeading text="Struktur Pengurus" as="h2" />
          {pengurus.length > 0 ? (
            <div className="grid">
              {pengurus.map((orang, idx) => {
                const foto = orang.foto ? urlGambar(orang.foto) : "";
                return (
                  <AnimatedCard key={orang.id || idx} index={idx} className="kartu kartu-pengurus">
                    {foto ? (
                      <img src={foto} alt={orang.nama} className="foto-bulat" />
                    ) : (
                      <div className="foto-bulat" aria-hidden="true" />
                    )}
                    <h3>{orang.nama}</h3>
                    {orang.jabatan && <p className="meta" style={{ marginBottom: 0 }}>{orang.jabatan}</p>}
                  </AnimatedCard>
                );
              })}
            </div>
          ) : (
            <p className="kosong">Data pengurus belum tersedia.</p>
          )}
        </div>
      </div>
    </section>
  );
}