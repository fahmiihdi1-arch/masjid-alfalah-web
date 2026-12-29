import { ASAL_BACKEND } from "./config";

export function urlGambar(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  return `${ASAL_BACKEND}${path.startsWith("/") ? "" : "/"}${path}`;
}
