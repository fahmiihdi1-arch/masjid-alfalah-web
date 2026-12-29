import Link from "next/link";
import { ambilApi } from "@/lib/api";
import { adaptHalamanAgenda } from "@/lib/adapters/agenda";
import SplitHeading from "@/components/SplitHeading";
import AgendaCard from "@/components/AgendaCard";

export const metadata = {
  title: "Agenda Kegiatan",
};

const TAB_WAKTU = [
  { nilai: "akan-datang", label: "Akan Datang" },
  { nilai: "selesai", label: "Selesai" },
  { nilai: "semua", label: "Semua" },
];

const UKURAN_HALAMAN = 9;

export default async function AgendaPage({ searchParams }) {
  const params = await searchParams;
  const waktuParam = params?.waktu;
  const waktu = TAB_WAKTU.some((tab) => tab.nilai === waktuParam)
    ? waktuParam
    : "akan-datang";
  const page = Number(params?.page) > 0 ? Number(params.page) : 1;

  let agenda = [];
  let hasNext = false;
  let hasPrev = page > 1;

  const query = new URLSearchParams();
  query.set("waktu", waktu);
  query.set("page_size", String(UKURAN_HALAMAN));
  if (page > 1) query.set("page", String(page));

  try {
    const data = await ambilApi(`agenda/?${query.toString()}`, {
      revalidate: 60,
    });
    const halaman = adaptHalamanAgenda(data);
    agenda = halaman.items;
    hasNext = halaman.hasNext;
    hasPrev = halaman.hasPrev || page > 1;
  } catch {}

  const bangunTautan = (targetPage, targetWaktu = waktu) => {
    const p = new URLSearchParams();
    if (targetWaktu && targetWaktu !== "akan-datang") p.set("waktu", targetWaktu);
    if (targetPage > 1) p.set("page", String(targetPage));
    const str = p.toString();
    return `/agenda${str ? `?${str}` : ""}`;
  };

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading text="Agenda Kegiatan Masjid" as="h1" scrub={false} />
        <p className="meta" style={{ marginBottom: "1.25rem" }}>
          Jadwal kajian, majelis taklim, dan kegiatan rutin maupun insidental.
        </p>

        <nav className="tabs" aria-label="Filter waktu agenda">
          {TAB_WAKTU.map((tab) => (
            <Link
              key={tab.nilai}
              href={bangunTautan(1, tab.nilai)}
              className={tab.nilai === waktu ? "aktif" : ""}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        {agenda.length > 0 ? (
          <div className="grid">
            {agenda.map((item, idx) => (
              <AgendaCard key={item.id} agenda={item} index={idx} />
            ))}
          </div>
        ) : (
          <p className="kosong">
            {waktu === "selesai"
              ? "Belum ada agenda yang telah selesai."
              : waktu === "semua"
                ? "Belum ada agenda yang tersedia."
                : "Belum ada jadwal agenda yang akan datang."}
          </p>
        )}

        {(hasPrev || hasNext) && (
          <div className="halaman">
            {hasPrev ? (
              <Link href={bangunTautan(page - 1)} className="tombol tombol-kecil">
                &larr; Sebelumnya
              </Link>
            ) : (
              <span className="meta">Halaman awal</span>
            )}
            <span className="meta">Halaman {page}</span>
            {hasNext ? (
              <Link href={bangunTautan(page + 1)} className="tombol tombol-kecil">
                Berikutnya &rarr;
              </Link>
            ) : (
              <span className="meta">Akhir halaman</span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
