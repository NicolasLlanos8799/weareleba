"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import styles from "./HeroTransition.module.css";

const SKEW_DEG = 9.2;
const BREAKPOINT = 1024;

type Props = {
  /** First screen (the existing hero). */
  children: ReactNode;
  /** Local path of the image shown on the next screen. */
  imageSrc?: string;
  /** Id the skip link jumps to (first section after the transition). */
  skipTargetId?: string;
  primaryColor?: string;
  accentColor?: string;
};

const copy = {
  en: { heading: <>Digital solutions<br />to help grow<br />your business.</>, skip: "Skip to content" },
  es: { heading: <>Soluciones digitales<br />para hacer crecer<br />tu negocio.</>, skip: "Saltar al contenido" },
};

const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

export function HeroTransition({
  children,
  imageSrc = "/assets/services/website.png",
  skipTargetId = "what-we-do",
  primaryColor = "#F2F0EB",
  accentColor = "#D9A66B",
}: Props) {
  const { language } = useLanguage();
  const content = copy[language];

  const runwayRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const primaryGridRef = useRef<HTMLDivElement>(null);
  const accentGridRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const [layout, setLayout] = useState({ cols: 4, rows: 3 });

  // Breakpoint -> grid dimensions (rebuild on change)
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${BREAKPOINT}px)`);
    const apply = () => setLayout(mq.matches ? { cols: 4, rows: 3 } : { cols: 3, rows: 4 });
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Scroll-driven choreography
  useEffect(() => {
    const runway = runwayRef.current;
    const frame = frameRef.current;
    const primaryGrid = primaryGridRef.current;
    const accentGrid = accentGridRef.current;
    if (!runway || !frame || !primaryGrid || !accentGrid) return;

    const { cols, rows } = layout;
    const primaryFills = Array.from(primaryGrid.querySelectorAll<HTMLElement>("[data-fill]"));
    const accentFills = Array.from(accentGrid.querySelectorAll<HTMLElement>("[data-fill]"));

    // Per-cell delay, fractional from bottom-right
    const distances: number[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        distances.push(Math.hypot(c - (cols - 0.5), r - (rows - 0.5)));
      }
    }
    const minD = Math.min(...distances);
    const maxD = Math.max(...distances);
    const delays = distances.map((d) => (3 * (d - minD)) / (maxD - minD));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const measure = () => {
      const V = frame.clientWidth;
      const cellWidth = V / (cols - 1);
      for (const grid of [primaryGrid, accentGrid]) {
        grid.style.width = `${V + cellWidth}px`;
        grid.style.left = `${-cellWidth / 2}px`;
        grid.style.transform = `skewX(-${SKEW_DEG}deg)`;
      }
    };

    const update = () => {
      raf = 0;
      if (reduced.matches) return;
      const span = runway.offsetHeight - frame.clientHeight;
      const p = span > 0 ? clamp01(-runway.getBoundingClientRect().top / span) : 0;

      for (let i = 0; i < delays.length; i++) {
        const local = p * 5 - delays[i];
        const tp = clamp01(local - 1);
        const sineIn = 1 - Math.cos((tp * Math.PI) / 2);
        primaryFills[i].style.transform = `translate3d(0, ${110 * (1 - sineIn)}%, 0)`;

        const ta = clamp01(local / 2);
        const sineInOut = (1 - Math.cos(ta * Math.PI)) / 2;
        accentFills[i].style.transform = `translate3d(0, ${110 - 220 * sineInOut}%, 0)`;
      }

      const reveal = (1 - Math.cos(clamp01((p - 0.5) / 0.5) * Math.PI)) / 2;
      const next = nextRef.current;
      if (next) {
        next.style.opacity = String(reveal);
        next.style.visibility = reveal > 0 ? "visible" : "hidden";
        // Hit-testable once mostly revealed so the header can sample the light background
        next.style.pointerEvents = reveal > 0.5 ? "auto" : "none";
      }
      if (headingRef.current) headingRef.current.style.transform = `translate3d(0, ${28 * (1 - reveal)}px, 0)`;
      if (imageRef.current) {
        imageRef.current.style.transform = `translate3d(0, ${42 * (1 - reveal)}px, 0) scale(${1.04 - 0.04 * reveal}) rotate(var(--ht-rotate))`;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    update();

    const ro = new ResizeObserver(() => {
      measure();
      schedule();
    });
    ro.observe(frame);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", schedule);

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [layout]);

  const cells = Array.from({ length: layout.cols * layout.rows }, (_, i) => i);
  const gridStyle = {
    gridTemplateColumns: `repeat(${layout.cols}, 1fr)`,
    gridTemplateRows: `repeat(${layout.rows}, 1fr)`,
  };

  return (
    <>
      <div ref={runwayRef} className={styles.runway}>
        <div ref={frameRef} className={styles.frame}>
          <div className={styles.base}>{children}</div>

          <div ref={primaryGridRef} className={styles.grid} style={gridStyle} aria-hidden="true">
            {cells.map((i) => (
              <div className={styles.cell} key={i}>
                <div data-fill className={styles.fill} style={{ background: primaryColor }} />
              </div>
            ))}
          </div>
          <div ref={accentGridRef} className={styles.grid} style={gridStyle} aria-hidden="true">
            {cells.map((i) => (
              <div className={styles.cell} key={i}>
                <div data-fill className={styles.fill} style={{ background: accentColor }} />
              </div>
            ))}
          </div>

          <div ref={nextRef} className={styles.next} aria-hidden="true">
            <div ref={headingRef} className={styles.heading}>{content.heading}</div>
            <div ref={imageRef} className={styles.photo}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageSrc} alt="" decoding="async" />
            </div>
          </div>
        </div>
      </div>
      <a className={styles.skip} href={`#${skipTargetId}`}>{content.skip}</a>
    </>
  );
}
