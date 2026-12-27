
const URL_PUBLIK =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://alfalah.pythonanywhere.com/api";

const ASAL_BACKEND = URL_PUBLIK.replace(/\/api\/?$/, "");

export function urlGambar(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  return `${ASAL_BACKEND}${path.startsWith("/") ? "" : "/"}${path}`;
}
