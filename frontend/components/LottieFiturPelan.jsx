"use client";

import { useEffect, useRef, useState } from "react";

const ANIMASI_BAWAAN = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 180,
  w: 240,
  h: 240,
  nm: "LingkaranHarmoniPelan",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "CincinEmas",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [45] }, { t: 90, s: [90] }, { t: 180, s: [45] }] },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 180, s: [360] }] },
        p: { a: 0, k: [120, 120, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [92, 92, 100] }, { t: 90, s: [104, 104, 100] }, { t: 180, s: [92, 92, 100] }] },
      },
      shapes: [
        {
          ty: "el",
          d: 1,
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [150, 150] },
        },
        {
          ty: "st",
          c: { a: 0, k: [0.788, 0.635, 0.153, 1] },
          o: { a: 0, k: 85 },
          w: { a: 0, k: 4 },
          lc: 2,
          lj: 2,
          d: [{ n: "d", v: 18 }, { n: "g", v: 10 }],
        },
        {
          ty: "tr",
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "IntiHijau",
      sr: 1,
      ks: {
        o: { a: 0, k: 95 },
        r: { a: 1, k: [{ t: 0, s: [360] }, { t: 180, s: [0] }] },
        p: { a: 0, k: [120, 120, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [100, 100, 100] }, { t: 90, s: [94, 94, 100] }, { t: 180, s: [100, 100, 100] }] },
      },
      shapes: [
        {
          ty: "el",
          d: 1,
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [92, 92] },
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.059, 0.318, 0.196, 0.14] },
          o: { a: 0, k: 100 },
        },
        {
          ty: "st",
          c: { a: 0, k: [0.059, 0.318, 0.196, 1] },
          o: { a: 0, k: 75 },
          w: { a: 0, k: 3 },
        },
        {
          ty: "tr",
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
    },
  ],
};

export default function LottieFiturPelan({
  srcJson = "/lottie/fitur-masjid.json",
  kecepatan = 0.45,
  className = "",
}) {
  const wadahRef = useRef(null);
  const [dataAnimasi, setDataAnimasi] = useState(ANIMASI_BAWAAN);

  useEffect(() => {
    let aktif = true;
    if (!srcJson) return;

    fetch(srcJson)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (aktif && json && Array.isArray(json.layers)) {
          setDataAnimasi(json);
        }
      })
      .catch(() => {});

    return () => {
      aktif = false;
    };
  }, [srcJson]);

  useEffect(() => {
    if (!wadahRef.current) return;
    let dibatalkan = false;
    let instanceAnim = null;

    (async () => {
      const lottieMod = await import("lottie-web");
      const lottie = lottieMod.default || lottieMod;
      if (dibatalkan || !wadahRef.current) return;

      wadahRef.current.innerHTML = "";
      instanceAnim = lottie.loadAnimation({
        container: wadahRef.current,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData: dataAnimasi,
      });

      const kurangiGerakan = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (kurangiGerakan) {
        instanceAnim.pause();
      } else {
        instanceAnim.setSpeed(kecepatan);
        instanceAnim.play();
      }
    })();

    return () => {
      dibatalkan = true;
      if (instanceAnim) {
        instanceAnim.destroy();
      }
    };
  }, [dataAnimasi, kecepatan]);

  return (
    <div className={`lottie-fitur-wadah ${className}`} aria-hidden="true">
      <div ref={wadahRef} style={{ width: 96, height: 96 }} />
    </div>
  );
}