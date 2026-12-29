"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ambilApiAuth } from "@/lib/auth";
import {
  ambilSemuaHalaman,
  konfirmasiHapus,
  pesanGalat,
  tanganiGalatSesi,
} from "@/lib/admin";
import { adaptPesan } from "@/lib/adapters/konten";
import { formatTanggalWaktu } from "@/lib/format";
import SplitHeading from "@/components/SplitHeading";

export default function KelolaPesanPage() {
  const router = useRouter();
  const [daftar, setDaftar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [filter, setFilter] = useState("semua");
  const [pesanInfo, setPesanInfo] = useState(null);
  const [prosesId, setProsesId] = useState(null);

  const muatPesan = useCallback(async () => {
    try {
      const data = await ambilSemuaHalaman("kelola/pesan/");
      setDaftar(data.map(adaptPesan).filter(Boolean));
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal memuat daftar pesan masuk."),
      });
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    let aktif = true;
    const muatAwal = async () => {
      try {
        const data = await ambilSemuaHalaman("kelola/pesan/");
        if (!aktif) return;
        setDaftar(data.map(adaptPesan).filter(Boolean));
      } catch (err) {
        if (!aktif || tanganiGalatSesi(err, router)) return;
        setPesanInfo({
          tipe: "galat",
          teks: pesanGalat(err, "Gagal memuat daftar pesan masuk."),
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

  const jumlahBaru = useMemo(
    () => daftar.filter((item) => !item.sudahDibaca).length,
    [daftar]
  );

  const daftarTampil = useMemo(
    () =>
      filter === "belum"
        ? daftar.filter((item) => !item.sudahDibaca)
        : daftar,
    [daftar, filter]
  );

  const tandaiDibaca = async (item) => {
    setProsesId(item.id);
    setPesanInfo(null);
    try {
      const hasil = await ambilApiAuth(
        `kelola/pesan/${item.id}/tandai-dibaca/`,
        { method: "POST" }
      );
      const adaptasi = adaptPesan(hasil);
      setDaftar((prev) =>
        prev.map((p) =>
          p.id === item.id
            ? { ...p, ...(adaptasi || {}), sudahDibaca: true }
            : p
        )
      );
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal memperbarui status pesan."),
      });
    } finally {
      setProsesId(null);
    }
  };

  const hapusPesan = async (item) => {
    if (!konfirmasiHapus(`pesan dari "${item.nama}"`)) return;
    setProsesId(item.id);
    setPesanInfo(null);
    try {
      await ambilApiAuth(`kelola/pesan/${item.id}/`, { method: "DELETE" });
      setDaftar((prev) => prev.filter((p) => p.id !== item.id));
      setPesanInfo({ tipe: "sukses", teks: "Pesan berhasil dihapus." });
    } catch (err) {
      if (tanganiGalatSesi(err, router)) return;
      setPesanInfo({
        tipe: "galat",
        teks: pesanGalat(err, "Gagal menghapus pesan."),
      });
    } finally {
      setProsesId(null);
    }
  };

  return (
    <section>
      <div className="kelola-kepala">
        <div>
          <SplitHeading text="Pesan Masuk Jamaah" as="h1" scrub={false} />
          <p className="meta" style={{ marginBottom: 0 }}>
            {jumlahBaru > 0
              ? `${jumlahBaru} pesan belum dibaca dari total ${daftar.length} pesan.`
              : `Semua ${daftar.length} pesan sudah dibaca.`}
          </p>
        </div>
        <div className="tabs" role="tablist" aria-label="Filter pesan">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "semua"}
            className={filter === "semua" ? "aktif" : ""}
            onClick={() => setFilter("semua")}
          >
            Semua
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "belum"}
            className={filter === "belum" ? "aktif" : ""}
            onClick={() => setFilter("belum")}
          >
            Belum Dibaca ({jumlahBaru})
          </button>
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
        <p className="kosong">Memuat pesan masuk...</p>
      ) : daftarTampil.length === 0 ? (
        <p className="kosong">
          {filter === "belum"
            ? "Tidak ada pesan yang belum dibaca."
            : "Belum ada pesan masuk dari jamaah."}
        </p>
      ) : (
        <div className="pesan-daftar">
          {daftarTampil.map((item) => (
            <article
              key={item.id}
              className={`pesan-item ${!item.sudahDibaca ? "pesan-item-baru" : ""}`}
            >
              <div className="pesan-kepala">
                <div>
                  <h2>{item.subjek || "Pesan Jamaah"}</h2>
                  <p className="meta" style={{ marginBottom: 0 }}>
                    Dari: <strong>{item.nama}</strong>
                    {item.email ? (
                      <>
                        {" · "}
                        <a href={`mailto:${item.email}`}>{item.email}</a>
                      </>
                    ) : null}
                    {item.waktuKirim ? ` · ${formatTanggalWaktu(item.waktuKirim)}` : ""}
                  </p>
                </div>
                <div className="aksi">
                  <span
                    className={`lencana ${!item.sudahDibaca ? "lencana-baru" : ""}`}
                  >
                    {item.sudahDibaca ? "Sudah dibaca" : "Baru"}
                  </span>
                </div>
              </div>

              <p className="pesan-isi">{item.pesan}</p>

              <div className="aksi">
                {!item.sudahDibaca && (
                  <button
                    type="button"
                    onClick={() => tandaiDibaca(item)}
                    disabled={prosesId === item.id}
                    className="tombol tombol-kecil"
                  >
                    {prosesId === item.id ? "Memproses..." : "Tandai Dibaca"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => hapusPesan(item)}
                  disabled={prosesId === item.id}
                  className="tombol tombol-kecil tombol-bahaya"
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
