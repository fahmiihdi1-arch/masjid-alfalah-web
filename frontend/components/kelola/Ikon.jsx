export default function Ikon({ nama, ukuran = 20, className = "", strokeWidth = 1.8 }) {
  let isi = null;

  switch (nama) {
    case "dashboard":
      isi = (
        <>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M9.5 20v-6h5v6" />
        </>
      );
      break;
    case "berita":
      isi = (
        <>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
          <path d="M7.5 8.5h9M7.5 12h9M7.5 15.5h5" />
        </>
      );
      break;
    case "agenda":
      isi = (
        <>
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
          <path d="M8 13.5h2M14 13.5h2M8 17h2" />
        </>
      );
      break;
    case "profil":
    case "masjid":
      isi = (
        <>
          <path d="M4 20h16" />
          <path d="M6 20v-6.5a6 6 0 0 1 12 0V20" />
          <path d="M12 4c1.4 1.6 2.2 3 2.2 4.5h-4.4C9.8 7 10.6 5.6 12 4Z" />
          <path d="M10 20v-3.2a2 2 0 0 1 4 0V20" />
          <path d="M4 20v-4M20 20v-4" />
        </>
      );
      break;
    case "pengurus":
      isi = (
        <>
          <path d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19" />
          <circle cx="10" cy="8" r="3.2" />
          <path d="M17 11a2.8 2.8 0 1 0-2.2-4.6" />
          <path d="M20 19v-1.2a3.2 3.2 0 0 0-2.4-3.1" />
        </>
      );
      break;
    case "layanan":
      isi = (
        <>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
        </>
      );
      break;
    case "tautan":
      isi = (
        <>
          <path d="M10 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
          <path d="M14 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        </>
      );
      break;
    case "pesan":
      isi = (
        <>
          <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
          <path d="m4.5 7 7.5 6 7.5-6" />
        </>
      );
      break;
    case "globe":
      isi = (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </>
      );
      break;
    case "logout":
      isi = (
        <>
          <path d="M10 8.5V6.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" />
          <path d="M4 12h12M12 8l4 4-4 4" />
        </>
      );
      break;
    case "menu":
      isi = <path d="M4 7h16M4 12h16M4 17h16" />;
      break;
    case "tutup":
      isi = <path d="m6 6 12 12M18 6 6 18" />;
      break;
    case "panah":
      isi = <path d="M5 12h14M13 6l6 6-6 6" />;
      break;
    case "tambah":
      isi = <path d="M12 5v14M5 12h14" />;
      break;
    case "jam":
      isi = (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </>
      );
      break;
    case "lokasi":
      isi = (
        <>
          <path d="M12 21s6.5-5.3 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.7 12 21 12 21Z" />
          <circle cx="12" cy="10.5" r="2.2" />
        </>
      );
      break;
    case "cek":
      isi = <path d="m5 12.5 4.5 4.5L19 7.5" />;
      break;
    case "loader":
      isi = (
        <>
          <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />
        </>
      );
      break;
    default:
      isi = <circle cx="12" cy="12" r="8.5" />;
  }

  return (
    <svg
      className={className}
      width={ukuran}
      height={ukuran}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {isi}
    </svg>
  );
}
