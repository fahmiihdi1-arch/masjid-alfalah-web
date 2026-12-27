"use client";

import { useEffect, useState } from "react";
import { ambilApi } from "@/lib/api";

async function panggilEndpoint(path, options = {}) {
  if (typeof ambilApi === "function") {
    return ambilApi(path, options);
  }

  const baseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "https://alfalah.pythonanywhere.com/api"
  ).replace(/\/+$/, "");

  const res = await fetch(`${baseUrl}/${path.replace(/^\/+/, "")}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: options.body,
  });

  if (!res.ok) {
    const teksError = await res.text();
    throw new Error(teksError || `HTTP ${res.status}`);
  }

  return res.json();
}

function ekstrakWaktuShalat(payload) {
  if (!payload) return {};
  if (payload.jadwal && typeof payload.jadwal === "object") {
    return payload.jadwal;
  }
  if (payload.data && typeof payload.data === "object") {
    if (payload.data.jadwal && typeof payload.data.jadwal === "object") {
      return payload.data.jadwal;
    }
    return payload.data;
  }
  return {};
}

function ekstrakTeksKhgt(payload) {
  if (!payload) return "";
  if (typeof payload.tanggal_hijriyah === "string" && payload.tanggal_hijriyah) {
    return payload.tanggal_hijriyah;
  }
  if (typeof payload.khgt === "string" && payload.khgt) {
    return payload.khgt;
  }
  if (payload.khgt && typeof payload.khgt === "object") {
    return (
      payload.khgt.tanggal_hijriyah ||
      payload.khgt.tanggal ||
      payload.khgt.formatted ||
      JSON.stringify(payload.khgt)
    );
  }
  if (payload.detail && typeof payload.detail === "object") {
    const { hari_ke, bulan_hijriyah, tahun_hijriyah } = payload.detail;
    if (hari_ke && bulan_hijriyah && tahun_hijriyah) {
      return `${hari_ke} ${bulan_hijriyah} ${tahun_hijriyah} H`;
    }
  }
  return "";
}

export default function PanelIbadahMuhammadiyah({ kota = "" }) {
  const [wa, setWa] = useState(null);
  const [jadwal, setJadwal] = useState(null);
  const [khgt, setKhgt] = useState(null);

  const [pertanyaan, setPertanyaan] = useState("");
  const [jawabanHpt, setJawabanHpt] = useState(null);
  const [memuatHpt, setMemuatHpt] = useState(false);

  useEffect(() => {
    let aktif = true;
    const queryJadwal = kota
      ? `jadwal-shalat/?kota=${encodeURIComponent(kota)}`
      : "jadwal-shalat/";

    panggilEndpoint("whatsapp/", { revalidate: 300 })
      .then((d) => aktif && setWa(d))
      .catch(() => {});

    panggilEndpoint(queryJadwal, { revalidate: 300 })
      .then((d) => aktif && setJadwal(d))
      .catch(() => {});

    panggilEndpoint("khgt/", { revalidate: 300 })
      .then((d) => aktif && setKhgt(d))
      .catch(() => {});

    return () => {
      aktif = false;
    };
  }, [kota]);

  const kirimPertanyaanHpt = async (e) => {
    e.preventDefault();
    const bersih = pertanyaan.trim();
    if (!bersih || memuatHpt) return;

    setMemuatHpt(true);
    setJawabanHpt(null);

    try {
      const res = await panggilEndpoint("chathpt/", {
        method: "POST",
        revalidate: 0,
        body: JSON.stringify({ pertanyaan: bersih }),
      });

      const teksJawaban =
        typeof res?.jawaban === "string"
          ? res.jawaban
          : res?.jawaban
            ? JSON.stringify(res.jawaban, null, 2)
            : "Tidak ada isi jawaban yang dikembalikan oleh server.";

      setJawabanHpt({
        jawaban: teksJawaban,
        sumber: res?.sumber || "",
        rujukan: Array.isArray(res?.rujukan) ? res.rujukan : [],
      });
    } catch (err) {
      setJawabanHpt({
        jawaban: `Gagal menghubungi endpoint /api/chathpt/: ${err.message}`,
        sumber: "error",
        rujukan: [],
      });
    } finally {
      setMemuatHpt(false);
    }
  };

  const waktu = ekstrakWaktuShalat(jadwal);
  const teksKhgt = ekstrakTeksKhgt(khgt);

  return (
    <section className="bagian" style={{ paddingTop: "1.5rem" }}>
      <div className="dua-kolom">
        <div className="kartu kartu-isi">
          <h2>Jadwal Shalat &amp; KHGT</h2>

          {jadwal?.lokasi && (
            <p className="meta">
              Lokasi: <strong>{jadwal.lokasi}</strong>
              {jadwal.zona_waktu ? ` (${jadwal.zona_waktu})` : ""}
              {jadwal.tanggal ? ` · ${jadwal.tanggal}` : ""}
            </p>
          )}

          <p>
            Subuh: <strong>{waktu.subuh || waktu.Fajr || "--:--"}</strong> · Dzuhur:{" "}
            <strong>{waktu.dzuhur || waktu.Dhuhr || "--:--"}</strong> · Ashar:{" "}
            <strong>{waktu.ashar || waktu.Asr || "--:--"}</strong> · Maghrib:{" "}
            <strong>{waktu.maghrib || waktu.Maghrib || "--:--"}</strong> · Isya:{" "}
            <strong>{waktu.isya || waktu.Isha || "--:--"}</strong>
          </p>

          {teksKhgt && (
            <p className="meta">
              Kalender Hijriyah (KHGT): <strong>{teksKhgt}</strong>
            </p>
          )}

          {wa?.wa_url && (
            <div style={{ marginTop: "0.75rem" }}>
              <a
                href={wa.wa_url}
                target="_blank"
                rel="noopener noreferrer"
                className="tombol tombol-kecil"
              >
                {wa.label
                  ? `${wa.label} (${wa.nomor_format || wa.nomor})`
                  : `WhatsApp ${wa.nomor_format || wa.nomor}`}
              </a>
            </div>
          )}
        </div>

        <div className="kartu kartu-isi">
          <h2>ChatHPT (Konsultasi Ibadah &amp; Tarjih)</h2>
          <form onSubmit={kirimPertanyaanHpt}>
            <div className="bidang">
              <label htmlFor="pertanyaan-hpt">Ajukan Pertanyaan</label>
              <input
                id="pertanyaan-hpt"
                type="text"
                value={pertanyaan}
                onChange={(e) => setPertanyaan(e.target.value)}
                placeholder="Contoh: Ketentuan shalat jamak dan qashar menurut HPT..."
              />
            </div>
            <button
              type="submit"
              className="tombol tombol-kecil"
              disabled={memuatHpt || !pertanyaan.trim()}
            >
              {memuatHpt ? "Mengirim..." : "Tanya ChatHPT"}
            </button>
          </form>

          {jawabanHpt?.jawaban && (
            <div
              className="pemberitahuan pemberitahuan-sukses"
              style={{ marginTop: "1rem", marginBottom: 0 }}
            >
              <p style={{ marginBottom: jawabanHpt.rujukan?.length ? "0.4rem" : 0 }}>
                {jawabanHpt.jawaban}
              </p>
              {jawabanHpt.rujukan?.length > 0 && (
                <p className="meta" style={{ marginBottom: 0 }}>
                  Rujukan: {jawabanHpt.rujukan.join(", ")}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}