"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ambilPengguna,
  hapusToken,
  logoutPengurus,
} from "@/lib/auth";
import Ikon from "./Ikon";
import { PenggunaKelolaContext } from "./PenggunaKelolaContext";

const MENU = [
  { href: "/kelola", label: "Dashboard", ikon: "dashboard", tepat: true },
  { href: "/kelola/berita", label: "Berita", ikon: "berita" },
  { href: "/kelola/agenda", label: "Agenda", ikon: "agenda" },
  { href: "/kelola/profil", label: "Profil Masjid", ikon: "profil" },
  { href: "/kelola/pengurus", label: "Pengurus", ikon: "pengurus" },
  { href: "/kelola/layanan", label: "Program & Layanan", ikon: "layanan" },
  { href: "/kelola/tautan", label: "Tautan Terkait", ikon: "tautan" },
  { href: "/kelola/pesan", label: "Pesan Masuk", ikon: "pesan" },
];

function menuAktif(pathname, item) {
  if (item.tepat) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export default function KelolaShell({ children }) {
  const pathname = usePathname() || "";
  const router = useRouter();
  const halamanLogin = pathname === "/kelola/login";

  const [pengguna, setPengguna] = useState(null);
  const [memeriksa, setMemeriksa] = useState(!halamanLogin);
  const [sidebarBuka, setSidebarBuka] = useState(false);
  const [keluarProses, setKeluarProses] = useState(false);

  useEffect(() => {
    if (halamanLogin) return undefined;

    let aktif = true;

    ambilPengguna({ paksa: true })
      .then((data) => {
        if (!aktif) return;
        if (!data?.is_staff) {
          hapusToken();
          router.replace("/kelola/login");
          return;
        }
        setPengguna(data);
        setMemeriksa(false);
      })
      .catch(() => {
        if (!aktif) return;
        hapusToken();
        router.replace("/kelola/login");
      });

    return () => {
      aktif = false;
    };
  }, [halamanLogin, router]);

  useEffect(() => {
    if (!sidebarBuka) return undefined;
    const tanganiTombol = (event) => {
      if (event.key === "Escape") setSidebarBuka(false);
    };
    window.addEventListener("keydown", tanganiTombol);
    return () => window.removeEventListener("keydown", tanganiTombol);
  }, [sidebarBuka]);

  if (halamanLogin) return <>{children}</>;

  const handleKeluar = async () => {
    if (keluarProses) return;
    setKeluarProses(true);
    await logoutPengurus();
    setPengguna(null);
    router.replace("/kelola/login");
  };

  if (memeriksa || !pengguna) {
    return (
      <div className="kelola-memuat" role="status">
        <span className="kelola-spinner" aria-hidden="true" />
        <p>Memeriksa sesi pengurus…</p>
      </div>
    );
  }

  return (
    <div className="kelola-shell">
      <a href="#konten-kelola" className="kelola-skip">
        Lewati ke konten utama
      </a>

      <header className="kelola-topbar">
        <button
          type="button"
          className="kelola-menu-tombol"
          aria-expanded={sidebarBuka}
          aria-controls="sidebar-kelola"
          aria-label={sidebarBuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setSidebarBuka((nilai) => !nilai)}
        >
          <Ikon nama={sidebarBuka ? "tutup" : "menu"} ukuran={21} />
        </button>

        <Link href="/kelola" className="kelola-topbar-merek">
          <strong>Masjid Al-Falah</strong>
          <span>Dashboard Pengurus</span>
        </Link>

        <Link
          href="/"
          className="kelola-topbar-tautan"
          aria-label="Lihat situs publik"
        >
          <Ikon nama="globe" ukuran={17} />
          <span>Lihat situs</span>
        </Link>
      </header>

      <aside
        id="sidebar-kelola"
        className={`kelola-sidebar ${sidebarBuka ? "buka" : ""}`}
        aria-label="Navigasi dashboard pengurus"
      >
        <Link
          href="/kelola"
          className="kelola-merek"
          aria-label="Dashboard Pengurus Masjid Al-Falah"
          data-tooltip="Dashboard"
          onClick={() => setSidebarBuka(false)}
        >
          <Ikon nama="masjid" ukuran={24} />
          <span className="kelola-merek-teks">
            <strong>Masjid Al-Falah</strong>
            <span>Panel Pengurus</span>
          </span>
        </Link>

        <nav className="kelola-nav" aria-label="Menu utama dashboard">
          {MENU.map((item) => {
            const aktif = menuAktif(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`kelola-nav-item ${aktif ? "aktif" : ""}`}
                aria-label={item.label}
                aria-current={aktif ? "page" : undefined}
                data-tooltip={item.label}
                onClick={() => setSidebarBuka(false)}
              >
                <span className="kelola-nav-ikon">
                  <Ikon nama={item.ikon} ukuran={20} />
                </span>
                <span className="kelola-nav-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="kelola-aksi-bawah">
          <Link
            href="/"
            className="kelola-ikon-tombol"
            aria-label="Lihat situs publik"
            data-tooltip="Lihat situs publik"
            onClick={() => setSidebarBuka(false)}
          >
            <Ikon nama="globe" ukuran={19} />
            <span className="kelola-ikon-label">Lihat situs</span>
          </Link>

          <button
            type="button"
            onClick={handleKeluar}
            disabled={keluarProses}
            className="kelola-ikon-tombol kelola-ikon-keluar"
            aria-label={keluarProses ? "Sedang keluar" : "Keluar dari dashboard"}
            data-tooltip="Keluar"
          >
            <Ikon
              nama={keluarProses ? "loader" : "logout"}
              ukuran={19}
              className={keluarProses ? "ikon-putar" : ""}
            />
            <span className="kelola-ikon-label">
              {keluarProses ? "Keluar…" : "Keluar"}
            </span>
          </button>
        </div>
      </aside>

      {sidebarBuka && (
        <button
          type="button"
          className="kelola-overlay"
          aria-label="Tutup menu navigasi"
          onClick={() => setSidebarBuka(false)}
        />
      )}

      <main id="konten-kelola" className="kelola-konten" tabIndex={-1}>
        <PenggunaKelolaContext.Provider value={pengguna}>
          {children}
        </PenggunaKelolaContext.Provider>
      </main>
    </div>
  );
}
