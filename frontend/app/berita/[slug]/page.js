import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilApi } from "@/lib/api";
import { urlGambar } from "@/lib/media";
import SplitHeading from "@/components/SplitHeading";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const berita = await ambilApi(`berita/${slug}/`, { revalidate: 120 });
    return { title: berita?.judul || "Detail Berita" };
  } catch {
    return { title: "Detail Berita" };
  }
}

export default async function DetailBeritaPage({ params }) {
  const { slug } = await params;
  let berita = null;

  try {
    berita = await ambilApi(`berita/${slug}/`, { revalidate: 120 });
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
  const tanggal = berita.tanggal_terbit
    ? new Date(berita.tanggal_terbit).toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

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
          {berita.isi || berita.konten || berita.ringkasan || ""}
        </div>
      </div>
    </section>
  );
}