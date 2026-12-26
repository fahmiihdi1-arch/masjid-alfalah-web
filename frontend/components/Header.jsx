"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { urlGambar } from "@/lib/media";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/layanan", label: "Program" },
  { href: "/berita", label: "Berita" },
  { href: "/agenda", label: "Agenda" },
  { href: "/kontak", label: "Kontak" },
];

export default function Header({ profil }) {
  const pathname = usePathname();
  const [buka, setBuka] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const nama = profil?.nama_singkat || profil?.nama || "Portal Masjid";
  const logoSrc = profil?.logo ? urlGambar(profil.logo) : "/images/logo-MU.png";

  return (
    <header className="header">
      <div className="wadah header-isi">
        <Link href="/" className="logo" onClick={() => setBuka(false)}>
          {!logoError && (
            <img
              src={logoSrc}
              alt={`Logo ${nama}`}
              width={34}
              height={34}
              style={{ objectFit: "contain", display: "block" }}
              onError={() => setLogoError(true)}
            />
          )}
          <span>{nama}</span>
        </Link>

        <button
          type="button"
          className="menu-tombol"
          aria-expanded={buka}
          aria-label="Buka atau tutup menu navigasi"
          onClick={() => setBuka((prev) => !prev)}
        >
          {buka ? "Tutup" : "Menu"}
        </button>

        <nav className={`menu ${buka ? "buka" : ""}`} aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const aktif =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={aktif ? "aktif" : ""}
                onClick={() => setBuka(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}