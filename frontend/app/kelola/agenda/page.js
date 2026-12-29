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
import { adaptAgenda } from "@/lib/adapters/agenda";
import {
  formatTanggalWaktu,
  inputDateTimeKeIso,
  isoKeInputDateTime,
} from "@/lib/format";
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
    try {
      const data = await ambilSemuaHalaman("kelola/agenda/");
      setDaftar(data.map(adaptAgenda).filter(Boolean));
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal memuat daftar agenda."),
      });
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    let aktif = true;
    const muatAwal = async () => {
      try {
        const data = await ambilSemuaHalaman("kelola/agenda/");
        if (!aktif) return;
        setDaftar(data.map(adaptAgenda).filter(Boolean));
      } catch (err) {
        if (!aktif || tanganiGalatSesi(err, router)) return;
        setPesanInfo({
          tipe: "galat",
          teks: pesanGalat(err, "Gagal memuat daftar agenda."),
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

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      nama_kegiatan: item.judul || "",
      waktu_mulai: isoKeInputDateTime(item.tanggalMulai),
      tempat: item.lokasi || "",
      keterangan: item.deskripsi || "",
    });
    setPesanInfo(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBatal = () => {
    setEditId(null);
    setForm(FORM_AGENDA);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMenyimpan(true);
    setPesanInfo(null);

    const payload = {
      nama_kegiatan: form.nama_kegiatan,
      waktu_mulai: inputDateTimeKeIso(form.waktu_mulai),
      tempat: form.tempat,
      keterangan: form.keterangan,
    };

    try {
      if (editId) {
        await ambilApiAuth(`kelola/agenda/${editId}/`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setPesanInfo({ tipe: "sukses", teks: "Agenda berhasil diperbarui." });
      } else {
        await ambilApiAuth("kelola/agenda/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setPesanInfo({ tipe: "sukses", teks: "Agenda baru berhasil ditambahkan." });
      }
      handleBatal();
      await muatAgenda();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menyimpan agenda. Periksa isian Anda."),
      });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapus = async (item) => {
    if (!konfirmasiHapus(`agenda "${item.judul}"`)) return;

    try {
      await ambilApiAuth(`kelola/agenda/${item.id}/`, { method: "DELETE" });
      setPesanInfo({ tipe: "sukses", teks: "Agenda berhasil dihapus." });
      if (editId === item.id) handleBatal();
      await muatAgenda();
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menghapus agenda."),
      });
    }
  };

  return (
    <section>
      <div className="kelola-kepala">
        <div>
          <SplitHeading text="Kelola Agenda" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            Tambah, perbarui, dan hapus jadwal kegiatan masjid.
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
          <h2>{editId ? "Ubah Agenda" : "Tambah Agenda Baru"}</h2>

          <div className="bidang">
            <label htmlFor="nama_kegiatan">Nama Kegiatan</label>
            <input
              id="nama_kegiatan"
              type="text"
              required
              value={form.nama_kegiatan}
              onChange={(e) =>
                setForm((p) => ({ ...p, nama_kegiatan: e.target.value }))
              }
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
              required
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
              {menyimpan
                ? "Menyimpan..."
                : editId
                  ? "Simpan Perubahan"
                  : "Tambah Agenda"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={handleBatal}
                className="tombol tombol-kecil tombol-sekunder"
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
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftar.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.judul}</strong>
                        {item.lokasi && <div className="meta">{item.lokasi}</div>}
                      </td>
                      <td className="meta">
                        {item.tanggalMulai
                          ? formatTanggalWaktu(item.tanggalMulai)
                          : "-"}
                      </td>
                      <td>
                        <span
                          className={`lencana ${item.isSelesai ? "" : "lencana-terbit"}`}
                        >
                          {item.isSelesai ? "Selesai" : "Akan Datang"}
                        </span>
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
