import Link from "next/link";
import { ambilApi } from "@/lib/api";
import { adaptHalamanBerita } from "@/lib/adapters/berita";
import SplitHeading from "@/components/SplitHeading";
import BeritaCard from "@/components/BeritaCard";

export const metadata = {
  title: "Berita Masjid",
};

export default async function BeritaPage({ searchParams }) {
  const params = await searchParams;
  const search = (params?.search || "").trim();
  const page = Number(params?.page) > 0 ? Number(params.page) : 1;

  let daftar = [];
  let hasNext = false;
  let hasPrev = page > 1;

  const query = new URLSearchParams();
  if (search) query.set("search", search);
  if (page > 1) query.set("page", String(page));
  const qs = query.toString();

  try {
    const data = await ambilApi(`berita/${qs ? `?${qs}` : ""}`, {
      revalidate: 60,
    });
    const halaman = adaptHalamanBerita(data);
    daftar = halaman.items;
    hasNext = halaman.hasNext;
    hasPrev = halaman.hasPrev || page > 1;
  } catch {}

  const bangunTautan = (targetPage) => {
    const p = new URLSearchParams();
    if (search) p.set("search", search);
    if (targetPage > 1) p.set("page", String(targetPage));
    const str = p.toString();
    return `/berita${str ? `?${str}` : ""}`;
  };

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading text="Berita & Informasi" as="h1" scrub={false} />

        <form action="/berita" method="get" className="cari" style={{ marginTop: "1.25rem" }}>
          <label htmlFor="cari-berita" className="sr-only">
            Cari berita
          </label>
          <input
            id="cari-berita"
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Cari judul atau topik berita..."
          />
          <button type="submit" className="tombol">
            Cari
          </button>
          {search && (
            <Link href="/berita" className="tombol tombol-garis" style={{ color: "var(--hijau)", borderColor: "var(--hijau)" }}>
              Reset
            </Link>
          )}
        </form>

        {daftar.length > 0 ? (
          <div className="grid">
            {daftar.map((item, idx) => (
              <BeritaCard key={item.id || item.slug} berita={item} index={idx} />
            ))}
          </div>
        ) : (
          <p className="kosong">
            {search ? `Tidak ditemukan berita untuk "${search}".` : "Belum ada berita tersedia."}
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
