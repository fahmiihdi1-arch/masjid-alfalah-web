"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ambilApi } from "@/lib/api";
import { adaptJadwalShalat, adaptKhgt } from "@/lib/adapters/jadwal-sholat";
import { formatTanggalMasehi } from "@/lib/format";

const WAKTU_UTAMA = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];
const LABEL_WAKTU = {
  subuh: "Subuh",
  dzuhur: "Dzuhur",
  ashar: "Ashar",
  maghrib: "Maghrib",
  isya: "Isya",
};

export default function BarisJadwalKhgt({ kota = "Surakarta" }) {
  const [jadwal, setJadwal] = useState(null);
  const [khgt, setKhgt] = useState(null);
  const [memuat, setMemuat] = useState(true);

  useEffect(() => {
    let aktif = true;
    const queryJadwal = kota
      ? `jadwal-shalat/?kota=${encodeURIComponent(kota)}`
      : "jadwal-shalat/";

    Promise.allSettled([
      ambilApi(queryJadwal, { revalidate: 300, timeoutMs: 6000 }),
      ambilApi("khgt/", { revalidate: 300, timeoutMs: 6000 }),
    ]).then(([rJadwal, rKhgt]) => {
      if (!aktif) return;

      if (rJadwal.status === "fulfilled") {
        setJadwal(adaptJadwalShalat(rJadwal.value));
      }
      if (rKhgt.status === "fulfilled") {
        setKhgt(adaptKhgt(rKhgt.value));
      }
      setMemuat(false);
    });

    return () => {
      aktif = false;
    };
  }, [kota]);

  const teksMasehi = jadwal?.tanggal
    ? formatTanggalMasehi(jadwal.tanggal)
    : khgt?.tanggalMasehi
      ? formatTanggalMasehi(khgt.tanggalMasehi)
      : "";
  const teksHijriyah = khgt?.tanggalHijriyah || "";
  const lokasi = jadwal?.lokasi || kota;
  const zona = jadwal?.zonaWaktu ? ` (${jadwal.zonaWaktu})` : "";

  return (
    <section className="strip-jadwal" aria-label="Jadwal Shalat dan Kalender KHGT">
      <div className="wadah strip-jadwal-isi">
        <div className="strip-jadwal-info">
          <p className="strip-jadwal-label">Kalender Masehi &amp; Hijriyah (KHGT)</p>

          {memuat ? (
            <p className="strip-jadwal-status">Memuat jadwal shalat...</p>
          ) : (
            <div className="strip-jadwal-tanggal">
              {teksMasehi && <strong>{teksMasehi}</strong>}
              {teksMasehi && teksHijriyah && <span aria-hidden="true">•</span>}
              {teksHijriyah && <span className="strip-jadwal-hijriyah">{teksHijriyah}</span>}
            </div>
          )}

          <p className="strip-jadwal-lokasi">
            {lokasi}
            {zona}
            {!memuat && !jadwal ? " · Jadwal shalat belum tersedia" : ""}
          </p>
        </div>

        <div className="strip-jadwal-waktu">
          {WAKTU_UTAMA.map((kunci) => (
            <div key={kunci} className="strip-waktu-kartu">
              <span>{LABEL_WAKTU[kunci]}</span>
              <strong>{jadwal?.jadwal?.[kunci] || "--:--"}</strong>
            </div>
          ))}
        </div>

        <Link href="/jadwal-sholat" className="strip-jadwal-tautan">
          Jadwal lengkap &rarr;
        </Link>
      </div>
    </section>
  );
}
