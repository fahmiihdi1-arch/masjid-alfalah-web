"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SplitHeading({ text, as: Tag = "h2", scrub = true, className = "" }) {
  const ref = useRef(null);
  const kata = text.split(/\s+/).filter(Boolean);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const pemicu = scrub
        ? { trigger: ref.current, start: "top 88%", end: "top 45%", scrub: 0.6 }
        : { trigger: ref.current, start: "top 92%", once: true };
      const opsi = scrub
        ? { ease: "none", stagger: 0.15 }
        : { ease: "power3.out", duration: 0.8, stagger: 0.08 };
      gsap.fromTo(".kata", { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, ...opsi, scrollTrigger: pemicu });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {kata.map((k, i) => (
        <span className="kata-mask" key={i} aria-hidden="true">
          <span className="kata">{k}</span>
        </span>
      ))}
    </Tag>
  );
}
