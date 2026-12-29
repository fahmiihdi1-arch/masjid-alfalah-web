function normalisasiBase(nilai) {
  const dasar = String(nilai || "").trim().replace(/\/+$/, "");
  if (!dasar) return "";
  if (/\/api$/i.test(dasar)) return dasar;
  return `${dasar}/api`;
}

export const API_PUBLIK =
  normalisasiBase(
    process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_BASE_URL
  ) || "https://alfalah.pythonanywhere.com/api";

export const API_INTERNAL =
  normalisasiBase(process.env.API_INTERNAL_URL || process.env.API_BASE_URL) ||
  API_PUBLIK;

export const ASAL_BACKEND = API_PUBLIK.replace(/\/api\/?$/, "");
