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
import { adaptPengurus } from "@/lib/adapters/konten";
import { urlGambar } from "@/lib/media";
import { usePratinjauBerkas } from "@/components/kelola/usePratinjauBerkas";
import SplitHeading from "@/components/SplitHeading";

const FORM_AWAL = {
  nama: "",
  jabatan: "",
  periode: "",
  urutan: "0",
};

export default function KelolaPengurusPage() {
  const router = useRouter();
  const [daftar, setDaftar] = useState([]);
  const [form, setForm] = useState(FORM_AWAL);
  const [editId, setEditId] = useState(null);
  const [fotoSaatIni, setFotoSaatIni] = useState("");
  const [fileFoto, setFileFoto] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [memuat, setMemuat] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);
  const [pesanInfo, setPesanInfo] = useState(null);

  const muatData = useCallback(async () => {
    try {
      const data = await ambilSemuaHalaman("kelola/pengurus/");
      setDaftar(data.map(adaptPengurus).filter(Boolean));
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal memuat daftar pengurus."),
      });
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    let aktif = true;
    const muatAwal = async () => {
      try {
        const data = await ambilSemuaHalaman("kelola/pengurus/");
        if (!aktif) return;
        setDaftar(data.map(adaptPengurus).filter(Boolean));
      } catch (err) {
        if (!aktif || tanganiGalatSesi(err, router)) return;
        setPesanInfo({
          tipe: "galat",
          teks: pesanGalat(err, "Gagal memuat daftar pengurus."),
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
    setFotoSaatIni("");
    setFileFoto(null);
    setFileKey((k) => k + 1);
  };

  const mulaiEdit = (item) => {
    setEditId(item.id);
    setForm({
      nama: item.nama || "",
      jabatan: item.jabatan || "",
      periode: item.periode || "",
      urutan: String(item.urutan ?? 0),
    });
    setFotoSaatIni(item.foto || "");
    setFileFoto(null);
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
      payload.append("jabatan", form.jabatan);
      payload.append("periode", form.periode);
      payload.append("urutan", String(Number(form.urutan) || 0));
      if (fileFoto instanceof File) payload.append("foto", fileFoto);

      if (editId) {
        await ambilApiAuth(`kelola/pengurus/${editId}/`, {
          method: "PATCH",
          body: payload,
          timeoutMs: 30000,
        });
        setPesanInfo({ tipe: "sukses", teks: "Data pengurus berhasil diperbarui." });
      } else {
        await ambilApiAuth("kelola/pengurus/", {
          method: "POST",
          body: payload,
          timeoutMs: 30000,
        });
        setPesanInfo({ tipe: "sukses", teks: "Pengurus baru berhasil ditambahkan." });
      }
      resetForm();
      await muatData();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menyimpan data pengurus. Periksa isian formulir."),
      });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapus = async (item) => {
    if (!konfirmasiHapus(`pengurus "${item.nama}"`)) return;
    try {
      await ambilApiAuth(`kelola/pengurus/${item.id}/`, { method: "DELETE" });
      setPesanInfo({ tipe: "sukses", teks: "Data pengurus berhasil dihapus." });
      if (editId === item.id) resetForm();
      await muatData();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menghapus data pengurus."),
      });
    }
  };

  const pratinjau = usePratinjauBerkas(
    fileFoto,
    fotoSaatIni ? urlGambar(fotoSaatIni) : ""
  );

  return (
    <section>
      <div className="kelola-kepala">
        <div>
          <SplitHeading text="Kelola Pengurus" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            Daftar pengurus yang tampil di halaman profil masjid.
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
          <h2>{editId ? "Ubah Data Pengurus" : "Tambah Pengurus"}</h2>

          <div className="bidang">
            <label htmlFor="nama">Nama</label>
            <input
              id="nama"
              type="text"
              required
              value={form.nama}
              onChange={(e) => setForm((p) => ({ ...p, nama: e.target.value }))}
            />
          </div>

          <div className="bidang">
            <label htmlFor="jabatan">Jabatan</label>
            <input
              id="jabatan"
              type="text"
              required
              value={form.jabatan}
              onChange={(e) => setForm((p) => ({ ...p, jabatan: e.target.value }))}
            />
          </div>

          <div className="form-baris">
            <div className="bidang">
              <label htmlFor="periode">Periode</label>
              <input
                id="periode"
                type="text"
                required
                value={form.periode}
                onChange={(e) => setForm((p) => ({ ...p, periode: e.target.value }))}
                placeholder="Contoh: 2022–2027"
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
          </div>

          <div className="bidang">
            <label htmlFor="foto">
              Foto {editId ? "(biarkan kosong jika tidak diganti)" : "(opsional)"}
            </label>
            <input
              key={fileKey}
              id="foto"
              type="file"
              accept="image/*"
              onChange={(e) => setFileFoto(e.target.files?.[0] || null)}
            />
          </div>

          {pratinjau && (
            <div className="admin-pratinjau admin-pratinjau-bulat">
              <img src={pratinjau} alt="Pratinjau foto pengurus" />
            </div>
          )}

          <div className="aksi">
            <button type="submit" className="tombol" disabled={menyimpan}>
              {menyimpan
                ? "Menyimpan..."
                : editId
                  ? "Simpan Perubahan"
                  : "Tambah Pengurus"}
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
          <h2>Daftar Pengurus</h2>
          {memuat ? (
            <p className="kosong">Memuat data pengurus...</p>
          ) : daftar.length === 0 ? (
            <p className="kosong">Belum ada data pengurus.</p>
          ) : (
            <div className="tabel-bungkus">
              <table>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>Jabatan</th>
                    <th>Periode</th>
                    <th>Urutan</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((item) => {
                    const foto = item.foto ? urlGambar(item.foto) : "";
                    return (
                      <tr key={item.id}>
                        <td>
                          <div className="admin-sel-judul">
                            {foto ? (
                              <img src={foto} alt="" className="admin-thumb admin-thumb-bulat" />
                            ) : (
                              <span className="admin-thumb admin-thumb-bulat admin-thumb-kosong">
                                {item.nama.charAt(0).toUpperCase()}
                              </span>
                            )}
                            <span>{item.nama}</span>
                          </div>
                        </td>
                        <td>{item.jabatan}</td>
                        <td className="meta">{item.periode || "-"}</td>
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
