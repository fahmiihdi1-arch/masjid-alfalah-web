"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ambilApiAuth } from "@/lib/auth";
import {
  konfirmasiHapus,
  pesanGalat,
  tanganiGalatSesi,
} from "@/lib/admin";
import { urlGambar } from "@/lib/media";
import { usePratinjauBerkas } from "@/components/kelola/usePratinjauBerkas";
import SplitHeading from "@/components/SplitHeading";

const OPSI_JENIS = [
  { value: "prm", label: "PRM (Pimpinan Ranting Muhammadiyah)" },
  { value: "aum_pendidikan", label: "AUM pendidikan" },
  { value: "aum_kesehatan", label: "AUM kesehatan" },
  { value: "aum_sosial", label: "AUM sosial" },
  { value: "aum_ekonomi", label: "AUM ekonomi" },
  { value: "aum_lainnya", label: "AUM lainnya (termasuk masjid)" },
];

const FORM_PROFIL = {
  nama: "",
  nama_singkat: "",
  jenis: "aum_lainnya",
  organisasi_induk: "",
  tagline: "",
  tentang: "",
  sejarah: "",
  visi: "",
  misi: "",
  alamat: "",
  telepon: "",
  email: "",
  jam_layanan: "",
  angka_1_label: "",
  angka_1_nilai: "",
  angka_2_label: "",
  angka_2_nilai: "",
  angka_3_label: "",
  angka_3_nilai: "",
};

const KUNCI_FORM = Object.keys(FORM_PROFIL);

function formDariData(data) {
  const hasil = { ...FORM_PROFIL };
  for (const kunci of KUNCI_FORM) {
    hasil[kunci] = data?.[kunci] ?? "";
  }
  if (!OPSI_JENIS.some((opsi) => opsi.value === hasil.jenis)) {
    hasil.jenis = "aum_lainnya";
  }
  return hasil;
}

export default function KelolaProfilPage() {
  const router = useRouter();
  const [form, setForm] = useState(FORM_PROFIL);
  const [adaProfil, setAdaProfil] = useState(true);
  const [gambarSaatIni, setGambarSaatIni] = useState("");
  const [fileGambar, setFileGambar] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [memuat, setMemuat] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);
  const [pesanInfo, setPesanInfo] = useState(null);

  useEffect(() => {
    let aktif = true;
    const muatAwal = async () => {
      try {
        const data = await ambilApiAuth("kelola/profil/");
        if (!aktif) return;
        setAdaProfil(true);
        setForm(formDariData(data));
        setGambarSaatIni(data?.gambar_utama || "");
      } catch (err) {
        if (!aktif) return;
        if (err?.status === 404) {
          setAdaProfil(false);
          setForm(FORM_PROFIL);
          setGambarSaatIni("");
        } else if (tanganiGalatSesi(err, router)) {
          return;
        } else {
          setPesanInfo({
            tipe: "galat",
            teks: pesanGalat(err, "Gagal memuat data profil masjid."),
          });
        }
      } finally {
        if (aktif) setMemuat(false);
      }
    };
    muatAwal();
    return () => {
      aktif = false;
    };
  }, [router]);

  const ubah = (kunci) => (e) =>
    setForm((prev) => ({ ...prev, [kunci]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMenyimpan(true);
    setPesanInfo(null);

    try {
      const payload = new FormData();
      for (const kunci of KUNCI_FORM) {
        payload.append(kunci, form[kunci]);
      }
      if (fileGambar instanceof File) {
        payload.append("gambar_utama", fileGambar);
      }

      const sebelumnyaAda = adaProfil;
      const data = await ambilApiAuth("kelola/profil/", {
        method: sebelumnyaAda ? "PATCH" : "POST",
        body: payload,
        timeoutMs: 30000,
      });

      setAdaProfil(true);
      setForm(formDariData(data));
      setGambarSaatIni(data?.gambar_utama || "");
      setFileGambar(null);
      setFileKey((k) => k + 1);
      setPesanInfo({
        tipe: "sukses",
        teks: sebelumnyaAda
          ? "Profil masjid berhasil diperbarui."
          : "Profil masjid berhasil dibuat.",
      });
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menyimpan profil masjid. Periksa isian formulir."),
      });
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapusProfil = async () => {
    if (!konfirmasiHapus("seluruh data profil masjid")) return;
    setMenyimpan(true);
    setPesanInfo(null);
    try {
      await ambilApiAuth("kelola/profil/", { method: "DELETE" });
      setAdaProfil(false);
      setForm(FORM_PROFIL);
      setGambarSaatIni("");
      setFileGambar(null);
      setFileKey((k) => k + 1);
      setPesanInfo({ tipe: "sukses", teks: "Profil masjid berhasil dihapus." });
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menghapus profil masjid."),
      });
    } finally {
      setMenyimpan(false);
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
          <SplitHeading text="Profil Masjid" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            Data identitas, sejarah, visi misi, kontak, dan angka penting yang tampil di situs.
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

      {memuat ? (
        <p className="kosong">Memuat data profil masjid...</p>
      ) : (
        <form onSubmit={handleSubmit} className="formulir kelola-formulir kelola-formulir-lebar">
          {!adaProfil && (
            <div className="pemberitahuan pemberitahuan-info">
              Data profil belum ada. Lengkapi formulir di bawah untuk membuatnya.
            </div>
          )}

          <fieldset className="kelola-fieldset">
            <legend>Identitas Masjid</legend>
            <div className="form-baris">
              <div className="bidang">
                <label htmlFor="nama">Nama Lengkap</label>
                <input id="nama" type="text" required value={form.nama} onChange={ubah("nama")} />
              </div>
              <div className="bidang">
                <label htmlFor="nama_singkat">Nama Singkat</label>
                <input
                  id="nama_singkat"
                  type="text"
                  required
                  value={form.nama_singkat}
                  onChange={ubah("nama_singkat")}
                />
              </div>
            </div>

            <div className="form-baris">
              <div className="bidang">
                <label htmlFor="jenis">Jenis</label>
                <select id="jenis" value={form.jenis} onChange={ubah("jenis")}>
                  {OPSI_JENIS.map((opsi) => (
                    <option key={opsi.value} value={opsi.value}>
                      {opsi.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="bidang">
                <label htmlFor="organisasi_induk">Organisasi Induk</label>
                <input
                  id="organisasi_induk"
                  type="text"
                  value={form.organisasi_induk}
                  onChange={ubah("organisasi_induk")}
                  placeholder="Contoh: PCM Kartasura"
                />
              </div>
            </div>

            <div className="bidang">
              <label htmlFor="tagline">Tagline</label>
              <input id="tagline" type="text" value={form.tagline} onChange={ubah("tagline")} />
            </div>
          </fieldset>

          <fieldset className="kelola-fieldset">
            <legend>Tentang, Sejarah, Visi &amp; Misi</legend>
            <div className="bidang">
              <label htmlFor="tentang">Tentang Masjid</label>
              <textarea id="tentang" rows={4} required value={form.tentang} onChange={ubah("tentang")} />
            </div>
            <div className="bidang">
              <label htmlFor="sejarah">Sejarah</label>
              <textarea id="sejarah" rows={4} value={form.sejarah} onChange={ubah("sejarah")} />
            </div>
            <div className="bidang">
              <label htmlFor="visi">Visi</label>
              <textarea id="visi" rows={3} value={form.visi} onChange={ubah("visi")} />
            </div>
            <div className="bidang">
              <label htmlFor="misi">Misi (satu misi per baris)</label>
              <textarea id="misi" rows={5} value={form.misi} onChange={ubah("misi")} />
            </div>
          </fieldset>

          <fieldset className="kelola-fieldset">
            <legend>Kontak &amp; Layanan</legend>
            <div className="bidang">
              <label htmlFor="alamat">Alamat</label>
              <textarea id="alamat" rows={2} required value={form.alamat} onChange={ubah("alamat")} />
            </div>
            <div className="form-baris">
              <div className="bidang">
                <label htmlFor="telepon">Telepon</label>
                <input id="telepon" type="text" value={form.telepon} onChange={ubah("telepon")} />
              </div>
              <div className="bidang">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={form.email} onChange={ubah("email")} />
              </div>
            </div>
            <div className="bidang">
              <label htmlFor="jam_layanan">Jam Layanan</label>
              <input
                id="jam_layanan"
                type="text"
                value={form.jam_layanan}
                onChange={ubah("jam_layanan")}
                placeholder="Contoh: Setiap hari 05.00 - 21.00 WIB"
              />
            </div>
          </fieldset>

          <fieldset className="kelola-fieldset">
            <legend>Gambar Utama</legend>
            {pratinjau && (
              <div className="admin-pratinjau">
                <img src={pratinjau} alt="Pratinjau gambar utama" />
              </div>
            )}
            <div className="bidang">
              <label htmlFor="gambar_utama">
                {gambarSaatIni
                  ? "Ganti Gambar Utama (biarkan kosong jika tidak diganti)"
                  : "Gambar Utama (opsional)"}
              </label>
              <input
                key={fileKey}
                id="gambar_utama"
                type="file"
                accept="image/*"
                onChange={(e) => setFileGambar(e.target.files?.[0] || null)}
              />
            </div>
          </fieldset>

          <fieldset className="kelola-fieldset">
            <legend>Angka Penting (Statistik)</legend>
            {[1, 2, 3].map((nomor) => (
              <div key={nomor} className="form-baris">
                <div className="bidang">
                  <label htmlFor={`angka_${nomor}_label`}>Label {nomor}</label>
                  <input
                    id={`angka_${nomor}_label`}
                    type="text"
                    value={form[`angka_${nomor}_label`]}
                    onChange={ubah(`angka_${nomor}_label`)}
                    placeholder="Contoh: Jamaah Rutin"
                  />
                </div>
                <div className="bidang">
                  <label htmlFor={`angka_${nomor}_nilai`}>Nilai {nomor}</label>
                  <input
                    id={`angka_${nomor}_nilai`}
                    type="text"
                    value={form[`angka_${nomor}_nilai`]}
                    onChange={ubah(`angka_${nomor}_nilai`)}
                    placeholder="Contoh: 500+"
                  />
                </div>
              </div>
            ))}
          </fieldset>

          <div className="aksi">
            <button type="submit" className="tombol" disabled={menyimpan}>
              {menyimpan
                ? "Menyimpan..."
                : adaProfil
                  ? "Simpan Perubahan"
                  : "Buat Profil"}
            </button>
            {adaProfil && (
              <button
                type="button"
                onClick={handleHapusProfil}
                disabled={menyimpan}
                className="tombol tombol-kecil tombol-bahaya"
              >
                Hapus Profil
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
