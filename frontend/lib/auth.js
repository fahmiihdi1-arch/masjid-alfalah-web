import { ambilApi } from "./api";

const KUNCI_ACCESS = "masjid_access_token";
const KUNCI_REFRESH = "masjid_refresh_token";
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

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
  const res = await fetch(`${API_BASE}/auth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || `Login gagal (HTTP ${res.status})`);
  }

  simpanToken(data || {});
  return data;
}