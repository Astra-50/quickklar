import { useMemo, useState } from "react";
import {
  Access,
  decimal,
  euro,
  FLOORS,
  getMoveSize,
  GROUND,
  JUNK_M3_PER_EIGHTH,
  JUNK_ZONES,
  JunkInput,
  MoveInput,
  moveHours,
  quoteJunk,
  quoteMove,
  Service,
} from "@/lib/quote";

export type Speed = "standard" | "express";

const describeAccess = (a: Access) =>
  [FLOORS[a.floor], a.floor > 0 && (a.elevator ? "mit Aufzug" : "ohne Aufzug"), a.noParking && "kein Parkplatz"]
    .filter(Boolean)
    .join(", ");

export function useQuote() {
  const [service, setService] = useState<Service>("umzug");
  const [speed, setSpeed] = useState<Speed>("standard");
  const [move, setMove] = useState<MoveInput>({
    sizeId: "klein",
    km: 10,
    from: { ...GROUND, floor: 2 },
    to: GROUND,
    heavy: false,
    weekend: false,
    disposalM3: 0,
  });
  const [junk, setJunk] = useState<JunkInput>({
    eighths: 2,
    zoneId: "dortmund",
    access: GROUND,
    electronics: false,
    dismantling: false,
    weekend: false,
  });

  return useMemo(() => {
    const isMove = service === "umzug";
    const price = isMove ? quoteMove(move) : quoteJunk(junk);
    const size = getMoveSize(move.sizeId);
    const volume = junk.eighths * JUNK_M3_PER_EIGHTH;

    const headline = isMove
      ? `${size.crew} Träger, ca. ${decimal(moveHours(move))} Stunden`
      : `ca. ${decimal(volume)} m³, Entsorgung inklusive`;

    const lines = isMove
      ? [
          `Umzug: ${size.label}, ca. ${size.volume} m³`,
          `Entfernung: ${move.km} km`,
          `Auszug: ${describeAccess(move.from)}`,
          `Einzug: ${describeAccess(move.to)}`,
          move.heavy && "Schwere Stücke dabei",
          move.disposalM3 > 0 && `Altes mitnehmen: ca. ${move.disposalM3} m³`,
          move.weekend && "Am Wochenende",
        ]
      : [
          `Entrümpelung: ca. ${decimal(volume)} m³`,
          `Ort: ${JUNK_ZONES.find((z) => z.id === junk.zoneId)?.label}`,
          `Zugang: ${describeAccess(junk.access)}`,
          junk.electronics && "Elektrogeräte dabei",
          junk.dismantling && "Möbel oder Küche abbauen",
          junk.weekend && "Am Wochenende",
        ];

    const summary = [
      ...lines.filter((l): l is string => Boolean(l)),
      `${speed === "express" ? "Express" : "Standard"}: ${euro(price[speed])} (Preis aus dem Rechner)`,
    ];

    return {
      service, setService, speed, setSpeed, move, setMove, junk, setJunk,
      price, headline, summary,
      fill: isMove ? size.fill : junk.eighths,
    };
  }, [service, speed, move, junk]);
}

export type Quote = ReturnType<typeof useQuote>;
