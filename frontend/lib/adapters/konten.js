import { adaptHalaman, ambilDaftar } from "./bersama";

export function adaptPengurus(item) {
  if (!item) return null;
  return {
    id: item.id,
    nama: item.nama || "",
    jabatan: item.jabatan || "",
    periode: item.periode || "",
    foto: item.foto || null,
    urutan: item.urutan ?? 0,
  };
}

export function adaptLayanan(item) {
  if (!item) return null;
  return {
    id: item.id,
    nama: item.nama || "",
    slug: item.slug || "",
    ringkasan: item.ringkasan || "",
    deskripsi: item.deskripsi || "",
    gambar: item.gambar || null,
    urutan: item.urutan ?? 0,
  };
}

export function adaptTautan(item) {
  if (!item) return null;
  return {
    id: item.id,
    nama: item.nama || "",
    url: item.url || "",
    urutan: item.urutan ?? 0,
  };
}

export function adaptPesan(item) {
  if (!item) return null;
  return {
    id: item.id,
    nama: item.nama || "",
    email: item.email || "",
    subjek: item.subjek || "",
    pesan: item.pesan || "",
    waktuKirim: item.waktu_kirim || null,
    sudahDibaca: Boolean(item.sudah_dibaca),
  };
}

export function adaptDaftarPengurus(payload) {
  return ambilDaftar(payload).map(adaptPengurus);
}

export function adaptHalamanPengurus(payload) {
  return adaptHalaman(payload, adaptPengurus);
}

export function adaptHalamanLayanan(payload) {
  return adaptHalaman(payload, adaptLayanan);
}

export function adaptHalamanTautan(payload) {
  return adaptHalaman(payload, adaptTautan);
}

export function adaptHalamanPesan(payload) {
  return adaptHalaman(payload, adaptPesan);
}
