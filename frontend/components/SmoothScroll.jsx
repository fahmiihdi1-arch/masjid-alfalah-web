"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
let lenisAktif = null;

export default function SmoothScroll({ children }) {
  const pathname = usePathname();
  const areaKelola =
    pathname === "/kelola" || Boolean(pathname?.startsWith("/kelola/"));

  useEffect(() => {
    if (areaKelola) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisAktif = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (waktu) => lenis.raf(waktu * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisAktif = null;
    };
  }, [areaKelola]);

  useEffect(() => {
    if (lenisAktif) lenisAktif.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => clearTimeout(timer);
  }, [pathname]);

  return children;
}
