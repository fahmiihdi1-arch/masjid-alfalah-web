const ZONA_WAKTU = "Asia/Jakarta";

function keTanggalValid(iso) {
  if (!iso) return null;
  const tanggal = iso instanceof Date ? iso : new Date(iso);
  return Number.isNaN(tanggal.getTime()) ? null : tanggal;
}

export function formatTanggal(iso, opsi = {}) {
  const tanggal = keTanggalValid(iso);
  if (!tanggal) return "";

  return new Intl.DateTimeFormat("id-ID", {
    timeZone: ZONA_WAKTU,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...opsi,
  }).format(tanggal);
}

export function formatTanggalPendek(iso, opsi = {}) {
  return formatTanggal(iso, {
    weekday: undefined,
    year: "numeric",
    month: "short",
    day: "numeric",
    ...opsi,
  });
}

export function formatJam(iso) {
  const tanggal = keTanggalValid(iso);
  if (!tanggal) return "";

  return new Intl.DateTimeFormat("id-ID", {
    timeZone: ZONA_WAKTU,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(tanggal);
}

export function formatTanggalWaktu(iso) {
  if (!keTanggalValid(iso)) return "";
  return `${formatTanggal(iso)} · ${formatJam(iso)} WIB`;
}

export function formatTanggalMasehi(tanggalYYYYMMDD, opsi = {}) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(tanggalYYYYMMDD || ""))) return "";
  const tanggal = new Date(`${tanggalYYYYMMDD}T12:00:00Z`);
  if (Number.isNaN(tanggal.getTime())) return "";

  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...opsi,
  }).format(tanggal);
}

export function tanggalHariIniJakarta(acuan = new Date()) {
  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_WAKTU,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .formatToParts(acuan)
    .reduce((hasil, item) => ({ ...hasil, [item.type]: item.value }), {});

  return `${bagian.year}-${bagian.month}-${bagian.day}`;
}

export function geserTanggal(tanggalYYYYMMDD, jumlahHari) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(tanggalYYYYMMDD || ""))) return "";
  const tanggal = new Date(`${tanggalYYYYMMDD}T00:00:00Z`);
  if (Number.isNaN(tanggal.getTime())) return "";
  tanggal.setUTCDate(tanggal.getUTCDate() + jumlahHari);
  return tanggal.toISOString().slice(0, 10);
}

export function isoKeInputDateTime(iso) {
  const tanggal = keTanggalValid(iso);
  if (!tanggal) return "";

  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_WAKTU,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .formatToParts(tanggal)
    .reduce((hasil, item) => ({ ...hasil, [item.type]: item.value }), {});

  return `${bagian.year}-${bagian.month}-${bagian.day}T${bagian.hour}:${bagian.minute}`;
}

export function inputDateTimeKeIso(nilai) {
  if (!nilai) return null;
  const teks = String(nilai).trim();
  const kandidat = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(teks)
    ? `${teks}:00+07:00`
    : teks;
  const tanggal = new Date(kandidat);
  if (Number.isNaN(tanggal.getTime())) return null;
  return tanggal.toISOString();
}

export function formatWaktuShalat(nilai) {
  if (!nilai || typeof nilai !== "string") return "--:--";
  return nilai.slice(0, 5);
}
