
import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import SplitHeading from "@/components/SplitHeading";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "Profil Masjid Al-Falah Baluwarti",
};

// Data susunan pengurus
const susunanPengurus = [
  {
    bagian: "Penasehat",
    anggota: ["Ketua Ranting Muhammadiyah Baluwarti"],
  },
  {
    bagian: "Ketua",
    anggota: ["Gimam"],
  },
  {
    bagian: "Sekretaris",
    anggota: ["Jajang Kurniawan", "Alfian SF"],
  },
  {
    bagian: "Bendahara",
    anggota: ["Joko Sutriyanto"],
  },
  {
    bagian: "Inam Rowstib",
    anggota: ["Suha"],
  },
  {
    bagian: "Seksi Dakwah",
    anggota: ["Junaidi Siswanto, S.E."],
  },
  {
    bagian: "Humas",
    anggota: ["Heri Putranto, S.E."],
  },
  {
    bagian: "Perpustakaan",
    anggota: ["Abdul Wahab"],
  },
  {
    bagian: "Keputrian",
    anggota: ["Yuliani", "Endah Cahyani", "Sunarti"],
  },
];

export default async function ProfilPage() {
  let profil = null;
  let pengurus = [];

  try {
    profil = await ambilApi("profil/", { revalidate: 300 });
  } catch {}

  try {
    const dataPengurus = await ambilApi("pengurus/", {
      revalidate: 300,
    });

    pengurus = Array.isArray(dataPengurus)
      ? dataPengurus
      : dataPengurus?.results || [];
  } catch {}

  return (
    <section className="bagian">
      <div className="wadah">

        {/* JUDUL PROFIL */}
        <SplitHeading
          text={profil?.nama || "Profil Masjid Al-Falah Baluwarti"}
          as="h1"
          scrub={false}
        />

        {/* SEJARAH MASJID */}
        <div className="bagian-kecil">
          <SplitHeading text="Sejarah Masjid" as="h2" />

          <div className="artikel">
            {profil?.sejarah ? (
              <p style={{ whiteSpace: "pre-line" }}>
                {profil.sejarah}
              </p>
            ) : (
              <p className="kosong">
              </p>
            )}
          </div>
        </div>

        {/* VISI DAN MISI */}
        <div className="bagian-kecil">
          <SplitHeading text="Visi dan Misi" as="h2" />

          <div className="dua-kolom">
            <div className="kartu kartu-isi">
              <h2>Visi</h2>
              <p style={{ whiteSpace: "pre-line", marginBottom: 0 }}>
                {profil?.visi || "Sebagai gerakan Islam yang berpedoman pada Al-Quran dan As-Sunnah dengan watak tajdid yang dimilikinya senantiasa istiqamah dan aktif dalam melaksanakan dakwah Islam amar ma’ruf nahi mungkar di segala bidang.."}
              </p>
            </div>

            <div className="kartu kartu-isi">
              <h2>Misi</h2>
              <p style={{ whiteSpace: "pre-line", marginBottom: 0 }}>
                {profil?.misi || "Misi Muhammadiyah adalah menegakkan keyakinan Tauhid yang murni sesuai dengan ajaran Allah SWT yang dibawa oleh para nabi/rasul sejak Nabi Adam a.s. hingga Nabi Muhammad SAW, memahami Agama Islam dengan menggunakan akal pikiran sesuai dengan jiwa ajaran Islam, menyebarluaskan ajaran Islam yang bersumber kepada Al-Qur'an sebagai kitab Allah terakhir dan Sunnah Rasul untuk pedoman hidup umat manusia, serta mewujudkan amalan-amalan Islam dalam kehidupan pribadi, keluarga, dan masyarakat.."}
              </p>
            </div>
          </div>
        </div>

        {/* STRUKTUR PENGURUS DARI API */}
        <div className="bagian-kecil">
          <SplitHeading text="Struktur Pengurus Saat Ini" as="h2" />

          {pengurus.length > 0 ? (
            <div className="grid">
              {pengurus.map((orang, idx) => {
                const foto = orang.foto
                  ? urlGambar(orang.foto)
                  : "";

                return (
                  <AnimatedCard
                    key={orang.id || idx}
                    index={idx}
                    className="kartu kartu-pengurus"
                  >
                    {foto ? (
                      <img
                        src={foto}
                        alt={orang.nama}
                        className="foto-bulat"
                      />
                    ) : (
                      <div
                        className="foto-bulat"
                        aria-hidden="true"
                      />
                    )}

                    <h3>{orang.nama}</h3>

                    {orang.jabatan && (
                      <p className="meta" style={{ marginBottom: 0 }}>
                        {orang.jabatan}
                      </p>
                    )}
                  </AnimatedCard>
                );
              })}
            </div>
          ) : (
            <p className="kosong">
            </p>
          )}
        </div>

        {/* SUSUNAN PENGURUS PERIODE 2021 */}
        <div className="bagian-kecil">
          <SplitHeading
            text="Susunan Pengurus Masjid Al-Falah Baluwarti"
            as="h2"
          />


          <p className="meta" style={{ textAlign: "center" }}>
            Periode 2021 – Selesai
          </p>

          <div className="grid">
            {susunanPengurus.map((item, idx) => (
              <AnimatedCard
                key={item.bagian}
                index={idx}
                className="kartu kartu-isi"
              >
                <h3>{item.bagian}</h3>

                {item.anggota.map((nama, i) => (
                  <p
                    key={i}
                    style={{ marginBottom: "0.5rem" }}
                  >
                    {nama}
                  </p>
                ))}
              </AnimatedCard>
            ))}
          </div>

          {/* KETERANGAN */}
          <div className="artikel" style={{ marginTop: "1.5rem" }}>
            <h3>Keterangan</h3>
            <ul>
              <li>Selesai: Masa tugas telah selesai.</li>
              <li>Meninggal: Telah meninggal dunia.</li>
              <li>Pindah domisili: Tidak lagi berdomisili di wilayah tersebut.</li>
              <li>
                Tidak mampu melaksanakan tugas: Tidak dapat menjalankan
                tanggung jawab kepengurusan.
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
