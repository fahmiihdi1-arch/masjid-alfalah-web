"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import WidgetWhatsAppMengambang from "./WidgetWhatsAppMengambang";

export default function SiteChrome({ profil, tautan = [], children }) {
  const pathname = usePathname() || "";
  const areaKelola = pathname === "/kelola" || pathname.startsWith("/kelola/");

  if (areaKelola) return <>{children}</>;

  return (
    <>
      <Header profil={profil} />
      <main id="konten-utama">{children}</main>
      <Footer profil={profil} tautan={tautan} />
      <WidgetWhatsAppMengambang />
    </>
  );
}
