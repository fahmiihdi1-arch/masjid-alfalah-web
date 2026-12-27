
const URL_PUBLIK =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://alfalah.pythonanywhere.com/api";

const URL_INTERNAL =
  process.env.API_INTERNAL_URL ||
  "https://alfalah.pythonanywhere.com/api";

export function apiUrl(path) {
  const base = typeof window === "undefined" ? URL_INTERNAL : URL_PUBLIK;
  return `${base.replace(/\/$/, "")}/${String(path || "").replace(/^\//, "")}`;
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

  const opsi = {
    ...init,
    headers,
    signal: init.signal || controller?.signal,
    ...(token || revalidate === 0
      ? { cache: "no-store" }
      : { next: { revalidate } }),
  };

  try {
    const res = await fetch(apiUrl(path), opsi);

    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const data = await res.json();
        detail = typeof data === "string" ? data : JSON.stringify(data);
      } catch {}

      const err = new Error(detail);
      err.status = res.status;
      throw err;
    }

    if (res.status === 204) return null;
    return res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}
