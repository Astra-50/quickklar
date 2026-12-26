import { RefObject, useEffect, useRef } from "react";

export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
}

const DURATION = 1000;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Erweitert den Ausschnitt auf das Seitenverhältnis. Die Straße bleibt unten. */
const fit = (f: Frame, ratio: number): Frame => {
  if (ratio > f.w / f.h) {
    const w = f.h * ratio;
    return { x: f.x + f.w / 2 - w / 2, y: f.y, w, h: f.h };
  }
  const h = f.w / ratio;
  const below = Math.min((h - f.h) * 0.25, 60);
  return { x: f.x, y: f.y + f.h + below - h, w: f.w, h };
};

/** Fährt die viewBox weich von Ausschnitt zu Ausschnitt. */
export function useCamera(ref: RefObject<SVGSVGElement>, frame: Frame, still: boolean) {
  const current = useRef<Frame | null>(null);
  const target = useRef(frame);
  const raf = useRef(0);
  const move = useRef<(animate: boolean) => void>(() => {});

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const apply = (f: Frame) => {
      current.current = f;
      svg.setAttribute("viewBox", `${f.x} ${f.y} ${f.w} ${f.h}`);
    };

    move.current = (animate) => {
      const { width, height } = svg.getBoundingClientRect();
      if (!width || !height) return;
      const to = fit(target.current, width / height);
      const from = current.current;
      cancelAnimationFrame(raf.current);
      if (!from || !animate) return apply(to);
      const start = performance.now();
      const step = (now: number) => {
        const t = ease(Math.min(1, Math.max(0, (now - start) / DURATION)));
        apply({
          x: from.x + (to.x - from.x) * t,
          y: from.y + (to.y - from.y) * t,
          w: from.w + (to.w - from.w) * t,
          h: from.h + (to.h - from.h) * t,
        });
        if (now - start < DURATION) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    };

    const observer = new ResizeObserver(() => move.current(false));
    observer.observe(svg);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [ref]);

  const { x, y, w, h } = frame;
  useEffect(() => {
    target.current = { x, y, w, h };
    move.current(!still);
  }, [x, y, w, h, still]);
}
