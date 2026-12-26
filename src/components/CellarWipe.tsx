import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

const NAVY = "#0B2545";
const STEEL = "#55657D";
const MIST = "#C3CDD9";

const Room = () => (
  <>
    <rect width="900" height="420" fill="#EEF1F4" />
    <rect y="340" width="900" height="80" fill={MIST} />
    <path d="M0 340h900" stroke={NAVY} strokeWidth="6" />
    <rect x="660" y="52" width="150" height="80" rx="4" fill="#fff" stroke={NAVY} strokeWidth="6" />
    <path d="M710 52v80M760 52v80" stroke={NAVY} strokeWidth="4" />
    <path d="M120 0v52" stroke={NAVY} strokeWidth="4" />
    <path d="M96 66q0-18 24-18t24 18z" fill={NAVY} />
    <path d="M70 120h230M70 120v220M300 120v220M70 194h230M70 268h230" stroke={STEEL} strokeWidth="8" />
  </>
);

/** Derselbe Keller, einmal voll und einmal leer. */
const Junk = () => (
  <g stroke={NAVY} strokeWidth="4" strokeLinejoin="round">
    <path d="M84 116v-44h60v44zM156 116v-30h54v30zM222 116v-58h62v58zM82 190v-48h80v48zM180 190v-36h44v36zM236 190v-56h52v56zM84 264v-34h64v34zM164 264v-52h58v52zM236 264v-30h52v30z" fill="#fff" />
    <path d="M86 340v-64h92v64z" fill={STEEL} />
    <path d="M186 340v-44h100v44z" fill="#fff" />
    <rect x="330" y="180" width="96" height="160" fill={NAVY} />
    <path d="M378 190v140" stroke="#fff" strokeWidth="3" />
    <path d="M440 340v-70q0-16 16-16h170q16 0 16 16v70z" fill={STEEL} />
    <path d="M424 300q0-12 12-12t12 12v16h186v-16q0-12 12-12t12 12v40H424z" fill={NAVY} />
    <path d="M458 254l18-66 130 20-10 46z" fill="#fff" />
    <circle cx="710" cy="300" r="40" fill="none" />
    <circle cx="790" cy="300" r="40" fill="none" />
    <path d="M710 300l30-50h40l10 50M740 250l20 50h-50M735 240h18M780 250l-6-18h16" fill="none" />
    <rect x="820" y="220" width="62" height="120" rx="5" fill="#fff" />
    <path d="M820 262h62M830 240v12M830 274v24" />
    <path d="M500 188v-40h70v52z" fill={MIST} />
    <path d="M642 340v-90h40v90z" fill="#fff" />
    <path d="M652 250l-6-70 18-6 8 76z" fill={STEEL} />
    <ellipse cx="340" cy="372" rx="56" ry="24" fill={STEEL} />
    <ellipse cx="340" cy="372" rx="26" ry="10" fill="#fff" />
    <path d="M520 396l30-44 70 10 14 34z" fill="#fff" />
    <path d="M90 400v-42h88v42z" fill={MIST} />
  </g>
);

const Swept = () => (
  <g>
    <path d="M560 340l34-190" stroke={NAVY} strokeWidth="9" strokeLinecap="round" />
    <path d="M532 340l8-34h40l10 34z" fill={NAVY} />
    <circle cx="440" cy="200" r="66" fill={NAVY} />
    <path d="M410 202l20 20 42-44" fill="none" stroke="#FF5A1F" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const CellarWipe = () => {
  const [at, setAt] = useState(12);

  return (
    <section className="py-16 lg:py-24">
      <div className="qk-wrap">
        <h2 className="qk-h2 max-w-3xl">Ziehen Sie den Keller leer</h2>
        <p className="mt-4 max-w-prose text-lg text-brand-steel">
          So sieht Entrümpelung bei uns aus: raustragen, aufladen, entsorgen, besenrein übergeben.
        </p>
        <div className="relative mt-8 overflow-hidden rounded-md border-4 border-brand-navy">
          <svg viewBox="0 0 900 420" className="block w-full" role="img" aria-label={`Gezeichneter Keller, zu ${at} Prozent leergeräumt`}>
            <Room />
            <Junk />
            <svg x="0" y="0" width={at * 9} height="420" viewBox={`0 0 ${at * 9} 420`} preserveAspectRatio="none">
              <Room />
              <Swept />
            </svg>
          </svg>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-brand-navy" style={{ left: `${at}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <MoveHorizontal className="h-6 w-6" />
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={at}
            onChange={(e) => setAt(Number(e.target.value))}
            aria-label="Keller leerräumen"
            className="qk-wipe absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </section>
  );
};
