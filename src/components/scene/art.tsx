/** Flache Zeichnungen für die Straßenszene. Ursprung jeweils unten links. */
import { ReactNode } from "react";

export const NAVY = "#0B2545";
export const STEEL = "#55657D";
export const FOG = "#EEF1F4";
export const LINE = "#D5DBE3";
export const MIST = "#C3CDD9";
export const ORANGE = "#FF5A1F";

/** Höhe eines Stockwerks. Die Straße liegt bei y = 600. */
export const FH = 92;
export const GROUND_Y = 600;
export const HOUSE_W = 420;

export interface CargoArt {
  w: number;
  draw: ReactNode;
}

const box = (x: number, y: number, w: number, h: number, fill: string) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} rx="3" fill={fill} stroke={NAVY} strokeWidth="2.5" />
    <rect x={x + w / 2 - 4} y={y - h} width="8" height={Math.min(14, h / 2)} fill={fill === NAVY ? FOG : NAVY} />
  </g>
);

/** Acht Ladungsteile, je eines pro Achtel Laderaum. */
export const CARGO: CargoArt[] = [
  {
    w: 52,
    draw: (
      <g>
        <rect y="-130" width="52" height="124" rx="3" fill={NAVY} />
        <path d="M26-124V-12" stroke={FOG} strokeWidth="2" />
        <path d="M21-76v14M31-76v14" stroke={FOG} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M5 0v-8M47 0v-8" stroke={NAVY} strokeWidth="5" />
      </g>
    ),
  },
  {
    w: 50,
    draw: (
      <g>
        {box(0, 0, 50, 46, STEEL)}
        {box(3, -46, 44, 42, "#fff")}
        {box(8, -88, 36, 36, MIST)}
      </g>
    ),
  },
  {
    w: 50,
    draw: (
      <g>
        <rect y="-66" width="50" height="66" rx="4" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
        <circle cx="25" cy="-28" r="17" fill={NAVY} />
        <circle cx="25" cy="-28" r="10" fill={MIST} />
        <path d="M6-57h18M36-57h6" stroke={STEEL} strokeWidth="4" />
        {box(4, -66, 42, 40, NAVY)}
      </g>
    ),
  },
  {
    w: 108,
    draw: (
      <g>
        <path d="M8-52q0-10 10-10h72q10 0 10 10v42H8z" fill={NAVY} />
        <path d="M0-38q0-7 8-7t8 7v16h76v-16q0-7 8-7t8 7v32H0z" fill={STEEL} />
        <path d="M54-58v36" stroke={FOG} strokeWidth="2" />
        <path d="M10-6v6M98-6v6" stroke={NAVY} strokeWidth="5" />
      </g>
    ),
  },
  {
    w: 104,
    draw: (
      <g>
        <rect y="-22" width="104" height="22" rx="6" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
        <path d="M18-22v22M36-22v22M54-22v22M72-22v22M90-22v22" stroke={LINE} strokeWidth="2" />
        {box(8, -22, 46, 32, NAVY)}
        {box(56, -22, 40, 44, STEEL)}
      </g>
    ),
  },
  {
    w: 50,
    draw: (
      <g>
        <rect y="-128" width="50" height="128" rx="2" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
        <path d="M0-96h50M0-64h50M0-32h50" stroke={NAVY} strokeWidth="2.5" />
        <path d="M8-99v-20M15-99v-24M22-99v-17M9-67v-21M16-67v-15M32-35v-21M40-35v-18M8-3v-21" stroke={STEEL} strokeWidth="5" />
      </g>
    ),
  },
  {
    w: 50,
    draw: (
      <g>
        {box(0, 0, 50, 42, NAVY)}
        {box(4, -42, 42, 36, STEEL)}
        <path d="M17-78h18l-3-18H20z" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
        <path d="M26-96q-16-10-15-30 15 6 15 30 1-26 18-34 3 23-18 34" fill={STEEL} />
      </g>
    ),
  },
  {
    w: 54,
    draw: (
      <g>
        <path d="M2 0v-52M52 0v-52" stroke={NAVY} strokeWidth="5" />
        <rect y="-58" width="54" height="8" fill={NAVY} />
        <rect x="8" y="-92" width="34" height="30" rx="3" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
        <path d="M25-62v4" stroke={NAVY} strokeWidth="6" />
        <rect x="14" y="-38" width="28" height="38" rx="3" fill={STEEL} />
      </g>
    ),
  },
];

export const Piano = () => (
  <g>
    <rect y="-58" width="84" height="46" rx="5" fill={NAVY} />
    <rect x="-4" y="-34" width="92" height="9" rx="2" fill="#fff" stroke={NAVY} strokeWidth="2" />
    <path d="M6-34v5M16-34v5M26-34v5M36-34v5M46-34v5M56-34v5M66-34v5M76-34v5" stroke={NAVY} strokeWidth="2.5" />
    <path d="M9-12V0M75-12V0" stroke={NAVY} strokeWidth="7" />
  </g>
);

export const Car = () => (
  <g>
    <path d="M6-22q0-20 22-22l20-24h58l28 24q26 2 26 22v10H6z" fill={STEEL} />
    <path d="M55-62h23v18H40zM86-62h16l20 18H86z" fill={FOG} />
    <circle cx="42" cy="-12" r="15" fill={NAVY} />
    <circle cx="42" cy="-12" r="6" fill={MIST} />
    <circle cx="126" cy="-12" r="15" fill={NAVY} />
    <circle cx="126" cy="-12" r="6" fill={MIST} />
  </g>
);

/** Person aus Kopf, Rumpf und zwei Beinen. Ursprung zwischen den Füßen. */
export const Mover = ({ walking, carrying }: { walking?: boolean; carrying?: boolean }) => (
  <g className={walking ? "qk-walk" : undefined}>
    <path className="qk-leg qk-leg-a" d="M-2-18-6 0" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
    <path className="qk-leg qk-leg-b" d="M2-18 6 0" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
    <rect x="-8" y="-40" width="16" height="24" rx="6" fill={NAVY} />
    <circle cy="-48" r="7.5" fill="#fff" stroke={NAVY} strokeWidth="3" />
    <path d="M-8-52a8 8 0 0 1 16 0h4" stroke={NAVY} strokeWidth="4" fill="none" strokeLinecap="round" />
    {carrying && (
      <g>
        <rect x="4" y="-40" width="22" height="18" rx="2" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
        <path d="M-2-32h10" stroke={STEEL} strokeWidth="5" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** Dortmund im Hintergrund: Förderturm, U-Turm, Florianturm, Häuser, Bäume. */
export const Skyline = () => {
  const blocks = [
    [-1100, 120, 150], [-930, 90, 110], [-800, 160, 190], [-590, 110, 130], [-420, 140, 170], [-230, 100, 120], [-80, 130, 210],
    [480, 110, 150], [610, 90, 105], [1150, 130, 170], [1300, 100, 125], [1690, 90, 140], [2320, 130, 180], [2480, 100, 120],
    [2620, 150, 160], [2800, 110, 200], [2940, 140, 130], [3120, 100, 170], [3260, 160, 120],
  ];
  const trees = [500, 735, 1000, 1275, 1760, 1830, 2300, 2760, -40, -520];
  return (
    <g>
      {blocks.map(([x, w, h]) => (
        <path key={x} d={`M${x} 600v${-h}l${w / 2} -26 ${w / 2} 26v${h}z`} fill={LINE} />
      ))}
      {/* Förderturm */}
      <g stroke={MIST} strokeWidth="10" fill="none">
        <path d="M790 600 850 330M930 600 850 330M812 500h96M830 420h60M812 500l78-80M908 500l-78-80" />
        <circle cx="850" cy="318" r="30" />
        <path d="M850 288v60M820 318h60" strokeWidth="4" />
      </g>
      {/* U-Turm */}
      <g fill={MIST}>
        <path d="M1475 600V330h86v270z" />
        <rect x="1492" y="262" width="52" height="68" />
        <text x="1518" y="320" textAnchor="middle" fontSize="62" fontWeight="850" fill={FOG}>U</text>
      </g>
      <g stroke={FOG} strokeWidth="7">
        <path d="M1494 360v200M1518 360v200M1542 360v200" />
      </g>
      {/* Florianturm */}
      <g fill={MIST}>
        <path d="M1062 600l9-330h10l9 330z" />
        <path d="M1048 270h56l-10 30h-36z" />
        <path d="M1074 270v-72h4v72z" />
      </g>
      {trees.map((x) => (
        <g key={x}>
          <path d={`M${x} 600v-40`} stroke={STEEL} strokeWidth="7" />
          <circle cx={x} cy="540" r="30" fill={MIST} />
        </g>
      ))}
    </g>
  );
};
