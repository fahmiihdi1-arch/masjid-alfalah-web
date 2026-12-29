"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ambilPengguna,
  hapusToken,
  logoutPengurus,
} from "@/lib/auth";

const MENU = [
  { href: "/kelola", label: "Dashboard", tepat: true },
  { href: "/kelola/berita", label: "Berita" },
  { href: "/kelola/agenda", label: "Agenda" },
  { href: "/kelola/profil", label: "Profil Masjid" },
  { href: "/kelola/pengurus", label: "Pengurus" },
  { href: "/kelola/layanan", label: "Program & Layanan" },
  { href: "/kelola/tautan", label: "Tautan Terkait" },
  { href: "/kelola/pesan", label: "Pesan Masuk" },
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

  if (halamanLogin) return <>{children}</>;

  const namaPengguna =
    [pengguna?.first_name, pengguna?.last_name].filter(Boolean).join(" ") ||
    pengguna?.username ||
    "Pengurus";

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
        <p>Memeriksa sesi pengurus...</p>
      </div>
    );
  }

  return (
    <div className="kelola-shell">
      <header className="kelola-topbar">
        <button
          type="button"
          className="tombol tombol-kecil tombol-garis-hijau"
          aria-expanded={sidebarBuka}
          aria-controls="sidebar-kelola"
          onClick={() => setSidebarBuka((nilai) => !nilai)}
        >
          {sidebarBuka ? "Tutup Menu" : "Menu"}
        </button>
        <strong>Dashboard Pengurus</strong>
        <Link href="/" className="kelola-topbar-tautan">
          Lihat situs
        </Link>
      </header>

      <aside
        id="sidebar-kelola"
        className={`kelola-sidebar ${sidebarBuka ? "buka" : ""}`}
        aria-label="Navigasi dashboard pengurus"
      >
        <div className="kelola-merek">
          <Link href="/kelola" className="kelola-merek-judul">
            Masjid Al-Falah
          </Link>
          <span>Panel Pengurus</span>
        </div>

        <nav className="kelola-nav">
          {MENU.map((item) => {
            const aktif = menuAktif(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={aktif ? "aktif" : ""}
                aria-current={aktif ? "page" : undefined}
                onClick={() => setSidebarBuka(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="kelola-pengguna">
          <div className="kelola-pengguna-info">
            <strong>{namaPengguna}</strong>
            <span>{pengguna?.email || pengguna?.username}</span>
          </div>
          <div className="kelola-pengguna-aksi">
            <Link href="/" className="tombol tombol-kecil tombol-garis-putih">
              Lihat Situs
            </Link>
            <button
              type="button"
              onClick={handleKeluar}
              disabled={keluarProses}
              className="tombol tombol-kecil tombol-bahaya"
            >
              {keluarProses ? "Keluar..." : "Keluar"}
            </button>
          </div>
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

      <main className="kelola-konten">{children}</main>
    </div>
  );
}
