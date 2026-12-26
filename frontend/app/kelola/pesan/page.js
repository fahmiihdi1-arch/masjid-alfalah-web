
"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ambilApi } from "@/lib/api";
import { ambilAccessToken, hapusToken } from "@/lib/auth";
import SplitHeading from "@/components/SplitHeading";

export default function KelolaPesanPage() {
  const router = useRouter();
  const [daftar, setDaftar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanInfo, setPesanInfo] = useState("");

  const muatPesan = useCallback(async () => {
    const token = ambilAccessToken();

    if (!token) {
      router.replace("/kelola/login");
      return;
    }

    setMemuat(true);

    try {
      const data = await ambilApi("kelola/pesan/", {
         revalidate: 0,
        token,
        });

      setDaftar(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      if (err?.status === 401) {
        hapusToken();
        router.replace("/kelola/login");
      } else {
        setPesanInfo("Gagal memuat daftar pesan masuk.");
      }
    } finally {
      setMemuat(false);
    }
  }, [router]);

  useEffect(() => {
    muatPesan();
  }, [muatPesan]);

  // Fungsi menandai pesan sebagai sudah dibaca
  const tandaiDibaca = async (item) => {
    const token = ambilAccessToken();

    if (!token) return router.replace("/kelola/login");

    try {
      await ambilApi(
        `kelola/pesan/${item.id}/tandai-dibaca/`,
        {
          method: "POST",
          revalidate: 0,
          token,
        }
      );

      setDaftar((prev) =>
        prev.map((p) =>
          p.id === item.id ? { ...p, status: "dibaca" } : p
        )
      );
    } catch {
      setPesanInfo("Gagal memperbarui status pesan.");
    }
  };

  return (
    <section className="bagian">
      <div className="wadah">
        <div className="dash-kepala" style={{ marginBottom: "1.5rem" }}>
          <div>
            <p style={{ marginBottom: "0.35rem" }}>
              <Link href="/kelola">
                &larr; Kembali ke Dashboard
              </Link>
            </p>

            <SplitHeading
              text="Pesan Masuk Jamaah"
              as="h1"
              scrub={false}
            />
          </div>
        </div>

        {pesanInfo && (
          <div className="pemberitahuan pemberitahuan-galat">
            {pesanInfo}
          </div>
        )}

        {memuat ? (
          <p className="kosong">Memuat pesan masuk...</p>
        ) : daftar.length === 0 ? (
          <p className="kosong">
            Belum ada pesan masuk dari jamaah.
          </p>
        ) : (
          <div>
            {daftar.map((item) => {
              const sudahDibaca = item.status === "dibaca";

              return (
                <article key={item.id} className="pesan-item">
                  <div
                    className="dash-kepala"
                    style={{ marginBottom: "0.5rem" }}
                  >
                    <div>
                      <h2
                        style={{
                          fontSize: "1.1rem",
                          marginBottom: "0.2rem",
                        }}
                      >
                        {item.subjek || "Pesan Jamaah"}
                      </h2>

                      <p
                        className="meta"
                        style={{ marginBottom: 0 }}
                      >
                        Dari: <strong>{item.nama}</strong>
                        {item.email ? ` (${item.email})` : ""}
                      </p>
                    </div>

                    <div className="aksi">
                      <span
                        className={`lencana ${
                          !sudahDibaca ? "lencana-baru" : ""
                        }`}
                      >
                        {sudahDibaca
                          ? "Sudah dibaca"
                          : "Baru"}
                      </span>

                      {!sudahDibaca && (
                        <button
                          type="button"
                          onClick={() => tandaiDibaca(item)}
                          className="tombol tombol-kecil"
                        >
                          Tandai Dibaca
                        </button>
                      )}
                    </div>
                  </div>

                  <p
                    style={{
                      whiteSpace: "pre-line",
                      marginBottom: 0,
                    }}
                  >
                    {item.pesan}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
