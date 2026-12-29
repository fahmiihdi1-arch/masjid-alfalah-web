import Link from "next/link";
import AnimatedCard from "./AnimatedCard";
import { formatTanggal, formatJam } from "@/lib/format";

export default function AgendaCard({ agenda, index = 0 }) {
  const tanggalFormatted = formatTanggal(agenda.tanggalMulai, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const jamFormatted = formatJam(agenda.tanggalMulai);

  return (
    <AnimatedCard index={index} className="kartu">
      <Link href={`/agenda/${agenda.id}`} className="kartu-tautan">
        <div className="kartu-isi">
          <div className="kartu-meta-baris">
            {(tanggalFormatted || jamFormatted) && (
              <p className="meta" style={{ marginBottom: 0 }}>
                {tanggalFormatted}
                {jamFormatted ? ` · ${jamFormatted} WIB` : ""}
              </p>
            )}
            <span
              className={`lencana ${agenda.isSelesai ? "" : "lencana-terbit"}`}
            >
              {agenda.isSelesai ? "Selesai" : "Akan Datang"}
            </span>
          </div>

          <h3>{agenda.judul}</h3>

          {agenda.lokasi && (
            <p className="meta" style={{ marginBottom: "0.5rem" }}>
              Tempat: {agenda.lokasi}
            </p>
          )}

          {agenda.deskripsi && (
            <p style={{ marginBottom: 0 }}>{agenda.deskripsi}</p>
          )}

          <span className="kartu-tautan-detail">Lihat detail &rarr;</span>
        </div>
      </Link>
    </AnimatedCard>
  );
}
