"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ambilAccessToken, hapusToken } from "@/lib/auth";
import SplitHeading from "@/components/SplitHeading";

export default function DashboardKelolaPage() {
  const router = useRouter();
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    const token = ambilAccessToken();
    if (!token) {
      router.replace("/kelola/login");
    } else {
      setSiap(true);
    }
  }, [router]);

  const handleKeluar = () => {
    hapusToken();
    router.push("/kelola/login");
  };

  if (!siap) {
    return (
      <section className="bagian">
        <div className="wadah">
          <p className="kosong">Memeriksa sesi pengurus...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bagian">
      <div className="wadah">
        <div className="dash-kepala" style={{ marginBottom: "1.75rem" }}>
          <div>
            <SplitHeading text="Dashboard Pengurus" as="h1" scrub={false} />
            <p className="meta" style={{ marginBottom: 0 }}>
              Kelola publikasi berita, jadwal agenda masjid, dan pesan dari jamaah.
            </p>
          </div>
          <button type="button" onClick={handleKeluar} className="tombol tombol-kecil tombol-bahaya">
            Keluar
          </button>
        </div>

        <div className="grid">
          <div className="kartu kartu-isi">
            <h2>Kelola Berita</h2>
            <p>Buat, ubah, atur status terbit/draf, unggah gambar berita, atau hapus artikel.</p>
            <Link href="/kelola/berita" className="tombol tombol-kecil">
              Buka Berita
            </Link>
          </div>

          <div className="kartu kartu-isi">
            <h2>Kelola Agenda</h2>
            <p>Tambah, perbarui, dan hapus jadwal kajian serta kegiatan masjid.</p>
            <Link href="/kelola/agenda" className="tombol tombol-kecil">
              Buka Agenda
            </Link>
          </div>

          <div className="kartu kartu-isi">
            <h2>Pesan Jamaah</h2>
            <p>Tinjau pesan masuk dari halaman kontak dan tandai status pesan yang sudah dibaca.</p>
            <Link href="/kelola/pesan" className="tombol tombol-kecil">
              Buka Pesan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}