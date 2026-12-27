"use client";

import { useEffect, useState } from "react";
import { ambilApi } from "@/lib/api";

export default function TombolWhatsAppMasjid({
  pesan = "",
  labelTombol = "",
  className = "tombol tombol-kecil",
}) {
  const [wa, setWa] = useState(null);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    let aktif = true;
    const query = pesan
      ? `whatsapp/?pesan=${encodeURIComponent(pesan)}`
      : "whatsapp/";

    const muatData = async () => {
      try {
        let data = null;
        if (typeof ambilApi === "function") {
          data = await ambilApi(query, { revalidate: 300 });
        } else {
          const baseUrl = (
            process.env.NEXT_PUBLIC_API_URL || "https://alfalah.pythonanywhere.com/api"
          ).replace(/\/+$/, "");
          const res = await fetch(`${baseUrl}/${query}`);
          if (!res.ok) throw new Error("Gagal memuat data WhatsApp");
          data = await res.json();
        }

        if (aktif && data) {
          setWa(data);
          setGagal(false);
        }
      } catch {
        if (aktif) {
          setGagal(true);
        }
      }
    };

    muatData();

    return () => {
      aktif = false;
    };
  }, [pesan]);

  if (gagal || !wa?.wa_url) return null;

  const teksLabel =
    labelTombol ||
    `WhatsApp ${wa.nomor_format || wa.nomor || "Sekretariat"}`;

  return (
    <a
      href={wa.wa_url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title={wa.label || "Hubungi Sekretariat Masjid via WhatsApp"}
    >
      {teksLabel}
    </a>
  );
}