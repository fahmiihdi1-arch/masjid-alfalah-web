import { ambilApi } from "@/lib/api";
import SplitHeading from "@/components/SplitHeading";
import AgendaCard from "@/components/AgendaCard";

export const metadata = {
  title: "Agenda Kegiatan",
};

export default async function AgendaPage() {
  let agenda = [];

  try {
    const data = await ambilApi("agenda/", { revalidate: 60 });
    agenda = Array.isArray(data) ? data : data?.results || [];
  } catch {}

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading text="Agenda Kegiatan Masjid" as="h1" scrub={false} />
        <p className="meta" style={{ marginBottom: "1.75rem" }}>
          Jadwal kajian, majelis taklim, dan kegiatan rutin maupun insidental.
        </p>

        {agenda.length > 0 ? (
          <div className="grid">
            {agenda.map((item, idx) => (
              <AgendaCard key={item.id} agenda={item} index={idx} />
            ))}
          </div>
        ) : (
          <p className="kosong">Belum ada jadwal agenda yang tersedia.</p>
        )}
      </div>
    </section>
  );
}