"use client";

import { useEffect, useMemo, useState } from "react";
import {
  URUTAN_WAKTU_SHALAT,
  WAKTU_WAJIB_SHALAT,
} from "@/lib/adapters/jadwal-sholat";

function keDateWib(tanggal, jam) {
  if (!tanggal || !jam) return null;
  const hasil = new Date(`${tanggal}T${jam}:00+07:00`);
  return Number.isNaN(hasil.getTime()) ? null : hasil;
}

function formatSisa(milidetik) {
  const totalDetik = Math.max(0, Math.floor(milidetik / 1000));
  const jam = Math.floor(totalDetik / 3600);
  const menit = Math.floor((totalDetik % 3600) / 60);
  const detik = totalDetik % 60;
  const bagian = [];
  if (jam > 0) bagian.push(`${jam} jam`);
  bagian.push(`${menit} menit`, `${detik} detik`);
  return bagian.join(" ");
}

export default function JadwalSholatPanel({ jadwal, khgt, tanggal, hariIni }) {
  const [sekarang, setSekarang] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setSekarang(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const daftarWaktu = useMemo(
    () =>
      URUTAN_WAKTU_SHALAT.map((item) => ({
        ...item,
        nilai: jadwal?.jadwal?.[item.kunci] || null,
        wajib: WAKTU_WAJIB_SHALAT.includes(item.kunci),
      })),
    [jadwal]
  );

  const tanggalTerpilih = tanggal || jadwal?.tanggal || "";
  const adalahHariIni = tanggalTerpilih === hariIni;

  const { berikutnya, shalatAktif } = useMemo(() => {
    const waktuWajib = daftarWaktu
      .filter((item) => item.wajib && item.nilai)
      .map((item) => ({
        ...item,
        waktu: keDateWib(tanggalTerpilih, item.nilai),
      }))
      .filter((item) => item.waktu);

    if (!waktuWajib.length) {
      return { berikutnya: null, shalatAktif: null };
    }

    let aktif = null;
    let target = null;

    for (const item of waktuWajib) {
      if (item.waktu.getTime() <= sekarang.getTime()) {
        aktif = item;
      } else if (!target) {
        target = item;
      }
    }

    return { berikutnya: target, shalatAktif: aktif };
  }, [daftarWaktu, tanggalTerpilih, sekarang]);

  const sisaMenujuBerikutnya =
    adalahHariIni && berikutnya ? berikutnya.waktu.getTime() - sekarang.getTime() : null;

  return (
    <div className="jadwal-panel">
      <div className="jadwal-ringkas">
        <div className="jadwal-ringkas-kartu jadwal-ringkas-utama">
          <p className="jadwal-ringkas-label">
            {adalahHariIni ? "Menuju waktu shalat berikutnya" : "Jadwal tanggal terpilih"}
          </p>
          {adalahHariIni ? (
            berikutnya ? (
              <>
                <strong className="jadwal-ringkas-waktu">{berikutnya.label}</strong>
                <span className="jadwal-ringkas-jam">{berikutnya.nilai} WIB</span>
                <span
                  className="jadwal-countdown"
                  aria-live="polite"
                  suppressHydrationWarning
                >
                  {formatSisa(sisaMenujuBerikutnya)}
                </span>
              </>
            ) : (
              <strong className="jadwal-ringkas-selesai">
                Seluruh waktu shalat wajib hari ini telah lewat.
              </strong>
            )
          ) : (
            <>
              <strong className="jadwal-ringkas-tanggal">
                {jadwal?.lokasi || "Surakarta"}
              </strong>
              <span className="jadwal-ringkas-jam">
                {tanggalTerpilih < hariIni
                  ? "Jadwal hari yang telah berlalu"
                  : "Jadwal hari yang akan datang"}
              </span>
            </>
          )}
        </div>

        <div className="jadwal-ringkas-kartu jadwal-ringkas-khgt">
          <p className="jadwal-ringkas-label">Kalender Hijriyah (KHGT)</p>
          {khgt?.tanggalHijriyah ? (
            <>
              <strong className="jadwal-ringkas-hijriyah">{khgt.tanggalHijriyah}</strong>
              {khgt.masehiFormatted && (
                <span className="jadwal-ringkas-jam">{khgt.masehiFormatted}</span>
              )}
            </>
          ) : (
            <span className="jadwal-ringkas-jam">
              Kalender Hijriyah belum tersedia untuk tanggal ini.
            </span>
          )}
        </div>
      </div>

      <ol className="jadwal-daftar">
        {daftarWaktu.map((item) => {
          const aktif = adalahHariIni && shalatAktif?.kunci === item.kunci;
          const berikut = adalahHariIni && berikutnya?.kunci === item.kunci;
          const kelas = [
            "jadwal-waktu-kartu",
            item.wajib ? "jadwal-waktu-wajib" : "",
            aktif ? "jadwal-waktu-aktif" : "",
            berikut ? "jadwal-waktu-berikutnya" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li key={item.kunci} className={kelas}>
              <div className="jadwal-waktu-nama">
                <span>{item.label}</span>
                {item.wajib && <span className="jadwal-waktu-tanda">Wajib</span>}
                {aktif && <span className="jadwal-waktu-tanda jadwal-waktu-tanda-aktif">Saat ini</span>}
                {berikut && <span className="jadwal-waktu-tanda jadwal-waktu-tanda-aktif">Berikutnya</span>}
              </div>
              <strong className="jadwal-waktu-nilai">
                {item.nilai || "--:--"}
              </strong>
              <span className="jadwal-waktu-zona">
                {item.nilai ? jadwal?.zonaWaktu || "WIB" : "tidak tersedia"}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
