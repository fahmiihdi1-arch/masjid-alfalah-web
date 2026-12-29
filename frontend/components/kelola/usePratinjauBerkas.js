"use client";

import { useEffect, useMemo } from "react";

export function usePratinjauBerkas(file, urlSaatIni) {
  const urlBerkas = useMemo(
    () => (file instanceof File ? URL.createObjectURL(file) : ""),
    [file]
  );

  useEffect(() => {
    if (!urlBerkas) return undefined;
    return () => URL.revokeObjectURL(urlBerkas);
  }, [urlBerkas]);

  return urlBerkas || urlSaatIni || "";
}
