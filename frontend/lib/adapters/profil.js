export function adaptProfil(payload) {
  if (!payload) return null;

  const misi = Array.isArray(payload.misi)
    ? payload.misi
    : typeof payload.misi === "string"
      ? payload.misi
          .split(/\r?\n/)
          .map((baris) => baris.trim())
          .filter(Boolean)
      : [];

  const angkaPenting = Array.isArray(payload.angka_penting)
    ? payload.angka_penting.filter((item) => item?.label && item?.nilai)
    : [
        { label: payload.angka_1_label, nilai: payload.angka_1_nilai },
        { label: payload.angka_2_label, nilai: payload.angka_2_nilai },
        { label: payload.angka_3_label, nilai: payload.angka_3_nilai },
      ].filter((item) => item.label && item.nilai);

  return {
    nama: payload.nama || "",
    namaSingkat: payload.nama_singkat || "",
    jenis: payload.jenis || "",
    jenisLabel: payload.jenis_label || "",
    organisasiInduk: payload.organisasi_induk || "",
    tagline: payload.tagline || "",
    tentang: payload.tentang || "",
    sejarah: payload.sejarah || "",
    visi: payload.visi || "",
    misi,
    alamat: payload.alamat || "",
    telepon: payload.telepon || "",
    email: payload.email || "",
    jamLayanan: payload.jam_layanan || "",
    gambarUtama: payload.gambar_utama || null,
    angkaPenting,
  };
}
