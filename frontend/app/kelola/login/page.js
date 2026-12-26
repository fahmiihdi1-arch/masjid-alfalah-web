"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginPengurus } from "@/lib/auth";
import SplitHeading from "@/components/SplitHeading";

export default function LoginKelolaPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [galat, setGalat] = useState("");
  const [memuat, setMemuat] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGalat("");
    setMemuat(true);

    try {
      await loginPengurus(username, password);
      router.push("/kelola");
      router.refresh();
    } catch (err) {
      console.error("Error login:", err);
      setGalat(err?.message || "Username atau password tidak valid, atau server API belum dapat dihubungi.");
    } finally {
      setMemuat(false);
    }
  };

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading text="Masuk Dashboard Pengurus" as="h1" scrub={false} />
        <p className="meta" style={{ marginBottom: "1.5rem" }}>
          Gunakan akun pengurus/staf masjid untuk mengelola berita, agenda, dan pesan jamaah.
        </p>

        <form onSubmit={handleSubmit} className="formulir" noValidate>
          {galat && (
            <div className="pemberitahuan pemberitahuan-galat" role="alert">
              {galat}
            </div>
          )}

          <div className="bidang">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username pengurus"
            />
          </div>

          <div className="bidang">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
            />
          </div>

          <button type="submit" className="tombol" disabled={memuat}>
            {memuat ? "Memproses..." : "Masuk"}
          </button>
        </form>
      </div>
    </section>
  );
}