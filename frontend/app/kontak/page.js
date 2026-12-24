"use client";

import { useState } from "react";
import { ambilApi } from "@/lib/api";
import SplitHeading from "@/components/SplitHeading";

export default function KontakPage() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    subjek: "",
    pesan: "",
  });
  const [statusKirim, setStatusKirim] = useState(null);
  const [sedangKirim, setSedangKirim] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusKirim(null);
    setSedangKirim(true);

    try {
      await ambilApi("pesan/", {
        method: "POST",
        revalidate: 0,
        body: JSON.stringify(form),
      });
      setStatusKirim({
        tipe: "sukses",
        teks: "Pesan Anda berhasil dikirim. Terima kasih telah menghubungi pengurus masjid.",
      });
      setForm({ nama: "", email: "", subjek: "", pesan: "" });
    } catch {
      setStatusKirim({
        tipe: "galat",
        teks: "Pesan gagal dikirim. Silakan periksa isian Anda atau coba beberapa saat lagi.",
      });
    } finally {
      setSedangKirim(false);
    }
  };

  return (
    <section className="bagian">
      <div className="wadah">
        <SplitHeading text="Hubungi Kami" as="h1" scrub={false} />
        <p className="meta" style={{ marginBottom: "1.75rem" }}>
          Kirimkan pertanyaan, saran, atau informasi kegiatan kepada pengurus masjid.
        </p>

        <div className="dua-kolom">
          <form onSubmit={handleSubmit} className="formulir" noValidate>
            {statusKirim && (
              <div
                className={`pemberitahuan ${
                  statusKirim.tipe === "sukses" ? "pemberitahuan-sukses" : "pemberitahuan-galat"
                }`}
                role="status"
              >
                {statusKirim.teks}
              </div>
            )}

            <div className="bidang">
              <label htmlFor="nama">Nama Lengkap</label>
              <input
                id="nama"
                name="nama"
                type="text"
                required
                value={form.nama}
                onChange={handleChange}
                placeholder="Nama Anda"
              />
            </div>

            <div className="bidang">
              <label htmlFor="email">Email (opsional)</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="nama@contoh.com"
              />
            </div>

            <div className="bidang">
              <label htmlFor="subjek">Subjek</label>
              <input
                id="subjek"
                name="subjek"
                type="text"
                required
                value={form.subjek}
                onChange={handleChange}
                placeholder="Topik pesan"
              />
            </div>

            <div className="bidang">
              <label htmlFor="pesan">Isi Pesan</label>
              <textarea
                id="pesan"
                name="pesan"
                rows={5}
                required
                value={form.pesan}
                onChange={handleChange}
                placeholder="Tuliskan pesan atau pertanyaan Anda..."
              />
            </div>

            <button type="submit" className="tombol" disabled={sedangKirim}>
              {sedangKirim ? "Mengirim..." : "Kirim Pesan"}
            </button>
          </form>

          <div className="kartu kartu-isi">
            <h2>Informasi Sekretariat</h2>
            <p>
              Silakan gunakan formulir di samping untuk menyampaikan pertanyaan terkait layanan,
              jadwal kajian, maupun konfirmasi kegiatan di masjid.
            </p>
            <p className="meta" style={{ marginBottom: 0 }}>
              Pesan yang masuk akan ditinjau oleh pengurus melalui dashboard admin.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}