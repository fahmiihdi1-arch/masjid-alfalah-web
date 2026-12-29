import { adaptHalaman } from "./bersama";

export function adaptBerita(item) {
  if (!item) return null;

  return {
    id: item.id,
    slug: item.slug,
    judul: item.judul || "",
    ringkasan: item.ringkasan || "",
    isi: item.isi ?? item.konten ?? "",
    status: item.status || "draf",
    gambar: item.gambar || null,
    tanggalTerbit: item.tanggal_terbit || null,
  };
}

export function adaptHalamanBerita(payload) {
  return adaptHalaman(payload, adaptBerita);
}
