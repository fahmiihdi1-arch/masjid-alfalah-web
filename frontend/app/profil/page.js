import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import { adaptProfil } from "@/lib/adapters/profil";
import { adaptHalamanPengurus } from "@/lib/adapters/konten";
import SplitHeading from "@/components/SplitHeading";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "Profil Masjid Al-Falah Baluwarti",
};

export default async function ProfilPage() {
  let profil = null;
  let pengurus = [];

  try {
    profil = adaptProfil(await ambilApi("profil/", { revalidate: 300 }));
  } catch {}

  try {
    const dataPengurus = await ambilApi("pengurus/?page_size=100", {
      revalidate: 300,
    });
    pengurus = adaptHalamanPengurus(dataPengurus).items;
  } catch {}

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading
          text={profil?.nama || "Profil Masjid Al-Falah Baluwarti"}
          as="h1"
          scrub={false}
        />

        {profil?.tentang && (
          <div className="bagian-kecil">
            <SplitHeading text="Tentang Masjid" as="h2" />
            <div className="artikel">
              <p style={{ whiteSpace: "pre-line" }}>{profil.tentang}</p>
            </div>
          </div>
        )}

        <div className="bagian-kecil">
          <SplitHeading text="Sejarah Masjid" as="h2" />
          <div className="artikel">
            {profil?.sejarah ? (
              <p style={{ whiteSpace: "pre-line" }}>{profil.sejarah}</p>
            ) : (
              <p className="kosong">Sejarah masjid belum diisi.</p>
            )}
          </div>
        </div>

        <div className="bagian-kecil">
          <SplitHeading text="Visi dan Misi" as="h2" />

          <div className="dua-kolom">
            <div className="kartu kartu-isi">
              <h2>Visi</h2>
              <p style={{ whiteSpace: "pre-line", marginBottom: 0 }}>
                {profil?.visi || "Visi masjid belum diisi."}
              </p>
            </div>

            <div className="kartu kartu-isi">
              <h2>Misi</h2>
              {profil?.misi?.length ? (
                <ol className="daftar-misi">
                  {profil.misi.map((misi, idx) => (
                    <li key={idx}>{misi}</li>
                  ))}
                </ol>
              ) : (
                <p className="kosong" style={{ marginBottom: 0 }}>
                  Misi masjid belum diisi.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="bagian-kecil">
          <SplitHeading text="Struktur Pengurus Saat Ini" as="h2" />

          {pengurus.length > 0 ? (
            <div className="grid">
              {pengurus.map((orang, idx) => {
                const foto = orang.foto ? urlGambar(orang.foto) : "";
                return (
                  <AnimatedCard
                    key={orang.id || idx}
                    index={idx}
                    className="kartu kartu-pengurus"
                  >
                    {foto ? (
                      <img src={foto} alt={orang.nama} className="foto-bulat" />
                    ) : (
                      <div className="foto-bulat" aria-hidden="true" />
                    )}
                    <h3>{orang.nama}</h3>
                    {orang.jabatan && (
                      <p className="meta" style={{ marginBottom: "0.15rem" }}>
                        {orang.jabatan}
                      </p>
                    )}
                    {orang.periode && (
                      <p className="meta" style={{ marginBottom: 0 }}>
                        Periode {orang.periode}
                      </p>
                    )}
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
