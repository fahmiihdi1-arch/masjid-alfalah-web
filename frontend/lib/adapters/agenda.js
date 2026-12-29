import { adaptHalaman, ambilDaftar } from "./bersama";

export function adaptAgenda(item) {
  if (!item) return null;

  const tanggalMulai = item.waktu_mulai || item.tanggal_mulai || null;
  const waktu = tanggalMulai ? new Date(tanggalMulai).getTime() : NaN;

  return {
    id: item.id,
    judul: item.nama_kegiatan || item.judul || "",
    deskripsi: item.keterangan || item.deskripsi || "",
    tanggalMulai,
    lokasi: item.tempat || item.lokasi || "",
    isSelesai: Number.isFinite(waktu) ? waktu < Date.now() : false,
  };
}

export function adaptDaftarAgenda(payload) {
  return ambilDaftar(payload).map(adaptAgenda);
}

export function adaptHalamanAgenda(payload) {
  return adaptHalaman(payload, adaptAgenda);
}
