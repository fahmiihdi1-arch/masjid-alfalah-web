import Link from "next/link";

const TAUTAN_BAWAAN = [
  { nama: "Kalender KHGT", url: "https://muhammadiyah.or.id" },
  { nama: "Beranda Portal", url: "/" },
];

export default function Footer({ profil, tautan = [] }) {
  const nama = profil?.nama || "Masjid Al-Falah Baluwarti";
  const alamat =
    profil?.alamat || "Baluwarti, Pasar Kliwon, Kota Surakarta, Jawa Tengah";
  const telepon = profil?.telepon || "Telepon belum tersedia";
  const email = profil?.email;
  const daftarTautan = Array.isArray(tautan) && tautan.length > 0 ? tautan : [];

  return (
    <footer
      className="footer"
      style={{
        marginTop: "3.5rem",
        background:
          "linear-gradient(180deg, #0a3622 0%, #062417 100%)",
        color: "#f8f5ee",
        borderTop: "3px solid #c9a227",
      }}
    >
      <div
        className="wadah footer-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "2.25rem",
          padding: "3rem 1.25rem 2.25rem",
          alignItems: "start",
        }}
      >
        {/* Kolom 1: Identitas & Kontak */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.28rem 0.7rem",
              borderRadius: "999px",
              backgroundColor: "rgba(201, 162, 39, 0.14)",
              border: "1px solid rgba(201, 162, 39, 0.35)",
              color: "#facc15",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "0.85rem",
            }}
          >
            Portal Resmi
          </div>

          <h2
            style={{
              margin: "0 0 0.65rem",
              fontSize: "1.35rem",
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            {nama}
          </h2>

          <p
            style={{
              margin: "0 0 0.9rem",
              fontSize: "0.92rem",
              lineHeight: 1.65,
              color: "rgba(248, 245, 238, 0.86)",
            }}
          >
            {alamat}
          </p>

          <div
            style={{
              display: "grid",
              gap: "0.3rem",
              fontSize: "0.85rem",
              color: "#d1e7dd",
              paddingTop: "0.75rem",
              borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <span>Telp: {telepon}</span>
            {email && <span>Email: {email}</span>}
          </div>
        </div>

        {/* Kolom 2: Tautan Terkait */}
        <div>
          <h2
            style={{
              margin: "0 0 0.9rem",
              fontSize: "0.95rem",
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#facc15",
            }}
          >
            Tautan Terkait
          </h2>

          {daftarTautan.length > 0 ? (
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gap: "0.55rem",
              }}
            >
              {daftarTautan.map((item) => (
                <li key={item.id || item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#f8f5ee",
                      textDecoration: "none",
                      fontSize: "0.92rem",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                    }}
                  >
                    <span style={{ color: "#c9a227" }}>&rarr;</span>
                    <span>{item.nama}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gap: "0.55rem",
              }}
            >
              {TAUTAN_BAWAAN.map((item) => (
                <li key={item.url}>
                  {item.url.startsWith("http") ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "rgba(248, 245, 238, 0.85)",
                        textDecoration: "none",
                        fontSize: "0.9rem",
                      }}
                    >
                      &rarr; {item.nama}
                    </a>
                  ) : (
                    <Link
                      href={item.url}
                      style={{
                        color: "rgba(248, 245, 238, 0.85)",
                        textDecoration: "none",
                        fontSize: "0.9rem",
                      }}
                    >
                      &rarr; {item.nama}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Kolom 3: Akses Pengurus & Navigasi Cepat */}
        <div>
          <h2
            style={{
              margin: "0 0 0.9rem",
              fontSize: "0.95rem",
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#facc15",
            }}
          >
            Akses Pengurus
          </h2>

          <div style={{ display: "grid", gap: "0.65rem" }}>
            <Link
              href="/kelola/login"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.65rem 1rem",
                borderRadius: "10px",
                backgroundColor: "#c9a227",
                color: "#062417",
                fontWeight: 700,
                fontSize: "0.88rem",
                textDecoration: "none",
              }}
            >
              Masuk Dashboard Pengurus
            </Link>

            <Link
              href="/kontak"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.62rem 1rem",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.24)",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.88rem",
                textDecoration: "none",
                backgroundColor: "rgba(255, 255, 255, 0.04)",
              }}
            >
              Kirim Pesan / Pertanyaan
            </Link>
          </div>
        </div>
      </div>

      {/* Baris Bawah */}
      <div
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          backgroundColor: "rgba(0, 0, 0, 0.18)",
        }}
      >
        <div
          className="wadah footer-bawah"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            padding: "1.1rem 1.25rem",
            fontSize: "0.84rem",
            color: "rgba(248, 245, 238, 0.82)",
          }}
        >
          <p style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} {nama}. Seluruh hak dilindungi.
          </p>
          <p style={{ margin: 0, fontSize: "0.8rem", opacity: 0.85 }}>
            Logo organisasi bersumber dari{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Muhammadiyah_logo.svg"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#facc15", textDecoration: "underline" }}
            >
              Wikimedia Commons
            </a>{" "}
            dan digunakan tanpa perubahan.
          </p>
        </div>
      </div>
    </footer>
  );
}