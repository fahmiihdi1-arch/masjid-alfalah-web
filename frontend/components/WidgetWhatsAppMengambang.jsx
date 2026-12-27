"use client";

import { useEffect, useState } from "react";
import { ambilApi } from "@/lib/api";

async function ambilDataWhatsApp(pesan = "") {
  const query = pesan
    ? `whatsapp/?pesan=${encodeURIComponent(pesan)}`
    : "whatsapp/";

  if (typeof ambilApi === "function") {
    return ambilApi(query, { revalidate: 300 });
  }

  const baseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "https://alfalah.pythonanywhere.com/api"
  ).replace(/\/+$/, "");
  const res = await fetch(`${baseUrl}/${query}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export default function WidgetWhatsAppMengambang({
  pesanAwal = "Assalamu'alaikum warahmatullahi wabarakatuh, saya ingin bertanya terkait kegiatan/layanan Masjid Al-Falah Baluwarti.",
}) {
  const [wa, setWa] = useState(null);

  useEffect(() => {
    let aktif = true;
    ambilDataWhatsApp(pesanAwal)
      .then((d) => {
        if (aktif && d) setWa(d);
      })
      .catch(() => {});

    return () => {
      aktif = false;
    };
  }, [pesanAwal]);

  if (!wa?.wa_url) return null;

  return (
    <a
      href={wa.wa_url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi WhatsApp ${wa.nomor_format || wa.nomor}`}
      title={wa.label || "Hubungi Sekretariat Masjid via WhatsApp"}
      style={{
        position: "fixed",
        right: "1.25rem",
        bottom: "1.25rem",
        zIndex: 9999,
        display: "inline-flex",
        alignItems: "center",
        gap: "0.55rem",
        backgroundColor: "#16a34a",
        color: "#ffffff",
        border: "2px solid #ffffff",
        borderRadius: "999px",
        padding: "0.7rem 1.15rem",
        fontWeight: 700,
        fontSize: "0.9rem",
        textDecoration: "none",
        boxShadow: "0 8px 24px rgba(10, 54, 34, 0.3)",
      }}
    >
      <span aria-hidden="true" style={{ fontSize: "1.1rem", lineHeight: 1 }}>
        💬
      </span>
      <span>WhatsApp</span>
    </a>
  );
}