import { ReactNode } from "react";

/** Eine Ladung pro Achtel, von der Fahrerkabine (rechts) nach hinten (links). */
const CARGO: { at: number; draw: ReactNode }[] = [
  {
    at: 1,
    draw: (
      <g>
        <rect x="566" y="78" width="74" height="214" fill="#0B2545" />
        <path d="M603 84v202" stroke="#EEF1F4" strokeWidth="2" />
        <path d="M596 178v18M610 178v18" stroke="#EEF1F4" strokeWidth="4" />
      </g>
    ),
  },
  {
    at: 2,
    draw: (
      <g>
        <rect x="488" y="226" width="72" height="66" fill="#55657D" />
        <rect x="488" y="164" width="72" height="58" fill="#fff" />
        <rect x="496" y="112" width="58" height="48" fill="#55657D" />
        <path d="M524 226v20M524 164v18M525 112v15" stroke="#0B2545" strokeWidth="7" />
      </g>
    ),
  },
  {
    at: 3,
    draw: (
      <g>
        <rect x="410" y="196" width="70" height="96" fill="#fff" />
        <circle cx="445" cy="250" r="25" fill="#0B2545" />
        <circle cx="445" cy="250" r="16" fill="#55657D" />
        <path d="M418 210h24M464 210h8" stroke="#55657D" strokeWidth="5" />
        <rect x="414" y="138" width="62" height="54" fill="#0B2545" />
        <path d="M445 138v18" stroke="#EEF1F4" strokeWidth="6" />
      </g>
    ),
  },
  {
    at: 4,
    draw: (
      <g>
        <path d="M262 220q0-14 14-14h112q14 0 14 14v58H262z" fill="#0B2545" />
        <path d="M250 238q0-10 10-10t10 10v20h124v-20q0-10 10-10t10 10v42H250z" fill="#55657D" />
        <path d="M332 210v48" stroke="#EEF1F4" strokeWidth="2" />
        <path d="M262 280v12M402 280v12" stroke="#0B2545" strokeWidth="7" />
      </g>
    ),
  },
  {
    at: 5,
    draw: (
      <g>
        <rect x="258" y="176" width="146" height="26" rx="6" fill="#fff" />
        <path d="M282 176v26M308 176v26M334 176v26M360 176v26M384 176v26" stroke="#D5DBE3" strokeWidth="2" />
        <rect x="336" y="118" width="66" height="54" fill="#55657D" />
        <rect x="262" y="128" width="68" height="44" fill="#0B2545" />
        <path d="M369 118v17M296 128v15" stroke="#EEF1F4" strokeWidth="6" />
      </g>
    ),
  },
  {
    at: 6,
    draw: (
      <g>
        <rect x="172" y="98" width="70" height="194" fill="#fff" />
        <path d="M172 146h70M172 194h70M172 242h70" stroke="#55657D" strokeWidth="5" />
        <path d="M182 143v-28M191 143v-34M200 143v-24M184 191v-30M193 191v-22M222 239v-32M231 239v-26M184 289v-30" stroke="#0B2545" strokeWidth="7" />
      </g>
    ),
  },
  {
    at: 7,
    draw: (
      <g>
        <rect x="96" y="228" width="68" height="64" fill="#0B2545" />
        <rect x="100" y="170" width="62" height="54" fill="#55657D" />
        <path d="M130 228v20M131 170v17" stroke="#EEF1F4" strokeWidth="6" />
        <path d="M118 166h26l-4-26h-18z" fill="#fff" />
        <path d="M131 140q-22-14-20-40 20 8 20 40 2-34 24-44 4 30-24 44" fill="#55657D" />
      </g>
    ),
  },
  {
    at: 8,
    draw: (
      <g>
        <path d="M40 160v132M40 226h44M84 226v66" stroke="#0B2545" strokeWidth="8" fill="none" />
        <rect x="36" y="218" width="52" height="11" fill="#0B2545" />
        <rect x="44" y="176" width="42" height="40" fill="#fff" />
        <rect x="50" y="244" width="30" height="48" fill="#55657D" />
        <path d="M65 176v12" stroke="#55657D" strokeWidth="6" />
      </g>
    ),
  },
];

export const LoadingBay = ({ eighths, label }: { eighths: number; label: string }) => (
  <svg viewBox="0 0 860 382" role="img" aria-label={label} className="block w-full">
    {/* Koffer */}
    <rect x="12" y="34" width="650" height="276" rx="6" fill="#fff" />
    <rect x="26" y="48" width="622" height="248" fill="#C3CDD9" />
    <path d="M26 292h622" stroke="#55657D" strokeWidth="8" />
    {CARGO.map(({ at, draw }) => (
      <g key={at} className="qk-cargo" data-loaded={eighths >= at}>
        {draw}
      </g>
    ))}
    {/* Fahrerhaus */}
    <path d="M668 112h92q18 0 27 16l36 66q21 5 21 28v88H668z" fill="#fff" />
    <path d="M700 134h56q9 0 14 9l27 51h-97z" fill="#0B2545" />
    <path d="M688 126v176M688 210h110" stroke="#D5DBE3" strokeWidth="3" fill="none" />
    <path d="M704 226h22" stroke="#55657D" strokeWidth="6" />
    <rect x="828" y="236" width="16" height="22" rx="3" fill="#C3CDD9" />
    {/* Fahrgestell */}
    <rect x="12" y="310" width="834" height="18" fill="#55657D" />
    {[150, 236, 752].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="334" r="42" fill="#0B2545" />
        <circle cx={cx} cy="334" r="35" fill="#55657D" />
        <circle cx={cx} cy="334" r="16" fill="#EEF1F4" />
      </g>
    ))}
  </svg>
);
