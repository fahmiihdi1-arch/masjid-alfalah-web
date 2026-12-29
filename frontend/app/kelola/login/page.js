"use client";

import { useState } from "react";
import Link from "next/link";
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
      router.replace("/kelola");
      router.refresh();
    } catch (err) {
      setGalat(
        err?.message ||
          "Username atau password tidak valid, atau server API belum dapat dihubungi."
      );
    } finally {
      setMemuat(false);
    }
  };

  return (
    <main className="kelola-login">
      <div className="kelola-login-kartu">
        <p className="jadwal-eyebrow">Masjid Al-Falah Baluwarti</p>
        <SplitHeading text="Masuk Dashboard Pengurus" as="h1" scrub={false} />
        <p className="meta" style={{ marginBottom: "1.5rem" }}>
          Gunakan akun pengurus/staf masjid untuk mengelola berita, agenda, profil,
          program, dan pesan jamaah.
        </p>

        <form onSubmit={handleSubmit} className="formulir kelola-login-form" noValidate>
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

        <p className="meta" style={{ marginTop: "1rem", marginBottom: 0 }}>
          <Link href="/">&larr; Kembali ke situs utama</Link>
        </p>
      </div>
    </main>
  );
}
