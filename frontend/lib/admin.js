import { ambilApiAuth, hapusToken } from "./auth";

export function tanganiGalatSesi(err, router) {
  if (err?.status === 401) {
    hapusToken();
    router.replace("/kelola/login");
    return true;
  }
  return false;
}

export function pesanGalat(err, cadangan = "Terjadi kesalahan. Silakan coba lagi.") {
  return err?.message || cadangan;
}

export function konfirmasiHapus(nama = "data ini") {
  if (typeof window === "undefined") return false;
  return window.confirm(`Hapus ${nama}? Tindakan ini tidak dapat dibatalkan.`);
}

export function formDataDari(entri) {
  const data = new FormData();
  for (const [kunci, nilai] of Object.entries(entri)) {
    if (nilai === undefined || nilai === null) continue;
    data.append(kunci, nilai);
  }
  return data;
}

/**
 * Ambil seluruh item dari endpoint terproteksi (maksimal 100 per halaman)
 * dengan mengikuti tautan paginasi `next`.
 */
export async function ambilSemuaHalaman(path) {
  const hasil = [];
  let halaman = 1;
  let adaHalamanBerikutnya = true;

  while (adaHalamanBerikutnya) {
    const pemisah = path.includes("?") ? "&" : "?";
    const data = await ambilApiAuth(
      `${path}${pemisah}page_size=100&page=${halaman}`,
      { timeoutMs: 20000 }
    );

    if (Array.isArray(data)) {
      hasil.push(...data);
      break;
    }

    hasil.push(...(data?.results || []));
    adaHalamanBerikutnya = Boolean(data?.next);
    halaman += 1;

    if (halaman > 50) break;
  }

  return hasil;
}
