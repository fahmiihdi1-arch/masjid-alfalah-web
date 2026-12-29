"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ambilSemuaHalaman, tanganiGalatSesi } from "@/lib/admin";
import { adaptAgenda } from "@/lib/adapters/agenda";
import { adaptBerita } from "@/lib/adapters/berita";
import {
  adaptLayanan,
  adaptPesan,
  adaptPengurus,
  adaptTautan,
} from "@/lib/adapters/konten";
import { formatJam, formatTanggalPendek } from "@/lib/format";
import { urlGambar } from "@/lib/media";
import { usePenggunaKelola } from "@/components/kelola/PenggunaKelolaContext";
import Ikon from "@/components/kelola/Ikon";

const MODUL = [
  {
    href: "/kelola/berita",
    judul: "Berita",
    deskripsi: "Tulis, sunting, dan atur publikasi berita masjid.",
    ikon: "berita",
    kunci: "berita",
  },
  {
    href: "/kelola/agenda",
    judul: "Agenda Kegiatan",
    deskripsi: "Jadwalkan kajian, majelis taklim, dan kegiatan masjid.",
    ikon: "agenda",
    kunci: "agenda",
  },
  {
    href: "/kelola/profil",
    judul: "Profil Masjid",
    deskripsi: "Perbarui identitas, sejarah, visi misi, dan kontak.",
    ikon: "profil",
  },
  {
    href: "/kelola/pengurus",
    judul: "Pengurus",
    deskripsi: "Kelola struktur pengurus, periode, dan foto.",
    ikon: "pengurus",
    kunci: "pengurus",
  },
  {
    href: "/kelola/layanan",
    judul: "Program & Layanan",
    deskripsi: "Atur program unggulan dan layanan jamaah.",
    ikon: "layanan",
    kunci: "layanan",
  },
  {
    href: "/kelola/tautan",
    judul: "Tautan Terkait",
    deskripsi: "Kelola tautan penting yang tampil di footer situs.",
    ikon: "tautan",
    kunci: "tautan",
  },
  {
    href: "/kelola/pesan",
    judul: "Pesan Masuk",
    deskripsi: "Baca dan tindak lanjuti pesan dari jamaah.",
    ikon: "pesan",
    kunci: "pesan",
  },
];

function inisial(nama) {
  const bagian = String(nama || "Pengurus")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  return bagian.map((kata) => kata.charAt(0).toUpperCase()).join("") || "P";
}

function tanggalJakarta(iso) {
  const tanggal = new Date(iso);
  if (Number.isNaN(tanggal.getTime())) return "";
  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .formatToParts(tanggal)
    .reduce((hasil, item) => ({ ...hasil, [item.type]: item.value }), {});

  if (!bagian.year || !bagian.month || !bagian.day) return "";
  return `${bagian.year}-${bagian.month}-${bagian.day}`;
}

function tanggalDariKunci(kunci) {
  return new Date(`${kunci}T12:00:00Z`);
}

function labelHari(kunci) {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "UTC",
    weekday: "short",
  }).format(tanggalDariKunci(kunci));
}

function angkaHari(kunci) {
  return Number(kunci.slice(8, 10));
}

function pekanSekitar(kunci) {
  const tanggal = new Date(`${kunci}T00:00:00Z`);
  const hari = tanggal.getUTCDay();
  const offsetSenin = (hari + 6) % 7;
  const mulai = new Date(tanggal);
  mulai.setUTCDate(tanggal.getUTCDate() - offsetSenin);

  return Array.from({ length: 7 }, (_, indeks) => {
    const hariKe = new Date(mulai);
    hariKe.setUTCDate(mulai.getUTCDate() + indeks);
    return hariKe.toISOString().slice(0, 10);
  });
}

function labelBulan(iso) {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

function OrnamenBunga({ className }) {
  const kelopak = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg
      className={className}
      viewBox="0 0 280 280"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(140 140)">
        {kelopak.map((derajat) => (
          <path
            key={derajat}
            d="M0 0C24-30 24-76 0-102C-24-76-24-30 0 0Z"
            transform={`rotate(${derajat})`}
            fill="currentColor"
            opacity="0.34"
          />
        ))}
        <circle r="24" fill="currentColor" opacity="0.4" />
        <circle r="48" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      </g>
    </svg>
  );
}

function DashboardSkeleton() {
  return (
    <div className="dash-grid" aria-hidden="true">
      <div className="dash-kiri">
        <div className="dash-banner dash-banner-skeleton">
          <div className="dash-banner-isi">
            <span className="dash-skeleton dash-skel-pendek" />
            <span className="dash-skeleton dash-skel-judul" />
            <span className="dash-skeleton dash-skel-teks" />
            <span className="dash-skeleton dash-skel-tombol" />
          </div>
        </div>

        <div className="dash-trio">
          {[0, 1, 2].map((item) => (
            <div key={item} className="dash-card dash-kartu-kecil">
              <div className="dash-kartu-kepala">
                <span className="dash-skeleton dash-skel-label" />
                <span className="dash-skeleton dash-skel-bulat" />
              </div>
              <span className="dash-skeleton dash-skel-angka" />
              <span className="dash-skeleton dash-skel-teks" />
              <span className="dash-skeleton dash-skel-progres" />
            </div>
          ))}
        </div>

        <div className="dash-bawah">
          {[0, 1].map((item) => (
            <div key={item} className="dash-card dash-kartu-skeleton-tinggi">
              <div className="dash-kartu-kepala">
                <span className="dash-skeleton dash-skel-label" />
              </div>
              <span className="dash-skeleton dash-skel-angka" />
              <div className="dash-statistik-kotak">
                <span className="dash-skeleton dash-skel-kotak" />
                <span className="dash-skeleton dash-skel-kotak" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="dash-kanan">
        {[0, 1, 2].map((item) => (
          <div key={item} className="dash-card dash-kartu-skeleton-kartu">
            <div className="dash-kartu-kepala">
              <span className="dash-skeleton dash-skel-label" />
            </div>
            <span className="dash-skeleton dash-skel-teks" />
            <span className="dash-skeleton dash-skel-teks dash-skel-teks-pendek" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardKelolaPage() {
  const router = useRouter();
  const pengguna = usePenggunaKelola();

  const [statistik, setStatistik] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");
  const [percobaan, setPercobaan] = useState(0);
  const [filterPesan, setFilterPesan] = useState("semua");

  useEffect(() => {
    let aktif = true;

    const muat = async () => {
      try {
        const [
          beritaMentah,
          agendaMentah,
          pengurusMentah,
          layananMentah,
          tautanMentah,
          pesanMentah,
        ] = await Promise.all([
          ambilSemuaHalaman("kelola/berita/"),
          ambilSemuaHalaman("kelola/agenda/"),
          ambilSemuaHalaman("kelola/pengurus/"),
          ambilSemuaHalaman("kelola/layanan/"),
          ambilSemuaHalaman("kelola/tautan/"),
          ambilSemuaHalaman("kelola/pesan/"),
        ]);

        if (!aktif) return;

        const berita = beritaMentah.map(adaptBerita).filter(Boolean);
        const agenda = agendaMentah.map(adaptAgenda).filter(Boolean);
        const pengurus = pengurusMentah.map(adaptPengurus).filter(Boolean);
        const layanan = layananMentah.map(adaptLayanan).filter(Boolean);
        const tautan = tautanMentah.map(adaptTautan).filter(Boolean);
        const pesan = pesanMentah.map(adaptPesan).filter(Boolean);

        const sekarang = Date.now();
        const agendaMendatang = agenda
          .filter((item) => {
            const waktu = item.tanggalMulai
              ? new Date(item.tanggalMulai).getTime()
              : NaN;
            return Number.isFinite(waktu) && waktu >= sekarang;
          })
          .sort(
            (a, b) =>
              new Date(a.tanggalMulai).getTime() -
              new Date(b.tanggalMulai).getTime()
          );

        const beritaTerbit = berita.filter(
          (item) => item.status === "terbit"
        ).length;

        setStatistik({
          jumlah: {
            berita: berita.length,
            agenda: agenda.length,
            pengurus: pengurus.length,
            layanan: layanan.length,
            tautan: tautan.length,
            pesan: pesan.length,
          },
          beritaTerbit,
          beritaDraf: berita.length - beritaTerbit,
          pesanBelumDibaca: pesan.filter((item) => !item.sudahDibaca).length,
          totalKonten:
            berita.length +
            agenda.length +
            pengurus.length +
            layanan.length +
            tautan.length,
          agendaMendatang,
          pengurus,
          pesan,
        });
        setGalat("");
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
  }, [router, percobaan]);

  const handleCobaLagi = () => {
    setMemuat(true);
    setGalat("");
    setPercobaan((nilai) => nilai + 1);
  };

  const namaPengguna =
    [pengguna?.first_name, pengguna?.last_name].filter(Boolean).join(" ") ||
    pengguna?.username ||
    "Pengurus";

  const jumlah = statistik?.jumlah;
  const agendaMendatang = statistik?.agendaMendatang || [];
  const agendaBerikutnya = agendaMendatang[0] || null;
  const pengurus = statistik?.pengurus || [];
  const pesan = statistik?.pesan || [];

  const kunciAgenda = new Set(
    agendaMendatang.map((item) => tanggalJakarta(item.tanggalMulai)).filter(Boolean)
  );
  const kunciAcuan = agendaBerikutnya
    ? tanggalJakarta(agendaBerikutnya.tanggalMulai)
    : "";
  const pekan = kunciAcuan ? pekanSekitar(kunciAcuan) : [];

  const persenTerbit = jumlah?.berita
    ? Math.round((statistik.beritaTerbit / jumlah.berita) * 100)
    : 0;
  const persenPesanBaru = jumlah?.pesan
    ? Math.round((statistik.pesanBelumDibaca / jumlah.pesan) * 100)
    : 0;

  const daftarPesan =
    filterPesan === "baru"
      ? pesan.filter((item) => !item.sudahDibaca)
      : pesan;
  const pesanTampil = daftarPesan.slice(0, 4);

  return (
    <section className="dash" aria-busy={memuat}>
      <header className="dash-header">
        <div>
          <p className="dash-eyebrow">Dashboard Pengurus</p>
          <h1>Ringkasan Masjid Al-Falah</h1>
          <p>Pantau konten, agenda, dan pesan jamaah dalam satu tempat.</p>
        </div>
        <div className="dash-user" title={`Masuk sebagai ${namaPengguna}`}>
          <span className="dash-user-avatar" aria-hidden="true">
            {inisial(namaPengguna)}
          </span>
          <span>{namaPengguna}</span>
        </div>
      </header>

      {galat && (
        <div className="pemberitahuan pemberitahuan-galat dash-galat" role="alert">
          <span>{galat}</span>
          <button
            type="button"
            className="tombol tombol-kecil tombol-sekunder"
            onClick={handleCobaLagi}
          >
            Coba Lagi
          </button>
        </div>
      )}

      {memuat ? (
        <DashboardSkeleton />
      ) : statistik ? (
        <>
          <div className="dash-grid">
            <div className="dash-kiri">
              <article className="dash-banner">
                <div className="dash-banner-isi">
                  <p className="dash-banner-eyebrow">Selamat datang kembali</p>
                  <h2>Assalamu’alaikum, {namaPengguna}</h2>
                  <p>
                    Kelola informasi masjid dengan mudah agar jamaah selalu
                    mendapatkan kabar terbaru.
                  </p>
                  <div className="dash-banner-aksi">
                    <Link
                      href="/kelola/berita"
                      className="tombol tombol-kecil"
                    >
                      <Ikon nama="tambah" ukuran={16} />
                      Tulis Berita
                    </Link>
                    <Link
                      href="/kelola/agenda"
                      className="tombol tombol-kecil tombol-garis-hijau"
                    >
                      <Ikon nama="agenda" ukuran={16} />
                      Tambah Agenda
                    </Link>
                  </div>
                </div>
                <OrnamenBunga className="dash-banner-ornamen" />
              </article>

              <div className="dash-trio">
                <article className="dash-card dash-kartu-kecil dash-pengurus">
                  <div className="dash-kartu-kepala">
                    <h2>Pengurus</h2>
                    <Link
                      href="/kelola/pengurus"
                      className="dash-tautan-ikon"
                      aria-label="Kelola pengurus"
                    >
                      <Ikon nama="panah" ukuran={15} />
                    </Link>
                  </div>

                  {pengurus.length > 0 ? (
                    <>
                      <div className="dash-avatar-tumpuk">
                        {pengurus.slice(0, 4).map((orang, indeks) => {
                          const foto = orang.foto ? urlGambar(orang.foto) : "";
                          return (
                            <span
                              key={orang.id ?? indeks}
                              className="dash-avatar"
                              title={orang.nama}
                            >
                              {foto ? (
                                <img
                                  src={foto}
                                  alt={orang.nama}
                                  width={40}
                                  height={40}
                                  loading="lazy"
                                />
                              ) : (
                                <span aria-hidden="true">
                                  {inisial(orang.nama)}
                                </span>
                              )}
                            </span>
                          );
                        })}
                        {pengurus.length > 4 && (
                          <span className="dash-avatar dash-avatar-lebih">
                            +{pengurus.length - 4}
                          </span>
                        )}
                      </div>
                      <div className="dash-avatar-nama" aria-hidden="true">
                        {pengurus.slice(0, 3).map((orang, indeks) => (
                          <span key={orang.id ?? indeks}>
                            {orang.nama.split(" ")[0]}
                          </span>
                        ))}
                      </div>
                      <p className="dash-kartu-kaki">
                        {pengurus.length} pengurus terdaftar
                      </p>
                    </>
                  ) : (
                    <div className="dash-kosong dash-kosong-kompak">
                      <p>Belum ada data pengurus.</p>
                      <Link href="/kelola/pengurus" className="dash-tautan-kecil">
                        Tambah pengurus
                      </Link>
                    </div>
                  )}
                </article>

                <article className="dash-card dash-kartu-kecil dash-berita">
                  <div className="dash-kartu-kepala">
                    <h2>Berita</h2>
                    <Link
                      href="/kelola/berita"
                      className="dash-tautan-ikon"
                      aria-label="Kelola berita"
                    >
                      <Ikon nama="panah" ukuran={15} />
                    </Link>
                  </div>
                  <p className="dash-angka-besar">{jumlah.berita}</p>
                  <p className="dash-kartu-label">artikel tersimpan</p>
                  <div
                    className="dash-progres"
                    role="img"
                    aria-label={`${persenTerbit}% berita sudah terbit`}
                  >
                    <span
                      className="dash-progres-isi"
                      style={{ "--nilai": persenTerbit / 100 }}
                    />
                  </div>
                  <div className="dash-rincian">
                    <span>
                      <i className="dash-titik dash-titik-hijau" aria-hidden="true" />
                      {statistik.beritaTerbit} terbit
                    </span>
                    <span>
                      <i className="dash-titik dash-titik-emas" aria-hidden="true" />
                      {statistik.beritaDraf} draf
                    </span>
                  </div>
                </article>

                <article className="dash-card dash-kartu-kecil dash-pesan-stat">
                  <div className="dash-kartu-kepala">
                    <h2>Pesan Masuk</h2>
                    <Link
                      href="/kelola/pesan"
                      className="dash-tautan-ikon"
                      aria-label="Kelola pesan masuk"
                    >
                      <Ikon nama="panah" ukuran={15} />
                    </Link>
                  </div>
                  <p className="dash-angka-besar">{statistik.pesanBelumDibaca}</p>
                  <p className="dash-kartu-label">
                    belum dibaca dari {jumlah.pesan} pesan
                  </p>
                  <div
                    className="dash-progres"
                    role="img"
                    aria-label={`${statistik.pesanBelumDibaca} pesan belum dibaca`}
                  >
                    <span
                      className="dash-progres-isi dash-progres-isi-emas"
                      style={{ "--nilai": persenPesanBaru / 100 }}
                    />
                  </div>
                  <div className="dash-rincian">
                    <span>
                      <i className="dash-titik dash-titik-emas" aria-hidden="true" />
                      {statistik.pesanBelumDibaca} baru
                    </span>
                    <span>
                      <i className="dash-titik dash-titik-hijau" aria-hidden="true" />
                      {jumlah.pesan - statistik.pesanBelumDibaca} dibaca
                    </span>
                  </div>
                </article>
              </div>

              <div className="dash-bawah">
                <article className="dash-card dash-statistik">
                  <div className="dash-kartu-kepala">
                    <h2>Statistik Konten</h2>
                    <span className="dash-lencana dash-lencana-lembut">
                      Ringkasan
                    </span>
                  </div>
                  <div className="dash-statistik-utama">
                    <strong>{statistik.totalKonten}</strong>
                    <span>total konten tersimpan</span>
                  </div>
                  <div className="dash-statistik-kotak">
                    <div className="dash-kotak-stat">
                      <span className="dash-kotak-ikon">
                        <Ikon nama="berita" ukuran={18} />
                      </span>
                      <strong>{statistik.beritaTerbit}</strong>
                      <span>Berita terbit</span>
                    </div>
                    <div className="dash-kotak-stat">
                      <span className="dash-kotak-ikon">
                        <Ikon nama="agenda" ukuran={18} />
                      </span>
                      <strong>{agendaMendatang.length}</strong>
                      <span>Agenda mendatang</span>
                    </div>
                  </div>
                </article>

                <article className="dash-card dash-pintasan">
                  <OrnamenBunga className="dash-pintasan-ornamen" />
                  <div className="dash-pintasan-isi">
                    <p className="dash-label-kecil">Pintasan cepat</p>
                    <h2>Bagikan kabar terbaru masjid</h2>
                    <p>
                      Tulis berita atau jadwalkan kegiatan agar jamaah selalu
                      terhubung.
                    </p>
                    <div className="dash-pintasan-aksi">
                      <Link
                        href="/kelola/berita"
                        className="tombol tombol-kecil"
                      >
                        Tulis Berita
                      </Link>
                      <Link
                        href="/kelola/agenda"
                        className="tombol tombol-kecil tombol-garis-hijau"
                      >
                        Tambah Agenda
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            <div className="dash-kanan">
              <article className="dash-card dash-kalender">
                <div className="dash-kalender-kepala">
                  <h2>
                    {agendaBerikutnya
                      ? labelBulan(agendaBerikutnya.tanggalMulai)
                      : "Kalender Agenda"}
                  </h2>
                  {agendaMendatang.length > 0 && (
                    <span className="dash-lencana dash-lencana-lembut">
                      {agendaMendatang.length} mendatang
                    </span>
                  )}
                </div>

                {agendaBerikutnya ? (
                  <>
                    <div
                      className="dash-pekan"
                      role="list"
                      aria-label="Pekan agenda terdekat"
                    >
                      {pekan.map((kunci) => {
                        const aktif = kunci === kunciAcuan;
                        const adaAgenda = kunciAgenda.has(kunci);
                        return (
                          <div
                            key={kunci}
                            className={`dash-hari ${aktif ? "aktif" : ""} ${
                              adaAgenda ? "ada-agenda" : ""
                            }`}
                            role="listitem"
                            aria-current={aktif ? "date" : undefined}
                          >
                            <span>{labelHari(kunci)}</span>
                            <strong>{angkaHari(kunci)}</strong>
                          </div>
                        );
                      })}
                    </div>

                    <div className="dash-kalender-agenda">
                      <p className="dash-label-kecil">Agenda berikutnya</p>
                      <strong>{agendaBerikutnya.judul}</strong>
                      <div className="dash-agenda-meta">
                        <span>
                          <Ikon nama="jam" ukuran={13} />
                          {formatTanggalPendek(
                            agendaBerikutnya.tanggalMulai
                          )}{" "}
                          · {formatJam(agendaBerikutnya.tanggalMulai)} WIB
                        </span>
                        {agendaBerikutnya.lokasi && (
                          <span>
                            <Ikon nama="lokasi" ukuran={13} />
                            {agendaBerikutnya.lokasi}
                          </span>
                        )}
                      </div>
                      <Link href="/kelola/agenda" className="dash-tautan-kecil">
                        Kelola agenda
                        <Ikon nama="panah" ukuran={14} />
                      </Link>
                    </div>
                  </>
                ) : (
                  <div className="dash-kosong dash-kosong-kompak">
                    <span className="dash-kosong-ikon">
                      <Ikon nama="agenda" ukuran={22} />
                    </span>
                    <p>Belum ada agenda mendatang.</p>
                    <Link href="/kelola/agenda" className="dash-tautan-kecil">
                      Tambah agenda
                      <Ikon nama="panah" ukuran={14} />
                    </Link>
                  </div>
                )}
              </article>

              <article className="dash-card dash-agenda">
                <div className="dash-kartu-kepala">
                  <h2>Agenda Terdekat</h2>
                  <Link
                    href="/kelola/agenda"
                    className="dash-tautan-ikon"
                    aria-label="Kelola agenda"
                  >
                    <Ikon nama="panah" ukuran={15} />
                  </Link>
                </div>

                {agendaMendatang.length > 0 ? (
                  <ul className="dash-daftar">
                    {agendaMendatang.slice(0, 3).map((item) => {
                      const kunci = tanggalJakarta(item.tanggalMulai);
                      return (
                        <li key={item.id} className="dash-agenda-item">
                          <span className="dash-agenda-tanggal" aria-hidden="true">
                            <span>{kunci ? labelHari(kunci) : "-"}</span>
                            <strong>{kunci ? angkaHari(kunci) : "--"}</strong>
                          </span>
                          <span className="dash-agenda-isi">
                            <strong>{item.judul}</strong>
                            <span className="dash-agenda-meta">
                              <span>
                                <Ikon nama="jam" ukuran={13} />
                                {formatTanggalPendek(item.tanggalMulai)} ·{" "}
                                {formatJam(item.tanggalMulai)} WIB
                              </span>
                              {item.lokasi && (
                                <span>
                                  <Ikon nama="lokasi" ukuran={13} />
                                  {item.lokasi}
                                </span>
                              )}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="dash-kosong dash-kosong-kompak">
                    <span className="dash-kosong-ikon">
                      <Ikon nama="agenda" ukuran={22} />
                    </span>
                    <p>Belum ada agenda mendatang.</p>
                  </div>
                )}
              </article>

              <article className="dash-card dash-pesan-terbaru">
                <div className="dash-kartu-kepala">
                  <h2>Pesan Masuk</h2>
                  {statistik.pesanBelumDibaca > 0 && (
                    <span className="dash-lencana dash-lencana-emas">
                      {statistik.pesanBelumDibaca} baru
                    </span>
                  )}
                </div>

                <div
                  className="dash-tabs"
                  role="group"
                  aria-label="Filter pesan masuk"
                >
                  <button
                    type="button"
                    className={filterPesan === "semua" ? "aktif" : ""}
                    aria-pressed={filterPesan === "semua"}
                    onClick={() => setFilterPesan("semua")}
                  >
                    Semua <span>{jumlah.pesan}</span>
                  </button>
                  <button
                    type="button"
                    className={filterPesan === "baru" ? "aktif" : ""}
                    aria-pressed={filterPesan === "baru"}
                    onClick={() => setFilterPesan("baru")}
                  >
                    Belum dibaca <span>{statistik.pesanBelumDibaca}</span>
                  </button>
                </div>

                {pesanTampil.length > 0 ? (
                  <ul className="dash-pesan-daftar">
                    {pesanTampil.map((item) => (
                      <li key={item.id}>
                        <Link href="/kelola/pesan" className="dash-pesan-item">
                          <span
                            className={`dash-avatar-inisial ${
                              !item.sudahDibaca ? "belum-dibaca" : ""
                            }`}
                            aria-hidden="true"
                          >
                            {inisial(item.nama)}
                          </span>
                          <span className="dash-pesan-isi">
                            <span className="dash-pesan-atas">
                              <strong>{item.nama}</strong>
                              {!item.sudahDibaca && (
                                <span className="dash-lencana dash-lencana-emas">
                                  Baru
                                </span>
                              )}
                            </span>
                            <span className="dash-pesan-subjek">{item.subjek}</span>
                            <span className="dash-pesan-cuplik">{item.pesan}</span>
                          </span>
                          <time
                            className="dash-pesan-waktu"
                            dateTime={item.waktuKirim || undefined}
                          >
                            {item.waktuKirim
                              ? formatTanggalPendek(item.waktuKirim)
                              : ""}
                          </time>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="dash-kosong dash-kosong-kompak">
                    <span className="dash-kosong-ikon">
                      <Ikon nama="pesan" ukuran={22} />
                    </span>
                    <p>
                      {filterPesan === "baru"
                        ? "Tidak ada pesan belum dibaca."
                        : "Belum ada pesan masuk."}
                    </p>
                  </div>
                )}

                <Link href="/kelola/pesan" className="dash-tautan-bawah">
                  Lihat semua pesan
                  <Ikon nama="panah" ukuran={15} />
                </Link>
              </article>
            </div>
          </div>

          <section className="dash-modul-bagian" aria-labelledby="judul-modul">
            <div className="dash-bagian-kepala">
              <div>
                <p className="dash-eyebrow">Akses cepat</p>
                <h2 id="judul-modul">Modul Pengelolaan</h2>
              </div>
              <span className="dash-bagian-info">
                {statistik.totalKonten} item tersimpan
              </span>
            </div>

            <div className="dash-modul-grid">
              {MODUL.map((item) => {
                const nilai =
                  item.kunci && jumlah ? jumlah[item.kunci] : null;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="dash-modul"
                  >
                    <span className="dash-modul-ikon">
                      <Ikon nama={item.ikon} ukuran={19} />
                    </span>
                    <span className="dash-modul-isi">
                      <span className="dash-modul-judul">
                        {item.judul}
                        {typeof nilai === "number" && (
                          <span className="dash-modul-jumlah">{nilai}</span>
                        )}
                      </span>
                      <span className="dash-modul-desc">{item.deskripsi}</span>
                    </span>
                    <Ikon
                      nama="panah"
                      ukuran={16}
                      className="dash-modul-panah"
                    />
                  </Link>
                );
              })}
            </div>
          </section>
        </>
      ) : null}
    </section>
  );
}
