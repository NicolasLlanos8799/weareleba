"use client";

import { useEffect, type CSSProperties } from "react";
import styles from "./VokeaCaseStudy.module.css";

export const base = "/assets/vokea";

// Scroll-reveal helper: elements fade/rise in once, staggered by index.
export const rv = (i = 0) => ({ "data-r": "", style: { "--d": `${i * 90}ms` } as CSSProperties });

export function useScrollEffects(root: React.RefObject<HTMLElement | null>, language: string) {
  useEffect(() => {
    const main = root.current;
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    main.classList.add(styles.armed);

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add(styles.in); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    main.querySelectorAll("[data-r]").forEach(el => observer.observe(el));

    // Scroll-linked progress (0 -> 1 as an element travels into view) for depth.
    const par = Array.from(main.querySelectorAll<HTMLElement>("[data-par]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      par.forEach(el => {
        const rect = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)));
        el.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [root, language]); // re-observe on language change: keyed lists remount their nodes
}
