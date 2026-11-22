"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { LINE_ONE, LINE_TWO, LOGO_VIEWBOX } from "./logoLoaderGlyphs";
import styles from "./LogoLoader.module.css";

const CYCLE = 5600;
const DRAW = 2650;
const FILL_AT = 3100;
const FILL_DUR = 700;
const FADE_AT = 5000;
const STORAGE_KEY = "leba-loader-seen";

// Favicon geometry (512 box) scaled into a 30-unit box.
const S = 30 / 512;
const FACE = "M146 106h90v210h130v90H146z";
const ease = (v: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, v)));

export default function LogoLoader() {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"show" | "gone">("show");

  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) setState("gone");
    } catch {
      /* storage unavailable: just play */
    }
  }, []);

  useEffect(() => {
    if (state !== "show") return;
    const root = rootRef.current;
    if (!root) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const strokes = Array.from(root.querySelectorAll<SVGPathElement>("[data-stroke]"));
    const outline = root.querySelector<SVGGElement>("[data-outline]")!;
    const filled = root.querySelector<SVGGElement>("[data-filled]")!;
    const group = root.querySelector<SVGGElement>("[data-logo]")!;
    const lens = strokes.map((p) => {
      // Stroke paths carry the pre-scale length via data-scale.
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      return len;
    });
    const delays = strokes.map((p) => Number(p.dataset.delay ?? 0));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let finished = false;
    let start = 0;
    let acc = 0;
    let last = 0;
    let running = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
      root.dataset.leaving = "true";
      window.setTimeout(() => setState("gone"), 450);
    };

    const render = (t: number) => {
      strokes.forEach((p, i) => {
        const v = ease((t - delays[i]) / DRAW);
        p.style.strokeDashoffset = `${lens[i] * (1 - v)}`;
      });
      const f = ease((t - FILL_AT) / FILL_DUR);
      filled.style.opacity = `${f}`;
      outline.style.opacity = `${1 - f}`;
      group.style.opacity = t > FADE_AT ? `${1 - ease((t - FADE_AT) / (CYCLE - FADE_AT))}` : "1";
    };

    if (reduced) {
      filled.style.opacity = "1";
      outline.style.opacity = "0";
      const id = window.setTimeout(finish, 1200);
      return () => {
        window.clearTimeout(id);
        document.documentElement.style.overflow = prevOverflow;
      };
    }

    const tick = (now: number) => {
      if (!running) return;
      acc += now - last;
      last = now;
      render(acc);
      if (acc >= CYCLE) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const play = () => {
      if (running || finished) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVis);
    void start;
    play();

    return () => {
      pause();
      document.removeEventListener("visibilitychange", onVis);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [state]);

  if (state === "gone") return null;

  const clipId = `${uid}-clip`;
  return (
    <div ref={rootRef} className={styles.root} role="status" aria-label="We are Leba — loading">
      <svg className={styles.svg} viewBox={LOGO_VIEWBOX} aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <rect width="30" height="30" rx={100 * S} />
          </clipPath>
        </defs>
        <g data-logo>
          {/* Outline phase */}
          <g data-outline>
            <rect
              data-stroke
              data-delay="0"
              x="0"
              y="0"
              width="30"
              height="30"
              rx={100 * S}
              className={styles.stroke}
              style={{ strokeWidth: 0.4 }}
            />
            <path
              data-stroke
              data-delay="180"
              d={FACE}
              transform={`scale(${S})`}
              className={styles.stroke}
              style={{ strokeWidth: 0.4 / S, strokeLinejoin: "round" }}
            />
            {[...LINE_ONE, ...LINE_TWO].map((g, i) => (
              <path
                key={`o${i}`}
                data-stroke
                data-delay={g.delay}
                d={g.d}
                className={styles.stroke}
                style={{ strokeWidth: 0.095 }}
              />
            ))}
          </g>
          {/* Filled phase */}
          <g data-filled style={{ opacity: 0 }}>
            <rect width="30" height="30" rx={100 * S} fill="#0a0a0a" stroke="rgba(255,255,255,.3)" strokeWidth="0.3" />
            <path d={FACE} transform={`scale(${S})`} fill="#ffffff" />
            {[...LINE_ONE, ...LINE_TWO].map((g, i) => (
              <path key={`f${i}`} d={g.d} fill="#faf6f9" />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
