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
import { adaptBerita } from "@/lib/adapters/berita";
import { urlGambar } from "@/lib/media";
import {
  formatTanggalWaktu,
  inputDateTimeKeIso,
  isoKeInputDateTime,
} from "@/lib/format";
import SplitHeading from "@/components/SplitHeading";

const FORM_AWAL = {
  judul: "",
  ringkasan: "",
  isi: "",
  status: "terbit",
  tanggal_terbit: "",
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
    try {
      const data = await ambilSemuaHalaman("kelola/berita/");
      setDaftar(data.map(adaptBerita).filter(Boolean));
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal memuat daftar berita."),
      });
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    let aktif = true;
    const muatAwal = async () => {
      try {
        const data = await ambilSemuaHalaman("kelola/berita/");
        if (!aktif) return;
        setDaftar(data.map(adaptBerita).filter(Boolean));
      } catch (err) {
        if (!aktif || tanganiGalatSesi(err, router)) return;
        setPesanInfo({
          tipe: "galat",
          teks: pesanGalat(err, "Gagal memuat daftar berita."),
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

  const handleMulaiEdit = (item) => {
    setEditSlug(item.slug);
    setForm({
      judul: item.judul || "",
      ringkasan: item.ringkasan || "",
      isi: item.isi || "",
      status: item.status === "draf" ? "draf" : "terbit",
      tanggal_terbit: isoKeInputDateTime(item.tanggalTerbit),
      gambar: null,
    });
    setPesanInfo(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBatalEdit = () => {
    setEditSlug("");
    setForm(FORM_AWAL);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMenyimpan(true);
    setPesanInfo(null);

    try {
      const payload = new FormData();
      payload.append("judul", form.judul);
      payload.append("ringkasan", form.ringkasan);
      payload.append("isi", form.isi);
      payload.append("status", form.status);
      if (form.tanggal_terbit) {
        payload.append("tanggal_terbit", inputDateTimeKeIso(form.tanggal_terbit));
      }
      if (form.gambar instanceof File) {
        payload.append("gambar", form.gambar);
      }

      if (editSlug) {
        await ambilApiAuth(`kelola/berita/${editSlug}/`, {
          method: "PATCH",
          body: payload,
          timeoutMs: 30000,
        });
        setPesanInfo({ tipe: "sukses", teks: "Berita berhasil diperbarui." });
      } else {
        await ambilApiAuth("kelola/berita/", {
          method: "POST",
          body: payload,
          timeoutMs: 30000,
        });
        setPesanInfo({ tipe: "sukses", teks: "Berita baru berhasil ditambahkan." });
      }

      handleBatalEdit();
      await muatBerita();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menyimpan berita. Periksa isian formulir."),
      });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapus = async (item) => {
    if (!konfirmasiHapus(`berita "${item.judul}"`)) return;

    try {
      await ambilApiAuth(`kelola/berita/${item.slug}/`, { method: "DELETE" });
      setPesanInfo({ tipe: "sukses", teks: "Berita berhasil dihapus." });
      if (editSlug === item.slug) handleBatalEdit();
      await muatBerita();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menghapus berita."),
      });
    }
  };

  return (
    <section>
      <div className="kelola-kepala">
        <div>
          <SplitHeading text="Kelola Berita" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            Publikasi berita dan informasi kegiatan masjid.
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
          <h2>{editSlug ? "Ubah Berita" : "Tambah Berita Baru"}</h2>

          <div className="bidang">
            <label htmlFor="judul">Judul Berita</label>
            <input
              id="judul"
              type="text"
              required
              minLength={5}
              value={form.judul}
              onChange={(e) => setForm((p) => ({ ...p, judul: e.target.value }))}
            />
          </div>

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
            <label htmlFor="isi">Isi Berita</label>
            <textarea
              id="isi"
              rows={7}
              required
              value={form.isi}
              onChange={(e) => setForm((p) => ({ ...p, isi: e.target.value }))}
            />
          </div>

          <div className="form-baris">
            <div className="bidang">
              <label htmlFor="status">Status Publikasi</label>
              <select
                id="status"
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              >
                <option value="terbit">Terbit</option>
                <option value="draf">Draf</option>
              </select>
            </div>

            <div className="bidang">
              <label htmlFor="tanggal_terbit">Tanggal Terbit (opsional)</label>
              <input
                id="tanggal_terbit"
                type="datetime-local"
                value={form.tanggal_terbit}
                onChange={(e) =>
                  setForm((p) => ({ ...p, tanggal_terbit: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="bidang">
            <label htmlFor="gambar">
              Gambar Utama {editSlug ? "(biarkan kosong jika tidak diganti)" : "(opsional)"}
            </label>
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
              {menyimpan
                ? "Menyimpan..."
                : editSlug
                  ? "Simpan Perubahan"
                  : "Publikasikan"}
            </button>
            {editSlug && (
              <button
                type="button"
                onClick={handleBatalEdit}
                className="tombol tombol-kecil tombol-sekunder"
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
                    <th>Tanggal Terbit</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((item) => {
                    const gambar = item.gambar ? urlGambar(item.gambar) : "";
                    return (
                      <tr key={item.slug || item.id}>
                        <td>
                          <div className="admin-sel-judul">
                            {gambar && (
                              <img src={gambar} alt="" className="admin-thumb" />
                            )}
                            <span>{item.judul}</span>
                          </div>
                        </td>
                        <td>
                          <span
                            className={`lencana ${
                              item.status === "terbit" ? "lencana-terbit" : ""
                            }`}
                          >
                            {item.status === "terbit" ? "Terbit" : "Draf"}
                          </span>
                        </td>
                        <td className="meta">
                          {item.tanggalTerbit
                            ? formatTanggalWaktu(item.tanggalTerbit)
                            : "-"}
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
