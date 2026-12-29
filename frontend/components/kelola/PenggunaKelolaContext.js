"use client";

import { createContext, useContext } from "react";

export const PenggunaKelolaContext = createContext(null);

export function usePenggunaKelola() {
  return useContext(PenggunaKelolaContext);
}
