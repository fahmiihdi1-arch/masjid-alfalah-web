import { ambilApi } from "./api";

const KUNCI_ACCESS = "masjid_access_token";
const KUNCI_REFRESH = "masjid_refresh_token";
const KUNCI_PENGGUNA = "masjid_pengguna";

let janjiRefresh = null;

function adalahBrowser() {
  return typeof window !== "undefined";
}

export function simpanToken({ access, refresh } = {}) {
  if (!adalahBrowser()) return;
  if (access) window.sessionStorage.setItem(KUNCI_ACCESS, access);
  if (refresh) window.sessionStorage.setItem(KUNCI_REFRESH, refresh);
}

export function ambilAccessToken() {
  if (!adalahBrowser()) return "";
  return window.sessionStorage.getItem(KUNCI_ACCESS) || "";
}

export function ambilRefreshToken() {
  if (!adalahBrowser()) return "";
  return window.sessionStorage.getItem(KUNCI_REFRESH) || "";
}

export function simpanPengguna(pengguna) {
  if (!adalahBrowser() || !pengguna) return;
  window.sessionStorage.setItem(KUNCI_PENGGUNA, JSON.stringify(pengguna));
}

export function ambilPenggunaTersimpan() {
  if (!adalahBrowser()) return null;
  try {
    const mentah = window.sessionStorage.getItem(KUNCI_PENGGUNA);
    return mentah ? JSON.parse(mentah) : null;
  } catch {
    return null;
  }
}

export function hapusToken() {
  if (!adalahBrowser()) return;
  window.sessionStorage.removeItem(KUNCI_ACCESS);
  window.sessionStorage.removeItem(KUNCI_REFRESH);
  window.sessionStorage.removeItem(KUNCI_PENGGUNA);
}

export function buatGalatSesi(pesan = "Sesi berakhir. Silakan masuk kembali.") {
  const err = new Error(pesan);
  err.status = 401;
  return err;
}

export async function refreshAccessToken() {
  if (janjiRefresh) return janjiRefresh;

  const refresh = ambilRefreshToken();
  if (!refresh) {
    hapusToken();
    throw buatGalatSesi();
  }

  janjiRefresh = (async () => {
    try {
      const data = await ambilApi("auth/token/refresh/", {
        method: "POST",
        body: JSON.stringify({ refresh }),
        revalidate: 0,
        timeoutMs: 10000,
      });
      simpanToken({
        access: data?.access,
        refresh: data?.refresh || refresh,
      });
      return data;
    } catch {
      hapusToken();
      throw buatGalatSesi();
    } finally {
      janjiRefresh = null;
    }
  })();

  return janjiRefresh;
}

/**
 * Panggil endpoint terproteksi dengan access token. Bila 401, coba refresh
 * token sekali lalu ulangi permintaan.
 */
export async function ambilApiAuth(path, opsi = {}) {
  const { sudahDicoba, ...init } = opsi;
  const access = ambilAccessToken();

  if (!access) {
    throw buatGalatSesi("Anda belum masuk. Silakan masuk terlebih dahulu.");
  }

  try {
    return await ambilApi(path, {
      ...init,
      token: access,
      revalidate: 0,
    });
  } catch (err) {
    if (err?.status !== 401 || sudahDicoba) throw err;

    await refreshAccessToken();
    return ambilApi(path, {
      ...init,
      token: ambilAccessToken(),
      revalidate: 0,
    });
  }
}

export async function ambilPengguna({ paksa = false } = {}) {
  if (!paksa) {
    const tersimpan = ambilPenggunaTersimpan();
    if (tersimpan) return tersimpan;
  }

  const pengguna = await ambilApiAuth("auth/me/");
  simpanPengguna(pengguna);
  return pengguna;
}

export async function loginPengurus(username, password) {
  const tokens = await ambilApi("auth/token/", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    revalidate: 0,
    timeoutMs: 15000,
  });

  simpanToken(tokens || {});

  try {
    const pengguna = await ambilPengguna({ paksa: true });
    if (!pengguna?.is_staff) {
      hapusToken();
      const err = new Error(
        "Akun ini tidak memiliki izin staf untuk mengakses dashboard pengurus."
      );
      err.status = 403;
      throw err;
    }
    return { tokens, pengguna };
  } catch (err) {
    hapusToken();
    throw err;
  }
}

export async function logoutPengurus() {
  try {
    const refresh = ambilRefreshToken();
    const access = ambilAccessToken();
    if (refresh && access) {
      await ambilApi("auth/logout/", {
        method: "POST",
        token: access,
        revalidate: 0,
        timeoutMs: 8000,
        body: JSON.stringify({ refresh }),
      });
    }
  } catch {
    // Abaikan kegagalan jaringan saat logout; token lokal tetap dibersihkan.
  } finally {
    hapusToken();
  }
}
