import { ambilApi } from "@/lib/api";
import { adaptProfil } from "@/lib/adapters/profil";
import { adaptTautan } from "@/lib/adapters/konten";
import Providers from "@/components/Providers";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";

export const metadata = {
  title: "Masjid Al-Falah Baluwarti",
  description: "Portal resmi Masjid Al-Falah Baluwarti Surakarta.",
};

export default async function RootLayout({ children }) {
  let profil = null;
  let tautan = [];

  try {
    profil = adaptProfil(await ambilApi("profil/", { revalidate: 120 }));
  } catch {}

  try {
    const dataTautan = await ambilApi("tautan/", { revalidate: 300 });
    const daftar = Array.isArray(dataTautan)
      ? dataTautan
      : dataTautan?.results || [];
    tautan = daftar.map(adaptTautan).filter(Boolean);
  } catch {}

  return (
    <html lang="id">
      <body>
        <Providers>
          <SiteChrome profil={profil} tautan={tautan}>
            {children}
          </SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
