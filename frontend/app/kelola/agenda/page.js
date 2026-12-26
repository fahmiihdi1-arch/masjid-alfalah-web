"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ambilApi } from "@/lib/api";
import { ambilAccessToken, hapusToken } from "@/lib/auth";
import SplitHeading from "@/components/SplitHeading";

const FORM_AGENDA = {
  nama_kegiatan: "",
  waktu_mulai: "",
  tempat: "",
  keterangan: "",
};

export default function KelolaAgendaPage() {
  const router = useRouter();
  const [daftar, setDaftar] = useState([]);
  const [form, setForm] = useState(FORM_AGENDA);
  const [editId, setEditId] = useState(null);
  const [pesanInfo, setPesanInfo] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);

  const muatAgenda = useCallback(async () => {
    const token = ambilAccessToken();
    if (!token) {
      router.replace("/kelola/login");
      return;
    }
    setMemuat(true);
    try {
      const data = await ambilApi("kelola/agenda/", { revalidate: 0, token });
      setDaftar(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      if (err?.status === 401) {
        hapusToken();
        router.replace("/kelola/login");
      } else {
        setPesanInfo({ tipe: "galat", teks: "Gagal memuat daftar agenda." });
      }
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    muatAgenda();
  }, [muatAgenda]);

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      nama_kegiatan: item.nama_kegiatan || "",
      waktu_mulai: item.waktu_mulai ? item.waktu_mulai.slice(0, 16) : "",
      tempat: item.tempat || "",
      keterangan: item.keterangan || "",
    });
    setPesanInfo(null);
  };

  const handleBatal = () => {
    setEditId(null);
    setForm(FORM_AGENDA);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = ambilAccessToken();
    if (!token) return router.replace("/kelola/login");

    setMenyimpan(true);
    setPesanInfo(null);

    try {
      if (editId) {
        await ambilApi(`kelola/agenda/${editId}/`, {
          method: "PATCH",
          revalidate: 0,
          token,
          body: JSON.stringify(form),
        });
        setPesanInfo({ tipe: "sukses", teks: "Agenda berhasil diperbarui." });
      } else {
        await ambilApi("kelola/agenda/", {
          method: "POST",
          revalidate: 0,
          token,
          body: JSON.stringify(form),
        });
        setPesanInfo({ tipe: "sukses", teks: "Agenda baru berhasil ditambahkan." });
      }
      handleBatal();
      await muatAgenda();
    } catch {
      setPesanInfo({ tipe: "galat", teks: "Gagal menyimpan agenda. Periksa isian Anda." });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapus = async (id) => {
    const token = ambilAccessToken();
    if (!token) return router.replace("/kelola/login");

    try {
      await ambilApi(`kelola/agenda/${id}/`, {
        method: "DELETE",
        revalidate: 0,
        token,
      });
      setPesanInfo({ tipe: "sukses", teks: "Agenda berhasil dihapus." });
      if (editId === id) handleBatal();
      await muatAgenda();
    } catch {
      setPesanInfo({ tipe: "galat", teks: "Gagal menghapus agenda." });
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
            <SplitHeading text="Kelola Agenda" as="h1" scrub={false} />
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
            <h2>{editId ? "Ubah Agenda" : "Tambah Agenda Baru"}</h2>

            <div className="bidang">
              <label htmlFor="nama_kegiatan">Nama Kegiatan</label>
              <input
                id="nama_kegiatan"
                type="text"
                required
                value={form.nama_kegiatan}
                onChange={(e) => setForm((p) => ({ ...p, nama_kegiatan: e.target.value }))}
              />
            </div>

            <div className="bidang">
              <label htmlFor="waktu_mulai">Waktu Mulai</label>
              <input
                id="waktu_mulai"
                type="datetime-local"
                required
                value={form.waktu_mulai}
                onChange={(e) => setForm((p) => ({ ...p, waktu_mulai: e.target.value }))}
              />
            </div>

            <div className="bidang">
              <label htmlFor="tempat">Tempat</label>
              <input
                id="tempat"
                type="text"
                value={form.tempat}
                onChange={(e) => setForm((p) => ({ ...p, tempat: e.target.value }))}
              />
            </div>

            <div className="bidang">
              <label htmlFor="keterangan">Keterangan</label>
              <textarea
                id="keterangan"
                rows={4}
                value={form.keterangan}
                onChange={(e) => setForm((p) => ({ ...p, keterangan: e.target.value }))}
              />
            </div>

            <div className="aksi">
              <button type="submit" className="tombol" disabled={menyimpan}>
                {menyimpan ? "Menyimpan..." : editId ? "Simpan Perubahan" : "Tambah Agenda"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={handleBatal}
                  className="tombol tombol-kecil"
                  style={{ background: "#64748b", borderColor: "#64748b" }}
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div>
            <h2>Daftar Agenda</h2>
            {memuat ? (
              <p className="kosong">Memuat data agenda...</p>
            ) : daftar.length === 0 ? (
              <p className="kosong">Belum ada jadwal agenda.</p>
            ) : (
              <div className="tabel-bungkus">
                <table>
                  <thead>
                    <tr>
                      <th>Kegiatan</th>
                      <th>Waktu</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {daftar.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.nama_kegiatan}</strong>
                          {item.tempat && <div className="meta">{item.tempat}</div>}
                        </td>
                        <td className="meta">
                          {item.waktu_mulai
                            ? new Date(item.waktu_mulai).toLocaleString("id-ID", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "-"}
                        </td>
                        <td>
                          <div className="aksi">
                            <button
                              type="button"
                              onClick={() => handleEdit(item)}
                              className="tombol tombol-kecil"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleHapus(item.id)}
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