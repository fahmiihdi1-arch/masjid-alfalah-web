"use client";

import { useEffect, useState } from "react";
import { ambilApi } from "@/lib/api";

const JADWAL_FALLBACK = {
  subuh: "04:20",
  dzuhur: "11:48",
  ashar: "15:14",
  maghrib: "18:02",
  isya: "19:16",
};

function normalisasiHijriyah(teks) {
  if (!teks || typeof teks !== "string") return "";
  const bersih = teks
    .trim()
    .replace(/\s+/g, " ")
    .replace(/(\s*H)+$/i, " H");
  return bersih;
}

function formatMasehiLokal(tanggalInput) {
  try {
    const tgl = tanggalInput ? new Date(tanggalInput) : new Date();
    if (Number.isNaN(tgl.getTime())) return String(tanggalInput || "");
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }).format(tgl);
  } catch {
    return "";
  }
}

function formatHijriyahLokal() {
  try {
    const formatter = new Intl.DateTimeFormat("id-ID-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    });
    const hasil = formatter.format(new Date());
    return normalisasiHijriyah(hasil ? `${hasil} H` : "");
  } catch {
    return "";
  }
}

async function panggilGet(path) {
  if (typeof ambilApi === "function") {
    return ambilApi(path, { revalidate: 300, timeoutMs: 5000 });
  }
  const baseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "https://alfalah.pythonanywhere.com/api"
  ).replace(/\/+$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`${baseUrl}/${path.replace(/^\/+/, "")}`, {
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } finally {
    clearTimeout(timer);
  }
}

function ekstrakWaktuShalat(payload) {
  if (!payload) return {};
  const raw =
    (payload.jadwal && typeof payload.jadwal === "object" && payload.jadwal) ||
    (payload.data?.jadwal &&
      typeof payload.data.jadwal === "object" &&
      payload.data.jadwal) ||
    (payload.timings && typeof payload.timings === "object" && payload.timings) ||
    (payload.data && typeof payload.data === "object" && payload.data) ||
    {};

  const normalized = {};
  for (const [k, v] of Object.entries(raw)) {
    normalized[String(k).toLowerCase()] =
      typeof v === "string" ? v.slice(0, 5) : v;
  }
  return normalized;
}

function ekstrakTeksKhgt(payload) {
  if (!payload) return "";
  const kandidat =
    payload.tanggal_hijriyah ||
    payload.khgt ||
    payload.tanggal ||
    (payload.detail?.hari_ke &&
    payload.detail?.bulan_hijriyah &&
    payload.detail?.tahun_hijriyah
      ? `${payload.detail.hari_ke} ${payload.detail.bulan_hijriyah} ${payload.detail.tahun_hijriyah} H`
      : "");
  return normalisasiHijriyah(kandidat);
}

export default function BarisJadwalKhgt({ kota = "Surakarta" }) {
  const [jadwal, setJadwal] = useState(null);
  const [khgt, setKhgt] = useState(null);
  const [pakaiFallback, setPakaiFallback] = useState(false);

  useEffect(() => {
    let aktif = true;
    const queryJadwal = kota
      ? `jadwal-shalat/?kota=${encodeURIComponent(kota)}`
      : "jadwal-shalat/";

    Promise.allSettled([panggilGet(queryJadwal), panggilGet("khgt/")]).then(
      ([rJadwal, rKhgt]) => {
        if (!aktif) return;

        let adaGagal = false;
        if (rJadwal.status === "fulfilled") {
          setJadwal(rJadwal.value);
        } else {
          adaGagal = true;
        }

        if (rKhgt.status === "fulfilled") {
          setKhgt(rKhgt.value);
        } else {
          adaGagal = true;
        }

        setPakaiFallback(adaGagal);
      }
    );

    return () => {
      aktif = false;
    };
  }, [kota]);

  const w = ekstrakWaktuShalat(jadwal);
  const teksHijriyah =
    ekstrakTeksKhgt(khgt) || formatHijriyahLokal() || "Kalender KHGT";
  const teksMasehi =
    jadwal?.tanggal_masehi ||
    formatMasehiLokal(jadwal?.tanggal || khgt?.tanggal_masehi);

  const daftarWaktu = [
    { label: "Subuh", nilai: w.subuh || w.fajr || JADWAL_FALLBACK.subuh },
    {
      label: "Dzuhur",
      nilai: w.dzuhur || w.zuhur || w.dhuhr || JADWAL_FALLBACK.dzuhur,
    },
    { label: "Ashar", nilai: w.ashar || w.asr || JADWAL_FALLBACK.ashar },
    { label: "Maghrib", nilai: w.maghrib || JADWAL_FALLBACK.maghrib },
    { label: "Isya", nilai: w.isya || w.isha || JADWAL_FALLBACK.isya },
  ];

  return (
    <section
      aria-label="Jadwal Shalat, Tanggal Masehi, dan Kalender KHGT"
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        boxShadow: "0 2px 10px rgba(10, 54, 34, 0.06)",
      }}
    >
      <div
        className="wadah"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          padding: "1rem 1.25rem",
        }}
      >
        {/* Info Tanggal Masehi + Hijriyah KHGT */}
        <div style={{ minWidth: "240px" }}>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "#c9a227",
              marginBottom: "0.2rem",
            }}
          >
            Kalender Masehi &amp; Hijriyah (KHGT)
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "0.5rem",
            }}
          >
            <strong style={{ color: "#0a3622", fontSize: "1.02rem" }}>
              {teksMasehi}
            </strong>
            <span style={{ color: "#94a3b8" }}>•</span>
            <span
              style={{
                color: "#0f5132",
                fontWeight: 700,
                fontSize: "0.96rem",
              }}
            >
              {teksHijriyah}
            </span>
          </div>

          <div
            style={{
              fontSize: "0.8rem",
              color: "#64748b",
              marginTop: "0.15rem",
            }}
          >
            {jadwal?.lokasi || kota || "Surakarta"}
            {jadwal?.zona_waktu ? ` (${jadwal.zona_waktu})` : ""}
            {pakaiFallback ? " · Mode cadangan" : ""}
          </div>
        </div>

        {/* 5 Waktu Shalat */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.6rem",
            alignItems: "center",
          }}
        >
          {daftarWaktu.map((item) => (
            <div
              key={item.label}
              style={{
                backgroundColor: "#f8f5ee",
                border: "1px solid #e5dcc5",
                borderRadius: "10px",
                padding: "0.45rem 0.85rem",
                textAlign: "center",
                minWidth: "74px",
              }}
            >
              <div
                style={{
                  fontSize: "0.72rem",
                  color: "#475569",
                  fontWeight: 600,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#0f5132",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {item.nilai}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}