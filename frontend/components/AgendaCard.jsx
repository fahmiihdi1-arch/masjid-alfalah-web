import AnimatedCard from "./AnimatedCard";

export default function AgendaCard({ agenda, index = 0 }) {
  const waktu = agenda.waktu_mulai ? new Date(agenda.waktu_mulai) : null;
  const tanggalFormatted = waktu
    ? waktu.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
  const jamFormatted = waktu
    ? waktu.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <AnimatedCard index={index} className="kartu">
      <div className="kartu-isi">
        {(tanggalFormatted || jamFormatted) && (
          <p className="meta">
            {tanggalFormatted}
            {jamFormatted ? ` · ${jamFormatted} WIB` : ""}
          </p>
        )}
        <h3>{agenda.nama_kegiatan}</h3>
        {agenda.tempat && (
          <p className="meta" style={{ marginBottom: "0.5rem" }}>
            Tempat: {agenda.tempat}
          </p>
        )}
        {agenda.keterangan && <p style={{ marginBottom: 0 }}>{agenda.keterangan}</p>}
      </div>
    </AnimatedCard>
  );
}