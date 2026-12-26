import { ambilApi } from "@/lib/api";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import WidgetWhatsAppMengambang from "@/components/WidgetWhatsAppMengambang";

export const metadata = {
  title: "Masjid Al-Falah Baluwarti",
  description: "Portal resmi Masjid Al-Falah Baluwarti Surakarta.",
};

export default async function RootLayout({ children }) {
  let profil = null;
  let tautan = [];

  try {
    profil = await ambilApi("profil/", { revalidate: 120 });
  } catch {}

  try {
    const dataTautan = await ambilApi("tautan/", { revalidate: 300 });
    tautan = Array.isArray(dataTautan) ? dataTautan : dataTautan?.results || [];
  } catch {}

  return (
    <html lang="id">
      <body>
        <Providers>
          <Header profil={profil} />
          <main id="konten-utama">{children}</main>
          <Footer profil={profil} tautan={tautan} />
          <WidgetWhatsAppMengambang />
        </Providers>
      </body>
    </html>
  );
}