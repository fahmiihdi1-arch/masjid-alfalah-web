import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import { adaptBerita } from "@/lib/adapters/berita";
import { formatTanggal } from "@/lib/format";
import SplitHeading from "@/components/SplitHeading";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const data = await ambilApi(`berita/${slug}/`, { revalidate: 120 });
    const berita = adaptBerita(data);
    return { title: berita?.judul || "Detail Berita" };
  } catch {
    return { title: "Detail Berita" };
  }
}

export default async function DetailBeritaPage({ params }) {
  const { slug } = await params;
  let berita = null;

  try {
    const data = await ambilApi(`berita/${slug}/`, { revalidate: 120 });
    berita = adaptBerita(data);
  } catch (err) {
    if (err?.status === 404) notFound();
  }

  if (!berita) {
    return (
      <section className="bagian">
        <div className="wadah artikel">
          <p className="kosong">Artikel berita tidak dapat dimuat saat ini.</p>
          <Link href="/berita">&larr; Kembali ke daftar berita</Link>
        </div>
      </section>
    );
  }

  const gambar = berita.gambar ? urlGambar(berita.gambar) : "";
  const tanggal = formatTanggal(berita.tanggalTerbit);

  return (
    <section className="bagian">
      <div className="wadah artikel">
        <p style={{ marginBottom: "1rem" }}>
          <Link href="/berita">&larr; Kembali ke daftar berita</Link>
        </p>

        <SplitHeading text={berita.judul} as="h1" scrub={false} />
        {tanggal && <p className="meta">{tanggal}</p>}

        {gambar && (
          <img src={gambar} alt={berita.judul} className="artikel-gambar" />
        )}

        <div style={{ whiteSpace: "pre-line" }}>
          {berita.isi || berita.ringkasan || ""}
        </div>
      </div>
    </section>
  );
}
