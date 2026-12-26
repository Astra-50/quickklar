import { CSSProperties, useEffect, useRef, useState } from "react";
import logo from "@/assets/brand/quickklar-horizontal-color.svg";
import { Access } from "@/lib/quote";
import { Car, CARGO, FH, FOG, GROUND_Y, HOUSE_W, LINE, MIST, Mover, NAVY, ORANGE, Piano, Skyline, STEEL } from "./art";
import { Building, STAIR_W } from "./Building";
import { Frame, useCamera } from "./useCamera";
import { Phase, useStage } from "./useStage";

const A_X = 40;
const B_X = 1860;
const TRUCK_W = 590;
const LOAD_Y = GROUND_Y - 58;
/** Plätze der acht Ladungsteile, gemessen vom Heck bzw. von der Wohnungswand. */
const IN_TRUCK = [386, 332, 278, 168, 170, 114, 62, 8];
const IN_FLAT = [14, 48, 80, 112, 114, 178, 212, 246];
const HOUSE_SCALE = 0.55;

export interface SceneProps {
  phase: Phase;
  junk: boolean;
  /** Wie viele Achtel Laderaum belegt sind. */
  fill: number;
  crew: number;
  from: Access;
  to: Access;
  km: number;
  place: string;
  heavy: boolean;
  weekend: boolean;
  express: boolean;
  disposalM3: number;
  electronics: boolean;
  dismantling: boolean;
  still: boolean;
  label: string;
}

const tx = (x: number, y = 0): CSSProperties => ({ transform: `translate(${x}px, ${y}px)` });

/** Eine Kiste, ein Sofa, ein Schrank: wandert zwischen Wohnung, Wagen und Ziel. */
const CargoItem = ({ index, place, x, y, scale, hidden }: { index: number; place: string; x: number; y: number; scale: number; hidden: boolean }) => {
  // Nur beim Umladen versetzt starten; fährt der Wagen, bewegt sich alles gemeinsam.
  const before = useRef(place);
  const flying = before.current !== place;
  useEffect(() => {
    before.current = place;
  }, [place]);
  const delay = `${flying ? index * 55 : 0}ms`;

  return (
    <g className="qk-item-x" style={{ ...tx(x), transitionDelay: delay }} data-hidden={hidden}>
      <g className="qk-item-y" style={{ transform: `translateY(${y}px) scale(${scale})`, transitionDelay: delay }}>
        <g className="qk-pop">{CARGO[index].draw}</g>
      </g>
    </g>
  );
};

/** Läuft mit Karton die Treppe hinunter und leer wieder hinauf. */
const Carrier = ({ path, seconds, delay, still }: { path: string; seconds: number; delay: number; still: boolean }) => {
  const timing = { dur: `${seconds}s`, begin: `${-delay}s`, repeatCount: "indefinite" };
  if (still) {
    const [, x, y] = path.match(/^M(-?[\d.]+) (-?[\d.]+)/)!;
    return (
      <g transform={`translate(${Number(x) - delay * 12} ${y})`}>
        <Mover carrying />
      </g>
    );
  }
  return (
    <g>
      <animateMotion path={path} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" {...timing} />
      <g transform="scale(1.2)">
        <animate attributeName="opacity" values="1;0" keyTimes="0;0.5" calcMode="discrete" {...timing} />
        <Mover walking carrying />
      </g>
      <g opacity="0" transform="scale(1.2)">
        <animate attributeName="opacity" values="0;1" keyTimes="0;0.5" calcMode="discrete" {...timing} />
        <Mover walking />
      </g>
    </g>
  );
};

/** Weg von der Wohnung durchs Treppenhaus auf die Straße. */
const stairPath = (stairX: number, floor: number, elevator: boolean, streetX: number, mirrored = false) => {
  const at = (dx: number) => stairX + (mirrored ? STAIR_W - dx : dx);
  const y = (k: number) => GROUND_Y - k * FH - 6;
  let path = `M${at(8)} ${y(floor)}`;
  if (elevator) path += `L${at(55)} ${y(floor)}L${at(55)} ${y(0)}`;
  else for (let k = floor; k > 0; k--) path += `L${at(92)} ${y(k) + FH / 2}L${at(14)} ${y(k - 1)}`;
  return `${path}L${at(55)} ${y(0) + 6}L${streetX} ${GROUND_Y + 8}`;
};

export const StreetScene = (props: SceneProps) => {
  const { phase, junk, fill, crew, from, to, km, place, heavy, weekend, express, disposalM3, electronics, dismantling, still, label } = props;
  const svg = useRef<SVGSVGElement>(null);
  const stage = useStage(phase, junk, still);
  const [arriving, setArriving] = useState(!still);
  useEffect(() => {
    const timer = window.setTimeout(() => setArriving(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  const arrive = arriving ? "qk-arrive" : "";

  const truckA = from.noParking ? 660 : 520;
  const truckB = to.noParking && !junk ? 1100 : 1240;
  const truckX = stage.truck === "a" ? truckA : stage.truck === "b" ? truckB : 3600;
  const driving = stage.truck === "b" && stage.doorClosed;

  const floors = (a: Access) => Math.max(3, a.floor + 1);
  const houseTop = (a: Access) => GROUND_Y - floors(a) * FH - 56;
  const span = (x: number, top: number, right: number): Frame => ({ x, y: top, w: right - x, h: 650 - top });

  // Auf dem Handy näher ran: nur das zeigen, was sich im Schritt ändert.
  const narrow = window.matchMedia("(max-width: 639px)").matches;

  // Handy: oben Platz für den Preis lassen.
  const sky = narrow ? 130 : 0;

  const frame: Frame = (() => {
    if (phase === "access") {
      const top = Math.min(GROUND_Y - (from.floor + 1) * FH - 60, 340);
      return span(14, top - sky, Math.max(720, truckA + 190));
    }
    if (phase === "extras") return span(100, 270 - sky / 2, truckA + TRUCK_W + 40);
    if ((phase === "drive" || phase === "deliver" || phase === "done") && stage.truck !== "a") {
      return span(narrow ? truckB + 40 : truckB - 190, (junk ? 280 : Math.min(houseTop(to), 300)) - sky, B_X + HOUSE_W + 30);
    }
    return span(14, Math.min(houseTop(from), 300) - sky, narrow && !junk ? truckA + 130 : truckA + TRUCK_W + 140);
  })();

  useCamera(svg, frame, still);

  useEffect(() => {
    if (still) svg.current?.pauseAnimations();
    else svg.current?.unpauseAnimations();
  }, [still]);

  const item = (i: number) => {
    const onTop = i === 4 ? -62 : 0;
    const chosen = i < fill;
    const where = chosen ? stage.cargo : "house";
    if (where === "truck") return { where, x: truckX + IN_TRUCK[i], y: LOAD_Y + onTop, scale: 1 };
    if (where === "dest" && junk) return { where, x: B_X + 22 + (i % 3) * 135 + Math.floor(i / 3) * 36, y: 580, scale: 0.6 };
    const flatX = where === "dest" ? B_X + STAIR_W : A_X;
    const floor = where === "dest" ? to.floor : from.floor;
    return { where, x: flatX + IN_FLAT[i], y: GROUND_Y - floor * FH - 10 + onTop * HOUSE_SCALE, scale: HOUSE_SCALE };
  };

  const stairA = A_X + HOUSE_W - STAIR_W;
  const walkA = stairPath(stairA, from.floor, from.elevator, truckA + 70);
  const walkB = stairPath(B_X, to.floor, to.elevator, truckB + 420, true);
  const tripSeconds = (a: Access) => 3.4 + a.floor * (a.elevator ? 0.5 : 1.2);
  const team = Array.from({ length: crew }, (_, i) => i);
  const atStreet = phase === "home" || phase === "extras";

  return (
    <svg ref={svg} role="img" aria-label={label} className="qk-scene block h-full w-full" data-still={still} preserveAspectRatio="xMidYMid meet">
      <rect x="-4000" y="-4000" width="10000" height="4600" fill={FOG} />
      <Skyline />
      {weekend && (
        <g className="qk-appear" style={tx(truckA + 320, 315)}>
          <circle r="30" fill="#fff" stroke={NAVY} strokeWidth="4" />
          <path d="M0-52v12M0 40v12M-52 0h12M40 0h12M-37-37l9 9M28 28l9 9M37-37l-9 9M-28 28l-9 9" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
          <text y="7" textAnchor="middle" fontSize="20" fontWeight="800" fill={NAVY}>Sa/So</text>
        </g>
      )}

      {/* Straße */}
      <rect x="-4000" y={GROUND_Y} width="10000" height="14" fill={MIST} />
      <rect x="-4000" y={GROUND_Y + 14} width="10000" height="3000" fill={NAVY} />
      <path d={`M-4000 ${GROUND_Y + 40}H6000`} stroke="#fff" strokeWidth="5" strokeDasharray="34 30" opacity="0.6" />

      {/* Wegweiser */}
      <g>
        <path d={`M1150 ${GROUND_Y}V360`} stroke={STEEL} strokeWidth="9" />
        <rect x="1062" y="304" width="176" height="68" rx="8" fill={NAVY} stroke="#fff" strokeWidth="4" />
        <text x="1150" y="334" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">
          {junk ? "Wertstoffhof" : "Neue Adresse"}
        </text>
        <text x="1150" y="361" textAnchor="middle" fontSize="22" fill="#fff">
          {junk ? `ab ${place}` : `${km} km`}
        </text>
      </g>

      <Building x={A_X} floor={from.floor} elevator={from.elevator} />
      {!junk && <Building x={B_X} floor={to.floor} elevator={to.elevator} mirrored />}
      {junk &&
        [0, 1, 2].map((c) => <rect key={c} x={B_X + 10 + c * 135} y="500" width="125" height="100" fill={STEEL} />)}

      {from.noParking && (
        <g className="qk-appear" style={tx(478, GROUND_Y)}>
          <Car />
        </g>
      )}
      {to.noParking && !junk && (
        <g className="qk-appear" style={tx(1696, GROUND_Y)}>
          <Car />
        </g>
      )}

      {/* Transporter: Laderaum hinter der Ladung */}
      <g className={`qk-drive ${arrive}`} style={tx(truckX)}>
        {express && driving && (
          <g className="qk-speed" stroke={NAVY} strokeWidth="7" strokeLinecap="round">
            <path d="M-96 430h66M-132 478h100M-80 526h52" />
          </g>
        )}
        {express && (
          <g className="qk-appear">
            <path d="M40 374v-46" stroke={NAVY} strokeWidth="5" />
            <path d="M40 322h126l-14 18 14 18H40z" fill={NAVY} />
            <text x="94" y="348" textAnchor="middle" fontSize="23" fontWeight="800" fill="#fff">Express</text>
          </g>
        )}
        <rect x="0" y="374" width="450" height="176" rx="6" fill="#fff" stroke={NAVY} strokeWidth="5" />
        <rect x="8" y="382" width="434" height="160" fill={MIST} />
      </g>

      {CARGO.map((_, i) => {
        const p = item(i);
        return <CargoItem key={i} index={i} place={p.where} x={p.x} y={p.y} scale={p.scale} hidden={!junk && i >= fill} />;
      })}

      {/* Transporter: Rolltor, Fahrerhaus, Räder */}
      <g className={`qk-drive ${arrive}`} style={tx(truckX)}>
        <clipPath id="qk-door">
          <rect x="8" y="382" width="434" height="160" />
        </clipPath>
        <g clipPath="url(#qk-door)">
          <g className="qk-door" style={{ transform: `translateY(${stage.doorClosed ? 0 : -160}px)` }}>
            <rect x="8" y="382" width="434" height="160" fill="#fff" />
            <path d="M8 406h434M8 522h434" stroke={LINE} strokeWidth="3" />
            <image href={logo} x="60" y="430" width="330" height="62" />
          </g>
        </g>
        <path d="M8 382h434" stroke={NAVY} strokeWidth="10" />
        <path d="M456 424h70q16 0 24 15l30 56q16 4 16 22v43H456z" fill="#fff" stroke={NAVY} strokeWidth="5" strokeLinejoin="round" />
        <path d="M486 440h40q7 0 11 7l24 46h-75z" fill={NAVY} />
        <path d="M476 436v116M476 508h100" stroke={LINE} strokeWidth="3" />
        <path d="M490 522h20" stroke={STEEL} strokeWidth="6" strokeLinecap="round" />
        <rect x="0" y="548" width="596" height="16" rx="4" fill={NAVY} />
        {[82, 162, 522].map((cx) => (
          <g key={cx} transform={`translate(${cx} 570)`}>
            <g className={driving ? "qk-wheel qk-spin" : "qk-wheel"}>
              <circle r="30" fill={NAVY} stroke="#fff" strokeWidth="4" />
              <circle r="12" fill={MIST} />
              <path d="M-12 0h24M0-12v24" stroke={NAVY} strokeWidth="4" />
            </g>
          </g>
        ))}
      </g>

      {junk && (
        <g>
          {[0, 1, 2].map((c) => (
            <g key={c}>
              <path d={`M${B_X + 10 + c * 135} 524h125l-10 76h-105z`} fill={NAVY} />
              <path d={`M${B_X + 6 + c * 135} 524h133`} stroke={NAVY} strokeWidth="9" strokeLinecap="round" />
              <text x={B_X + 72 + c * 135} y="570" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">
                {["Holz", "Metall", "Rest"][c]}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* Sperrgut vom Alten: Container vor dem Haus */}
      {!junk && disposalM3 > 0 && (
        <g className="qk-appear" style={tx(130, GROUND_Y)}>
          <path d={disposalM3 > 2 ? "M14-58l22-30 22 18 26-34 30 46z" : "M30-58l20-22 24 22z"} fill={STEEL} />
          <path d="M0-60h150l-18 60H18z" fill={NAVY} />
          <text x="75" y="-22" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">{`ca. ${disposalM3} m³`}</text>
        </g>
      )}

      {junk && electronics && (
        <g className="qk-appear" style={tx(truckA - 78, GROUND_Y + 8)}>
          <rect y="-96" width="52" height="96" rx="5" fill="#fff" stroke={NAVY} strokeWidth="4" />
          <path d="M0-62h52M9-84v14M9-50v22" stroke={NAVY} strokeWidth="4" />
        </g>
      )}
      {junk && dismantling && (
        <g className="qk-appear" style={tx(truckA - 190, GROUND_Y + 8)}>
          <path d="M0 0L18-92h14L14 0zM34 0l6-84h14L48 0z" fill={NAVY} />
          <path d="M58-6h44v-12H58z" fill={STEEL} />
          <path d="M70-40l26-26m-6-8a14 14 0 1 0 16 16" stroke={ORANGE} strokeWidth="7" fill="none" strokeLinecap="round" />
        </g>
      )}

      {heavy && !junk && atStreet && (
        <g className="qk-appear" style={tx(300, GROUND_Y + 8)}>
          <g className="qk-heave">
            <Piano />
          </g>
          <g transform="translate(-22 0) scale(1.3)"><Mover /></g>
          <g transform="translate(106 0) scale(1.3)"><Mover /></g>
        </g>
      )}

      {/* Team */}
      {atStreet &&
        team.map((i) => (
          <g key={i} className={`qk-drive ${arrive}`} style={tx(truckA + 235 + i * 56, GROUND_Y + 10)}>
            <g transform="scale(1.3)">
              <Mover />
            </g>
          </g>
        ))}
      {phase === "access" &&
        team.map((i) => (
          <Carrier key={`a${i}-${walkA}-${crew}`} path={walkA} seconds={tripSeconds(from)} delay={(tripSeconds(from) / crew) * i} still={still} />
        ))}
      {phase === "deliver" && !junk && stage.cargo === "dest" &&
        team.map((i) => (
          <Carrier key={`b${i}-${walkB}-${crew}`} path={walkB} seconds={tripSeconds(to)} delay={(tripSeconds(to) / crew) * i} still={still} />
        ))}

      {phase === "done" && stage.truck === "gone" && (
        <g transform={`translate(1700 420)`}>
          <g className="qk-stamp">
            <circle r="92" fill={NAVY} />
            <path className="qk-check" pathLength="1" d="M-40 2l28 28 56-60" fill="none" stroke={ORANGE} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}
    </svg>
  );
};
