import Link from "next/link";
import AnimatedCard from "./AnimatedCard";
import { urlGambar } from "@/lib/media";
import { formatTanggal } from "@/lib/format";

export default function BeritaCard({ berita, index = 0 }) {
  const gambar = berita.gambar ? urlGambar(berita.gambar) : "";
  const tanggal = formatTanggal(berita.tanggalTerbit, {
    weekday: undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <AnimatedCard index={index} className="kartu">
      <Link href={`/berita/${berita.slug}`} className="kartu-tautan">
        {gambar ? (
          <img
            src={gambar}
            alt={berita.judul}
            className="kartu-gambar"
            loading="lazy"
          />
        ) : (
          <div className="kartu-gambar" aria-hidden="true" />
        )}

        <div className="kartu-isi">
          {tanggal && <p className="meta">{tanggal}</p>}
          <h3>{berita.judul}</h3>
          {berita.ringkasan && (
            <p style={{ marginBottom: 0 }}>{berita.ringkasan}</p>
          )}
        </div>
      </Link>
    </AnimatedCard>
  );
}
