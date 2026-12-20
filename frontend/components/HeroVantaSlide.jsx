"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const FOTO_DEFAULT = [
  "/images/foto1.png",
  "/images/foto2.png",
  "/images/foto3.png",
];

export default function HeroVantaSlide({ fotos = [], children }) {
  const [aktif, setAktif] = useState(0);
  const [gagalFoto, setGagalFoto] = useState({});

  const daftarFoto = useMemo(() => {
    const bersih = (Array.isArray(fotos) ? fotos : []).filter(Boolean);
    const gabungan = bersih.length > 0 ? bersih : FOTO_DEFAULT;
    return gabungan.filter((src) => !gagalFoto[src]);
  }, [fotos, gagalFoto]);

  useEffect(() => {
    if (daftarFoto.length <= 1) return;
    const timer = setInterval(() => {
      setAktif((prev) => (prev + 1) % daftarFoto.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [daftarFoto.length]);

  const indeksAktif = daftarFoto.length > 0 ? aktif % daftarFoto.length : 0;

  return (
    <section
      className="hero hero-dinamis"
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "460px",
        display: "flex",
        alignItems: "center",
        backgroundColor: "#0a3622",
      }}
    >
      {/* Lapisan 1: Slideshow foto crossfade + zoom halus tiap 5 detik */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        {daftarFoto.map((src, idx) => {
          const isAktif = idx === indeksAktif;
          return (
            <img
              key={`${src}-${idx}`}
              src={src}
              alt=""
              onError={() =>
                setGagalFoto((prev) => ({ ...prev, [src]: true }))
              }
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: isAktif ? 1 : 0,
                transform: isAktif ? "scale(1.06)" : "scale(1)",
                transition: "opacity 1.3s ease-in-out, transform 5.2s ease-out",
              }}
            />
          );
        })}
      </div>

      {/* Lapisan 2: Gradasi hijau lembut agar teks tetap kontras */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          background:
            "linear-gradient(90deg, rgba(6, 44, 28, 0.78) 0%, rgba(10, 54, 34, 0.35) 55%, rgba(6, 44, 28, 0.65) 100%)",
        }}
      />

      {/* Lapisan 3: Konten utama Hero */}
      <div style={{ position: "relative", zIndex: 3, width: "100%" }}>
        {children}
      </div>

      {/* Indikator slide 5 detik */}
      {daftarFoto.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: "1rem",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 4,
            display: "flex",
            gap: "0.45rem",
          }}
        >
          {daftarFoto.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Tampilkan foto masjid ${idx + 1}`}
              onClick={() => setAktif(idx)}
              style={{
                width: idx === indeksAktif ? "22px" : "8px",
                height: "8px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                backgroundColor:
                  idx === indeksAktif ? "#facc15" : "rgba(255,255,255,0.55)",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}