export const URUTAN_WAKTU_SHALAT = [
  { kunci: "imsak", label: "Imsak" },
  { kunci: "subuh", label: "Subuh" },
  { kunci: "terbit", label: "Terbit" },
  { kunci: "dhuha", label: "Dhuha" },
  { kunci: "dzuhur", label: "Dzuhur" },
  { kunci: "ashar", label: "Ashar" },
  { kunci: "maghrib", label: "Maghrib" },
  { kunci: "isya", label: "Isya" },
];

export const WAKTU_WAJIB_SHALAT = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];

const ALIAS_WAKTU = {
  imsak: ["imsak"],
  subuh: ["subuh", "fajr"],
  terbit: ["terbit", "sunrise"],
  dhuha: ["dhuha"],
  dzuhur: ["dzuhur", "zuhur", "dhuhr"],
  ashar: ["ashar", "asr"],
  maghrib: ["maghrib"],
  isya: ["isya", "isha"],
};

function normalisasiWaktu(raw) {
  const hasil = {};
  if (!raw || typeof raw !== "object") return hasil;

  for (const [kunci, nilai] of Object.entries(raw)) {
    const nama = String(kunci).toLowerCase();
    if (typeof nilai === "string" && nilai.trim()) {
      hasil[nama] = nilai.trim().slice(0, 5);
    }
  }
  return hasil;
}

export function adaptJadwalShalat(payload) {
  if (!payload) return null;

  const mentah =
    payload.jadwal ||
    payload.data?.jadwal ||
    payload.timings ||
    payload.data ||
    {};
  const waktuMentah = normalisasiWaktu(mentah);
  const jadwal = {};

  for (const [kunci, daftarAlias] of Object.entries(ALIAS_WAKTU)) {
    const ditemukan = daftarAlias.find((alias) => waktuMentah[alias]);
    jadwal[kunci] = ditemukan ? waktuMentah[ditemukan] : null;
  }

  return {
    sumber: payload.sumber || null,
    tanggal: payload.tanggal || payload.tanggal_masehi || null,
    lokasi: payload.lokasi || null,
    koordinat: payload.koordinat || null,
    zonaWaktu: payload.zona_waktu || null,
    jadwal,
    waktu: URUTAN_WAKTU_SHALAT.map((item) => ({
      ...item,
      nilai: jadwal[item.kunci] || null,
    })),
  };
}

export function adaptKhgt(payload) {
  if (!payload) return null;

  return {
    sumber: payload.sumber || null,
    standar: payload.standar || null,
    tanggalMasehi: payload.tanggal_masehi || null,
    masehiFormatted: payload.masehi_formatted || null,
    hari: payload.hari || null,
    tanggalHijriyah: payload.tanggal_hijriyah || payload.khgt || null,
    detail: payload.detail || null,
  };
}
