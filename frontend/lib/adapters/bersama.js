export function ambilDaftar(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  return [];
}

export function adaptHalaman(payload, adapter) {
  if (Array.isArray(payload)) {
    return {
      items: payload.map(adapter),
      count: payload.length,
      hasNext: false,
      hasPrev: false,
    };
  }

  const daftar = ambilDaftar(payload);
  return {
    items: daftar.map(adapter),
    count: typeof payload?.count === "number" ? payload.count : daftar.length,
    hasNext: Boolean(payload?.next),
    hasPrev: Boolean(payload?.previous),
  };
}
