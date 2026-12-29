import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilApi } from "@/lib/api";
import { adaptAgenda } from "@/lib/adapters/agenda";
import { formatTanggal, formatJam } from "@/lib/format";
import SplitHeading from "@/components/SplitHeading";

export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    const data = await ambilApi(`agenda/${id}/`, { revalidate: 60 });
    const agenda = adaptAgenda(data);
    return { title: agenda?.judul || "Detail Agenda" };
  } catch {
    return { title: "Detail Agenda" };
  }
}

export default async function DetailAgendaPage({ params }) {
  const { id } = await params;
  let agenda = null;

  try {
    const data = await ambilApi(`agenda/${id}/`, { revalidate: 60 });
    agenda = adaptAgenda(data);
  } catch (err) {
    if (err?.status === 404) notFound();
  }

  if (!agenda) {
    return (
      <section className="bagian">
        <div className="wadah artikel">
          <p className="kosong">Agenda tidak dapat dimuat saat ini.</p>
          <Link href="/agenda">&larr; Kembali ke daftar agenda</Link>
        </div>
      </section>
    );
  }

  const tanggal = formatTanggal(agenda.tanggalMulai);
  const jam = formatJam(agenda.tanggalMulai);

  return (
    <section className="bagian">
      <div className="wadah artikel">
        <p style={{ marginBottom: "1rem" }}>
          <Link href="/agenda">&larr; Kembali ke daftar agenda</Link>
        </p>

        <span className={`lencana ${agenda.isSelesai ? "" : "lencana-terbit"}`}>
          {agenda.isSelesai ? "Selesai" : "Akan Datang"}
        </span>

        <SplitHeading text={agenda.judul} as="h1" scrub={false} />

        <div className="detail-info">
          {(tanggal || jam) && (
            <div className="detail-info-item">
              <span className="detail-info-label">Waktu</span>
              <strong>
                {tanggal}
                {jam ? ` · ${jam} WIB` : ""}
              </strong>
            </div>
          )}
          {agenda.lokasi && (
            <div className="detail-info-item">
              <span className="detail-info-label">Tempat</span>
              <strong>{agenda.lokasi}</strong>
            </div>
          )}
        </div>

        {agenda.deskripsi ? (
          <p style={{ whiteSpace: "pre-line", marginTop: "1.5rem" }}>
            {agenda.deskripsi}
          </p>
        ) : (
          <p className="kosong" style={{ marginTop: "1.5rem" }}>
            Belum ada keterangan tambahan untuk kegiatan ini.
          </p>
        )}
      </div>
    </section>
  );
}
