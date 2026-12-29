import { API_INTERNAL, API_PUBLIK } from "./config";

export function apiUrl(path) {
  const base = typeof window === "undefined" ? API_INTERNAL : API_PUBLIK;
  return `${base.replace(/\/$/, "")}/${String(path || "").replace(/^\//, "")}`;
}

function ekstrakPesanGalat(data, cadangan) {
  if (!data) return cadangan;
  if (typeof data === "string") return data;
  if (typeof data.detail === "string") return data.detail;
  if (Array.isArray(data)) {
    const pesan = data.filter(Boolean).map(String).join(" ");
    return pesan || cadangan;
  }
  if (typeof data === "object") {
    const bagian = [];
    for (const [field, nilai] of Object.entries(data)) {
      if (nilai === null || nilai === undefined) continue;
      let isi = "";
      if (Array.isArray(nilai)) isi = nilai.filter(Boolean).map(String).join(" ");
      else if (typeof nilai === "string") isi = nilai;
      else isi = JSON.stringify(nilai);
      if (isi) bagian.push(`${field}: ${isi}`);
    }
    if (bagian.length) return bagian.join(" ");
  }
  return cadangan;
}

export async function ambilApi(
  path,
  { revalidate = 60, token, timeoutMs = 10000, ...init } = {}
) {
  const headers = { ...(init.headers || {}) };

  if (!(init.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  if (token) headers.Authorization = `Bearer ${token}`;

  const controller = !init.signal && timeoutMs ? new AbortController() : null;
  const timer = controller
    ? setTimeout(() => controller.abort(), timeoutMs)
    : null;

  const metode = String(init.method || "GET").toUpperCase();
  const tanpaCache = token || revalidate === 0 || metode !== "GET";

  const opsi = {
    ...init,
    headers,
    signal: init.signal || controller?.signal,
    ...(tanpaCache ? { cache: "no-store" } : { next: { revalidate } }),
  };

  try {
    const res = await fetch(apiUrl(path), opsi);

    if (!res.ok) {
      let data = null;
      try {
        data = await res.json();
      } catch {}
      const detail = ekstrakPesanGalat(
        data,
        `Permintaan gagal (HTTP ${res.status}).`
      );
      const err = new Error(detail);
      err.status = res.status;
      err.data = data;
      throw err;
    }

    if (res.status === 204) return null;
    return res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}
