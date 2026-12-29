"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <section className="bagian">
      <div className="wadah artikel" style={{ textAlign: "center" }}>
        <p className="jadwal-eyebrow">Terjadi kesalahan</p>
        <h1>Halaman tidak dapat ditampilkan</h1>
        <p className="meta">
          Terjadi kendala saat memuat halaman ini. Silakan coba muat ulang beberapa saat lagi.
        </p>
        <div className="aksi" style={{ justifyContent: "center" }}>
          <button type="button" onClick={() => reset()} className="tombol">
            Coba Lagi
          </button>
          <Link href="/" className="tombol tombol-garis-hijau">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
