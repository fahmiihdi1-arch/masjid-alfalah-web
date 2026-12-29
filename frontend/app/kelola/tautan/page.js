"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ambilApiAuth } from "@/lib/auth";
import {
  ambilSemuaHalaman,
  konfirmasiHapus,
  pesanGalat,
  tanganiGalatSesi,
} from "@/lib/admin";
import { adaptTautan } from "@/lib/adapters/konten";
import SplitHeading from "@/components/SplitHeading";

const FORM_AWAL = {
  nama: "",
  url: "",
  urutan: "0",
};

export default function KelolaTautanPage() {
  const router = useRouter();
  const [daftar, setDaftar] = useState([]);
  const [form, setForm] = useState(FORM_AWAL);
  const [editId, setEditId] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);
  const [pesanInfo, setPesanInfo] = useState(null);

  const muatData = useCallback(async () => {
    try {
      const data = await ambilSemuaHalaman("kelola/tautan/");
      setDaftar(data.map(adaptTautan).filter(Boolean));
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal memuat daftar tautan terkait."),
      });
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    let aktif = true;
    const muatAwal = async () => {
      try {
        const data = await ambilSemuaHalaman("kelola/tautan/");
        if (!aktif) return;
        setDaftar(data.map(adaptTautan).filter(Boolean));
      } catch (err) {
        if (!aktif || tanganiGalatSesi(err, router)) return;
        setPesanInfo({
          tipe: "galat",
          teks: pesanGalat(err, "Gagal memuat daftar tautan terkait."),
        });
      } finally {
        if (aktif) setMemuat(false);
      }
    };
    muatAwal();
    return () => {
      aktif = false;
    };
  }, [router]);

  const resetForm = () => {
    setEditId(null);
    setForm(FORM_AWAL);
  };

  const mulaiEdit = (item) => {
    setEditId(item.id);
    setForm({
      nama: item.nama || "",
      url: item.url || "",
      urutan: String(item.urutan ?? 0),
    });
    setPesanInfo(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMenyimpan(true);
    setPesanInfo(null);

    const payload = {
      nama: form.nama,
      url: form.url,
      urutan: Number(form.urutan) || 0,
    };

    try {
      if (editId) {
        await ambilApiAuth(`kelola/tautan/${editId}/`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setPesanInfo({ tipe: "sukses", teks: "Tautan terkait berhasil diperbarui." });
      } else {
        await ambilApiAuth("kelola/tautan/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setPesanInfo({ tipe: "sukses", teks: "Tautan terkait baru berhasil ditambahkan." });
      }
      resetForm();
      await muatData();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menyimpan tautan. Periksa isian formulir."),
      });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapus = async (item) => {
    if (!konfirmasiHapus(`tautan "${item.nama}"`)) return;
    try {
      await ambilApiAuth(`kelola/tautan/${item.id}/`, { method: "DELETE" });
      setPesanInfo({ tipe: "sukses", teks: "Tautan terkait berhasil dihapus." });
      if (editId === item.id) resetForm();
      await muatData();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menghapus tautan terkait."),
      });
    }
  };

  return (
    <section>
      <div className="kelola-kepala">
        <div>
          <SplitHeading text="Tautan Terkait" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            Daftar tautan penting yang ditampilkan di bagian footer situs.
          </p>
        </div>
      </div>

      {pesanInfo && (
        <div
          className={`pemberitahuan ${
            pesanInfo.tipe === "sukses" ? "pemberitahuan-sukses" : "pemberitahuan-galat"
          }`}
          role={pesanInfo.tipe === "sukses" ? "status" : "alert"}
        >
          {pesanInfo.teks}
        </div>
      )}

      <div className="kelola-dua-kolom">
        <form onSubmit={handleSubmit} className="formulir kelola-formulir">
          <h2>{editId ? "Ubah Tautan" : "Tambah Tautan Baru"}</h2>

          <div className="bidang">
            <label htmlFor="nama">Nama Tautan</label>
            <input
              id="nama"
              type="text"
              required
              value={form.nama}
              onChange={(e) => setForm((p) => ({ ...p, nama: e.target.value }))}
            />
          </div>

          <div className="bidang">
            <label htmlFor="url">URL</label>
            <input
              id="url"
              type="url"
              required
              value={form.url}
              onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
              placeholder="https://contoh.or.id"
            />
          </div>

          <div className="bidang">
            <label htmlFor="urutan">Urutan Tampil</label>
            <input
              id="urutan"
              type="number"
              min={0}
              value={form.urutan}
              onChange={(e) => setForm((p) => ({ ...p, urutan: e.target.value }))}
            />
          </div>

          <div className="aksi">
            <button type="submit" className="tombol" disabled={menyimpan}>
              {menyimpan
                ? "Menyimpan..."
                : editId
                  ? "Simpan Perubahan"
                  : "Tambah Tautan"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="tombol tombol-kecil tombol-sekunder"
              >
                Batal
              </button>
            )}
          </div>
        </form>

        <div>
          <h2>Daftar Tautan</h2>
          {memuat ? (
            <p className="kosong">Memuat daftar tautan...</p>
          ) : daftar.length === 0 ? (
            <p className="kosong">Belum ada tautan terkait tersimpan.</p>
          ) : (
            <div className="tabel-bungkus">
              <table>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>URL</th>
                    <th>Urutan</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.nama}</strong>
                      </td>
                      <td className="meta admin-url-sel">
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          {item.url}
                        </a>
                      </td>
                      <td className="meta">{item.urutan}</td>
                      <td>
                        <div className="aksi">
                          <button
                            type="button"
                            onClick={() => mulaiEdit(item)}
                            className="tombol tombol-kecil"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleHapus(item)}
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
    </section>
  );
}
