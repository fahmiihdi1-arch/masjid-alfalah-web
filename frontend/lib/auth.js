
import { ambilApi } from "./api";

const KUNCI_ACCESS = "masjid_access_token";
const KUNCI_REFRESH = "masjid_refresh_token";

export function simpanToken({ access, refresh }) {
  if (typeof window === "undefined") return;
  if (access) window.sessionStorage.setItem(KUNCI_ACCESS, access);
  if (refresh) window.sessionStorage.setItem(KUNCI_REFRESH, refresh);
}

export function ambilAccessToken() {
  if (typeof window === "undefined") return "";
  return window.sessionStorage.getItem(KUNCI_ACCESS) || "";
}

export function ambilRefreshToken() {
  if (typeof window === "undefined") return "";
  return window.sessionStorage.getItem(KUNCI_REFRESH) || "";
}

export function hapusToken() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(KUNCI_ACCESS);
  window.sessionStorage.removeItem(KUNCI_REFRESH);
}

export async function loginPengurus(username, password) {
  const data = await ambilApi("auth/token/", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    revalidate: 0,
  });

  simpanToken(data || {});
  return data;
}
