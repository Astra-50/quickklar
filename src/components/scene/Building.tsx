import { FH, FOG, GROUND_Y, HOUSE_W, LINE, MIST, NAVY, STEEL } from "./art";

export const STAIR_W = 110;

/**
 * Haus im Schnitt. Die gewählte Wohnung ist aufgeschnitten, Stockwerke
 * darüber fallen wie Bauklötze dazu oder verschwinden wieder.
 */
export const Building = ({ x, floor, elevator, mirrored }: { x: number; floor: number; elevator: boolean; mirrored?: boolean }) => {
  const floors = Math.max(3, floor + 1);
  const flatW = HOUSE_W - STAIR_W;
  const stairX = mirrored ? x : x + flatW;
  const flatX = mirrored ? x + STAIR_W : x;

  return (
    <g>
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const top = GROUND_Y - (k + 1) * FH;
        return (
          <g key={k} className="qk-floor" data-built={k < floors} style={{ transitionDelay: `${k * 45}ms` }}>
            <rect x={x} y={top} width={HOUSE_W} height={FH} fill="#fff" stroke={NAVY} strokeWidth="4" />
            {[36, 134, 232].map((wx) => (
              <g key={wx}>
                <rect x={flatX + wx} y={top + 22} width="46" height="48" rx="2" fill={FOG} stroke={NAVY} strokeWidth="3" />
                <path d={`M${flatX + wx + 23} ${top + 22}v48M${flatX + wx} ${top + 46}h46`} stroke={MIST} strokeWidth="2" />
              </g>
            ))}
            <rect x={stairX} y={top} width={STAIR_W} height={FH} fill={FOG} stroke={NAVY} strokeWidth="4" />
            {!elevator && (
              <path
                d={`M${stairX + 14} ${top + FH}h10v-9h10v-9h10v-9h10v-9h10v-10h32M${stairX + 96} ${top + 46}l-72 -46`}
                stroke={STEEL}
                strokeWidth="3"
                fill="none"
              />
            )}
          </g>
        );
      })}

      {elevator && (
        <g>
          <rect x={stairX + 24} y={GROUND_Y - floors * FH + 6} width="62" height={floors * FH - 8} fill={LINE} />
          <path d={`M${stairX + 55} ${GROUND_Y - floors * FH + 6}v${floors * FH - 8}`} stroke={STEEL} strokeWidth="2" strokeDasharray="6 5" />
        </g>
      )}

      {/* Haustür */}
      <rect x={stairX + 34} y={GROUND_Y - 66} width="42" height="66" rx="3" fill={elevator ? "none" : NAVY} />

      <g className="qk-roof" style={{ transform: `translateY(${-floors * FH}px)` }}>
        <path d={`M${x - 14} ${GROUND_Y}l40-48h${HOUSE_W - 52}l40 48z`} fill={NAVY} />
        <rect x={x + 70} y={GROUND_Y - 72} width="24" height="30" fill={NAVY} />
      </g>

      {/* aufgeschnittene Wohnung */}
      <g className="qk-flat" style={{ transform: `translateY(${-floor * FH}px)` }}>
        <rect x={flatX + 6} y={GROUND_Y - FH + 6} width={flatW - 10} height={FH - 10} fill={FOG} />
        <rect x={flatX + 6} y={GROUND_Y - FH + 6} width={flatW - 10} height={FH - 10} fill="none" stroke={NAVY} strokeWidth="5" />
        <path d={`M${flatX + 6} ${GROUND_Y - 6}h${flatW - 10}`} stroke={NAVY} strokeWidth="8" />
      </g>
    </g>
  );
};
