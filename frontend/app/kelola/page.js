"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ambilApiAuth } from "@/lib/auth";
import { adaptPesan } from "@/lib/adapters/konten";
import { ambilSemuaHalaman, tanganiGalatSesi } from "@/lib/admin";
import SplitHeading from "@/components/SplitHeading";

const MODUL = [
  {
    href: "/kelola/berita",
    judul: "Berita",
    deskripsi: "Tulis, ubah, atur status draf/terbit, unggah gambar, atau hapus artikel berita.",
  },
  {
    href: "/kelola/agenda",
    judul: "Agenda Kegiatan",
    deskripsi: "Kelola jadwal kajian, majelis taklim, dan kegiatan masjid lainnya.",
  },
  {
    href: "/kelola/profil",
    judul: "Profil Masjid",
    deskripsi: "Perbarui identitas, sejarah, visi misi, kontak, dan angka penting masjid.",
  },
  {
    href: "/kelola/pengurus",
    judul: "Pengurus",
    deskripsi: "Atur daftar pengurus beserta jabatan, periode, urutan, dan foto.",
  },
  {
    href: "/kelola/layanan",
    judul: "Program & Layanan",
    deskripsi: "Kelola program unggulan dan layanan jamaah yang tampil di situs.",
  },
  {
    href: "/kelola/tautan",
    judul: "Tautan Terkait",
    deskripsi: "Atur tautan penting yang ditampilkan di footer situs.",
  },
  {
    href: "/kelola/pesan",
    judul: "Pesan Masuk",
    deskripsi: "Baca pesan jamaah dari halaman kontak, tandai dibaca, atau hapus.",
  },
];

async function ambilJumlah(path) {
  const data = await ambilApiAuth(`${path}?page_size=1`);
  return typeof data?.count === "number"
    ? data.count
    : Array.isArray(data)
      ? data.length
      : 0;
}

export default function DashboardKelolaPage() {
  const router = useRouter();
  const [statistik, setStatistik] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");

  useEffect(() => {
    let aktif = true;

    const muat = async () => {
      try {
        const [
          berita,
          agenda,
          pengurus,
          layanan,
          tautan,
          pesan,
        ] = await Promise.all([
          ambilJumlah("kelola/berita/"),
          ambilJumlah("kelola/agenda/"),
          ambilJumlah("kelola/pengurus/"),
          ambilJumlah("kelola/layanan/"),
          ambilJumlah("kelola/tautan/"),
          ambilSemuaHalaman("kelola/pesan/"),
        ]);

        if (!aktif) return;
        const daftarPesan = pesan.map(adaptPesan).filter(Boolean);
        setStatistik({
          berita,
          agenda,
          pengurus,
          layanan,
          tautan,
          pesan: daftarPesan.length,
          pesanBaru: daftarPesan.filter((item) => !item.sudahDibaca).length,
        });
      } catch (err) {
        if (!aktif) return;
        if (tanganiGalatSesi(err, router)) return;
        setGalat(err?.message || "Gagal memuat ringkasan data dashboard.");
      } finally {
        if (aktif) setMemuat(false);
      }
    };

    muat();
    return () => {
      aktif = false;
    };
  }, [router]);

  const kartuStatistik = statistik
    ? [
        { label: "Berita", nilai: statistik.berita, href: "/kelola/berita" },
        { label: "Agenda", nilai: statistik.agenda, href: "/kelola/agenda" },
        { label: "Pengurus", nilai: statistik.pengurus, href: "/kelola/pengurus" },
        { label: "Program & Layanan", nilai: statistik.layanan, href: "/kelola/layanan" },
        { label: "Tautan", nilai: statistik.tautan, href: "/kelola/tautan" },
        {
          label: "Pesan Belum Dibaca",
          nilai: statistik.pesanBaru,
          href: "/kelola/pesan",
          sorot: statistik.pesanBaru > 0,
        },
      ]
    : [];

  return (
    <section>
      <div className="kelola-kepala">
        <div>
          <SplitHeading text="Dashboard Pengurus" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            Ringkasan konten situs dan pintasan pengelolaan data masjid.
          </p>
        </div>
        <Link href="/" className="tombol tombol-kecil tombol-garis-hijau">
          Buka Situs Publik
        </Link>
      </div>

      {galat && (
        <div className="pemberitahuan pemberitahuan-galat" role="alert">
          {galat}
        </div>
      )}

      <div className="stat-grid" aria-busy={memuat}>
        {memuat
          ? Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="stat-kartu stat-kartu-memuat">
                <span className="stat-skeleton" />
                <span className="stat-skeleton stat-skeleton-kecil" />
              </div>
            ))
          : kartuStatistik.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`stat-kartu ${item.sorot ? "stat-kartu-sorot" : ""}`}
              >
                <strong>{item.nilai}</strong>
                <span>{item.label}</span>
              </Link>
            ))}
      </div>

      <h2 className="kelola-subjudul">Kelola Konten</h2>
      <div className="grid">
        {MODUL.map((item) => (
          <article key={item.href} className="kartu kartu-isi kelola-modul-kartu">
            <h3>{item.judul}</h3>
            <p>{item.deskripsi}</p>
            <Link href={item.href} className="tombol tombol-kecil">
              Buka {item.judul}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
