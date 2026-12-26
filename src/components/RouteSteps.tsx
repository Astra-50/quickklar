import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const STEPS = [
  { title: "Preis ausrechnen", text: "Sie geben im Rechner an, was mitmuss. Der Preis steht sofort da." },
  { title: "Festpreis bekommen", text: "Sie schicken Fotos oder wir schauen kurz vorbei. Danach steht der Festpreis, bevor es losgeht." },
  { title: "Fertig", text: "Wir kommen zum vereinbarten Termin und erledigen den Rest." },
];

/** Die drei Schritte als Route: der Wagen fährt mit, so weit man gescrollt hat. */
export const RouteSteps = () => {
  const list = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const box = list.current?.getBoundingClientRect();
        if (!box) return;
        setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - box.top) / box.height)));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="ablauf" className="bg-brand-navy py-16 text-white lg:py-24">
      <div className="qk-wrap grid gap-10 lg:grid-cols-12">
        <h2 className="qk-h2 lg:col-span-5">Einfach. Schnell. Fertig.</h2>
        <ol ref={list} className="relative lg:col-span-7">
          <li aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-1.5 -translate-x-1/2 rounded bg-white/20">
            <span className="block w-full origin-top rounded bg-white" style={{ height: "100%", transform: `scaleY(${progress})` }} />
            <svg
              viewBox="0 0 24 40"
              className="absolute left-1/2 h-12 w-8 -translate-x-1/2 -translate-y-1/2"
              style={{ top: `${progress * 100}%` }}
            >
              <rect x="3" y="1" width="18" height="25" rx="3" fill="#fff" />
              <path d="M4 28h16v6q0 4-4 4H8q-4 0-4-4z" fill="#fff" />
              <path d="M7 31h10v3H7z" fill="#0B2545" />
              <path d="M0 6h3v7H0zM21 6h3v7h-3zM0 26h3v7H0zM21 26h3v7h-3z" fill="#C3CDD9" />
            </svg>
          </li>
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative min-h-44 pl-16 last:min-h-0">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-5 top-2 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-white transition-[background-color,transform] duration-300",
                  progress > i / STEPS.length ? "scale-125 bg-brand-navy" : "bg-white",
                )}
              />
              <h3 className="qk-display text-2xl sm:text-3xl">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-2 max-w-prose text-lg text-white/85">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
