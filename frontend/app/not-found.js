import Link from "next/link";

export const metadata = {
  title: "Halaman Tidak Ditemukan",
};

export default function NotFound() {
  return (
    <section className="bagian">
      <div className="wadah artikel" style={{ textAlign: "center" }}>
        <p className="jadwal-eyebrow">404</p>
        <h1>Halaman tidak ditemukan</h1>
        <p className="meta">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="aksi" style={{ justifyContent: "center" }}>
          <Link href="/" className="tombol">
            Kembali ke Beranda
          </Link>
          <Link href="/berita" className="tombol tombol-garis-hijau">
            Lihat Berita
          </Link>
        </div>
      </div>
    </section>
  );
}
