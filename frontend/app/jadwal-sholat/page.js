import Link from "next/link";
import { ambilApi } from "@/lib/api";
import {
  adaptJadwalShalat,
  adaptKhgt,
} from "@/lib/adapters/jadwal-sholat";
import {
  formatTanggalMasehi,
  geserTanggal,
  tanggalHariIniJakarta,
} from "@/lib/format";
import SplitHeading from "@/components/SplitHeading";
import JadwalSholatPanel from "@/components/JadwalSholatPanel";

export const metadata = {
  title: "Jadwal Sholat",
  description: "Jadwal sholat harian dan kalender Hijriyah KHGT Masjid Al-Falah Baluwarti.",
};

function tanggalValid(nilai) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(nilai || ""))) return false;
  const tanggal = new Date(`${nilai}T00:00:00Z`);
  return !Number.isNaN(tanggal.getTime()) && tanggal.toISOString().slice(0, 10) === nilai;
}

export default async function JadwalSholatPage({ searchParams }) {
  const params = await searchParams;
  const hariIni = tanggalHariIniJakarta();
  const tanggal = tanggalValid(params?.tanggal) ? params.tanggal : hariIni;

  let jadwal = null;
  let khgt = null;
  let gagal = false;

  const [hasilJadwal, hasilKhgt] = await Promise.allSettled([
    ambilApi(`jadwal-shalat/?tanggal=${tanggal}`, { revalidate: 300 }),
    ambilApi(`khgt/?tanggal=${tanggal}`, { revalidate: 300 }),
  ]);

  if (hasilJadwal.status === "fulfilled") {
    jadwal = adaptJadwalShalat(hasilJadwal.value);
  } else {
    gagal = true;
  }

  if (hasilKhgt.status === "fulfilled") {
    khgt = adaptKhgt(hasilKhgt.value);
  }

  const tanggalTampil = formatTanggalMasehi(tanggal);
  const sebelumnya = geserTanggal(tanggal, -1);
  const berikutnya = geserTanggal(tanggal, 1);

  return (
    <section className="bagian jadwal-halaman">
      <div className="wadah">
        <div className="jadwal-kepala">
          <div>
            <p className="jadwal-eyebrow">Masjid Al-Falah Baluwarti</p>
            <SplitHeading text="Jadwal Sholat" as="h1" scrub={false} />
            <p className="meta" style={{ marginBottom: 0 }}>
              {jadwal?.lokasi || "Surakarta"}
              {jadwal?.zonaWaktu ? ` · ${jadwal.zonaWaktu}` : ""}
              {tanggalTampil ? ` · ${tanggalTampil}` : ""}
            </p>
          </div>

          <nav className="jadwal-nav-tanggal" aria-label="Navigasi tanggal jadwal sholat">
            <Link
              href={`/jadwal-sholat?tanggal=${sebelumnya}`}
              className="tombol tombol-kecil tombol-garis-hijau"
              rel="prev"
            >
              &larr; Sebelumnya
            </Link>
            {tanggal !== hariIni && (
              <Link href="/jadwal-sholat" className="tombol tombol-kecil">
                Hari Ini
              </Link>
            )}
            <Link
              href={`/jadwal-sholat?tanggal=${berikutnya}`}
              className="tombol tombol-kecil tombol-garis-hijau"
              rel="next"
            >
              Berikutnya &rarr;
            </Link>
          </nav>
        </div>

        {jadwal ? (
          <JadwalSholatPanel
            jadwal={jadwal}
            khgt={khgt}
            tanggal={tanggal}
            hariIni={hariIni}
          />
        ) : (
          <div className="kartu kartu-isi jadwal-galat" role="status">
            <h2>Jadwal sholat belum dapat dimuat</h2>
            <p style={{ marginBottom: 0 }}>
              {gagal
                ? "Layanan jadwal sholat sedang tidak dapat dihubungi. Silakan muat ulang halaman beberapa saat lagi."
                : "Data jadwal sholat untuk tanggal ini belum tersedia."}
            </p>
          </div>
        )}

        <div className="kartu kartu-isi jadwal-catatan">
          <h2>Keterangan</h2>
          <p style={{ marginBottom: "0.5rem" }}>
            Jadwal sholat dihitung berdasarkan koordinat lokasi masjid dan zona waktu
            setempat. Waktu Imsak, Terbit, dan Dhuha ditampilkan sebagai panduan
            tambahan; waktu shalat wajib ditandai dengan sorotan.
          </p>
          <p className="meta" style={{ marginBottom: 0 }}>
            Sumber data:
            {" "}
            {jadwal?.sumber === "khgt_api"
              ? "API KHGT Muhammadiyah"
              : "kalkulasi astronomis lokal"}
            {khgt?.standar ? ` · Kalender Hijriyah: ${khgt.standar}` : ""}
            {khgt?.sumber === "kalkulasi_cadangan"
              ? " · Kalender Hijriyah memakai kalkulasi cadangan."
              : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
