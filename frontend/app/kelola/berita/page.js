"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ambilApi } from "@/lib/api";
import { ambilAccessToken, hapusToken } from "@/lib/auth";
import SplitHeading from "@/components/SplitHeading";

const FORM_AWAL = {
  judul: "",
  ringkasan: "",
  isi: "",
  status: "terbit",
  gambar: null,
};

export default function KelolaBeritaPage() {
  const router = useRouter();
  const [daftar, setDaftar] = useState([]);
  const [form, setForm] = useState(FORM_AWAL);
  const [editSlug, setEditSlug] = useState("");
  const [pesanInfo, setPesanInfo] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);

  const muatBerita = useCallback(async () => {
    const token = ambilAccessToken();
    if (!token) {
      router.replace("/kelola/login");
      return;
    }
    setMemuat(true);
    try {
      const data = await ambilApi("kelola/berita/", { revalidate: 0, token });
      setDaftar(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      if (err?.status === 401) {
        hapusToken();
        router.replace("/kelola/login");
      } else {
        setPesanInfo({ tipe: "galat", teks: "Gagal memuat daftar berita." });
      }
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    muatBerita();
  }, [muatBerita]);

  const handleMulaiEdit = (item) => {
    setEditSlug(item.slug);
    setForm({
      judul: item.judul || "",
      ringkasan: item.ringkasan || "",
      isi: item.isi || item.konten || "",
      status: item.status || "terbit",
      gambar: null,
    });
    setPesanInfo(null);
  };

  const handleBatalEdit = () => {
    setEditSlug("");
    setForm(FORM_AWAL);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = ambilAccessToken();
    if (!token) return router.replace("/kelola/login");

    setMenyimpan(true);
    setPesanInfo(null);

    try {
      const payload = new FormData();
      payload.append("judul", form.judul);
      payload.append("ringkasan", form.ringkasan);
      payload.append("isi", form.isi);
      payload.append("status", form.status);
      if (form.gambar instanceof File) {
        payload.append("gambar", form.gambar);
      }

      if (editSlug) {
        await ambilApi(`kelola/berita/${editSlug}/`, {
          method: "PATCH",
          revalidate: 0,
          token,
          body: payload,
        });
        setPesanInfo({ tipe: "sukses", teks: "Berita berhasil diperbarui." });
      } else {
        await ambilApi("kelola/berita/", {
          method: "POST",
          revalidate: 0,
          token,
          body: payload,
        });
        setPesanInfo({ tipe: "sukses", teks: "Berita baru berhasil ditambahkan." });
      }

      handleBatalEdit();
      await muatBerita();
    } catch {
      setPesanInfo({ tipe: "galat", teks: "Gagal menyimpan berita. Periksa isian formulir." });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapus = async (slug) => {
    const token = ambilAccessToken();
    if (!token) return router.replace("/kelola/login");

    try {
      await ambilApi(`kelola/berita/${slug}/`, {
        method: "DELETE",
        revalidate: 0,
        token,
      });
      setPesanInfo({ tipe: "sukses", teks: "Berita berhasil dihapus." });
      if (editSlug === slug) handleBatalEdit();
      await muatBerita();
    } catch {
      setPesanInfo({ tipe: "galat", teks: "Gagal menghapus berita." });
    }
  };

  return (
    <section className="bagian">
      <div className="wadah">
        <div className="dash-kepala" style={{ marginBottom: "1.5rem" }}>
          <div>
            <p style={{ marginBottom: "0.35rem" }}>
              <Link href="/kelola">&larr; Kembali ke Dashboard</Link>
            </p>
            <SplitHeading text="Kelola Berita" as="h1" scrub={false} />
          </div>
        </div>

        {pesanInfo && (
          <div
            className={`pemberitahuan ${
              pesanInfo.tipe === "sukses" ? "pemberitahuan-sukses" : "pemberitahuan-galat"
            }`}
          >
            {pesanInfo.teks}
          </div>
        )}

        <div className="dua-kolom">
          <form onSubmit={handleSubmit} className="formulir">
            <h2>{editSlug ? "Ubah Berita" : "Tambah Berita Baru"}</h2>

            <div className="bidang">
              <label htmlFor="judul">Judul Berita</label>
              <input
                id="judul"
                type="text"
                required
                value={form.judul}
                onChange={(e) => setForm((p) => ({ ...p, judul: e.target.value }))}
              />
            </div>

            <div className="bidang">
              <label htmlFor="ringkasan">Ringkasan</label>
              <textarea
                id="ringkasan"
                rows={2}
                value={form.ringkasan}
                onChange={(e) => setForm((p) => ({ ...p, ringkasan: e.target.value }))}
              />
            </div>

            <div className="bidang">
              <label htmlFor="isi">Isi Berita</label>
              <textarea
                id="isi"
                rows={6}
                required
                value={form.isi}
                onChange={(e) => setForm((p) => ({ ...p, isi: e.target.value }))}
              />
            </div>

            <div className="bidang">
              <label htmlFor="status">Status Publikasi</label>
              <select
                id="status"
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              >
                <option value="terbit">Terbit</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div className="bidang">
              <label htmlFor="gambar">Gambar Utama (opsional)</label>
              <input
                id="gambar"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setForm((p) => ({ ...p, gambar: e.target.files?.[0] || null }))
                }
              />
            </div>

            <div className="aksi">
              <button type="submit" className="tombol" disabled={menyimpan}>
                {menyimpan ? "Menyimpan..." : editSlug ? "Simpan Perubahan" : "Publikasikan"}
              </button>
              {editSlug && (
                <button
                  type="button"
                  onClick={handleBatalEdit}
                  className="tombol tombol-kecil"
                  style={{ background: "#64748b", borderColor: "#64748b" }}
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div>
            <h2>Daftar Berita</h2>
            {memuat ? (
              <p className="kosong">Memuat data berita...</p>
            ) : daftar.length === 0 ? (
              <p className="kosong">Belum ada berita tersimpan.</p>
            ) : (
              <div className="tabel-bungkus">
                <table>
                  <thead>
                    <tr>
                      <th>Judul</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {daftar.map((item) => (
                      <tr key={item.slug || item.id}>
                        <td>{item.judul}</td>
                        <td>
                          <span
                            className={`lencana ${
                              item.status === "terbit" ? "lencana-terbit" : ""
                            }`}
                          >
                            {item.status || "terbit"}
                          </span>
                        </td>
                        <td>
                          <div className="aksi">
                            <button
                              type="button"
                              onClick={() => handleMulaiEdit(item)}
                              className="tombol tombol-kecil"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleHapus(item.slug)}
                              className="tombol tombol-kecil tombol-bahaya"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}