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
import { adaptLayanan } from "@/lib/adapters/konten";
import { urlGambar } from "@/lib/media";
import { usePratinjauBerkas } from "@/components/kelola/usePratinjauBerkas";
import SplitHeading from "@/components/SplitHeading";

const FORM_AWAL = {
  nama: "",
  ringkasan: "",
  deskripsi: "",
  urutan: "0",
};

export default function KelolaLayananPage() {
  const router = useRouter();
  const [daftar, setDaftar] = useState([]);
  const [form, setForm] = useState(FORM_AWAL);
  const [editId, setEditId] = useState(null);
  const [slugSaatIni, setSlugSaatIni] = useState("");
  const [gambarSaatIni, setGambarSaatIni] = useState("");
  const [fileGambar, setFileGambar] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [memuat, setMemuat] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);
  const [pesanInfo, setPesanInfo] = useState(null);

  const muatData = useCallback(async () => {
    try {
      const data = await ambilSemuaHalaman("kelola/layanan/");
      setDaftar(data.map(adaptLayanan).filter(Boolean));
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal memuat daftar program & layanan."),
      });
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    let aktif = true;
    const muatAwal = async () => {
      try {
        const data = await ambilSemuaHalaman("kelola/layanan/");
        if (!aktif) return;
        setDaftar(data.map(adaptLayanan).filter(Boolean));
      } catch (err) {
        if (!aktif || tanganiGalatSesi(err, router)) return;
        setPesanInfo({
          tipe: "galat",
          teks: pesanGalat(err, "Gagal memuat daftar program & layanan."),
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
    setSlugSaatIni("");
    setForm(FORM_AWAL);
    setGambarSaatIni("");
    setFileGambar(null);
    setFileKey((k) => k + 1);
  };

  const mulaiEdit = (item) => {
    setEditId(item.id);
    setSlugSaatIni(item.slug || "");
    setForm({
      nama: item.nama || "",
      ringkasan: item.ringkasan || "",
      deskripsi: item.deskripsi || "",
      urutan: String(item.urutan ?? 0),
    });
    setGambarSaatIni(item.gambar || "");
    setFileGambar(null);
    setFileKey((k) => k + 1);
    setPesanInfo(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMenyimpan(true);
    setPesanInfo(null);
    try {
      const payload = new FormData();
      payload.append("nama", form.nama);
      payload.append("ringkasan", form.ringkasan);
      payload.append("deskripsi", form.deskripsi);
      payload.append("urutan", String(Number(form.urutan) || 0));
      if (fileGambar instanceof File) payload.append("gambar", fileGambar);

      if (editId) {
        await ambilApiAuth(`kelola/layanan/${editId}/`, {
          method: "PATCH",
          body: payload,
          timeoutMs: 30000,
        });
        setPesanInfo({ tipe: "sukses", teks: "Program & layanan berhasil diperbarui." });
      } else {
        await ambilApiAuth("kelola/layanan/", {
          method: "POST",
          body: payload,
          timeoutMs: 30000,
        });
        setPesanInfo({ tipe: "sukses", teks: "Program & layanan baru berhasil ditambahkan." });
      }
      resetForm();
      await muatData();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menyimpan program & layanan. Periksa isian formulir."),
      });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapus = async (item) => {
    if (!konfirmasiHapus(`program & layanan "${item.nama}"`)) return;
    try {
      await ambilApiAuth(`kelola/layanan/${item.id}/`, { method: "DELETE" });
      setPesanInfo({ tipe: "sukses", teks: "Program & layanan berhasil dihapus." });
      if (editId === item.id) resetForm();
      await muatData();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menghapus program & layanan."),
      });
    }
  };

  const pratinjau = usePratinjauBerkas(
    fileGambar,
    gambarSaatIni ? urlGambar(gambarSaatIni) : ""
  );

  return (
    <section>
      <div className="kelola-kepala">
        <div>
          <SplitHeading text="Program & Layanan" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            Program unggulan dan layanan jamaah yang ditampilkan di situs.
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
          <h2>{editId ? "Ubah Program & Layanan" : "Tambah Program & Layanan"}</h2>

          <div className="bidang">
            <label htmlFor="nama">Nama Program</label>
            <input
              id="nama"
              type="text"
              required
              value={form.nama}
              onChange={(e) => setForm((p) => ({ ...p, nama: e.target.value }))}
            />
          </div>

          {editId && (
            <p className="meta">
              Slug: <code>{slugSaatIni}</code> (dibuat otomatis dari nama)
            </p>
          )}

          <div className="bidang">
            <label htmlFor="ringkasan">Ringkasan</label>
            <textarea
              id="ringkasan"
              rows={2}
              required
              value={form.ringkasan}
              onChange={(e) => setForm((p) => ({ ...p, ringkasan: e.target.value }))}
            />
          </div>

          <div className="bidang">
            <label htmlFor="deskripsi">Deskripsi</label>
            <textarea
              id="deskripsi"
              rows={5}
              required
              value={form.deskripsi}
              onChange={(e) => setForm((p) => ({ ...p, deskripsi: e.target.value }))}
            />
          </div>

          <div className="form-baris">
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
            <div className="bidang">
              <label htmlFor="gambar">
                Gambar {editId ? "(biarkan kosong jika tidak diganti)" : "(opsional)"}
              </label>
              <input
                key={fileKey}
                id="gambar"
                type="file"
                accept="image/*"
                onChange={(e) => setFileGambar(e.target.files?.[0] || null)}
              />
            </div>
          </div>

          {pratinjau && (
            <div className="admin-pratinjau">
              <img src={pratinjau} alt="Pratinjau gambar program" />
            </div>
          )}

          <div className="aksi">
            <button type="submit" className="tombol" disabled={menyimpan}>
              {menyimpan
                ? "Menyimpan..."
                : editId
                  ? "Simpan Perubahan"
                  : "Tambah Program"}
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
          <h2>Daftar Program &amp; Layanan</h2>
          {memuat ? (
            <p className="kosong">Memuat data program & layanan...</p>
          ) : daftar.length === 0 ? (
            <p className="kosong">Belum ada program & layanan tersimpan.</p>
          ) : (
            <div className="tabel-bungkus">
              <table>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>Ringkasan</th>
                    <th>Urutan</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((item) => {
                    const gambar = item.gambar ? urlGambar(item.gambar) : "";
                    return (
                      <tr key={item.id}>
                        <td>
                          <div className="admin-sel-judul">
                            {gambar ? (
                              <img src={gambar} alt="" className="admin-thumb" />
                            ) : null}
                            <span>{item.nama}</span>
                          </div>
                        </td>
                        <td className="meta">{item.ringkasan}</td>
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
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
