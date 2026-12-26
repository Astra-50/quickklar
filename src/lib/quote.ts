/**
 * Preisliste für den Online-Rechner.
 *
 * Alle Beträge sind Endpreise für Kunden in Euro. Diese Datei wird im Browser
 * ausgeliefert und ist öffentlich: hier gehören nur Verkaufspreise hinein,
 * keine internen Kosten.
 */

export type Service = "umzug" | "entruempelung";

export interface MoveSize {
  id: string;
  label: string;
  volume: number;
  crew: number;
  hours: number;
  /** Wie voll der Laderaum gezeichnet wird, in Achteln. */
  fill: number;
  base: number;
  perFloor: number;
  noParking: number;
  heavy: number;
}

export const MOVE_SIZES: MoveSize[] = [
  { id: "zimmer", label: "Studio oder WG-Zimmer", volume: 10, crew: 2, hours: 2.5, fill: 2, base: 578, perFloor: 100, noParking: 80, heavy: 229 },
  { id: "klein", label: "1 bis 2 Zimmer", volume: 30, crew: 2, hours: 3.5, fill: 4, base: 645, perFloor: 100, noParking: 80, heavy: 229 },
  { id: "mittel", label: "3 bis 4 Zimmer", volume: 50, crew: 3, hours: 5, fill: 6, base: 962, perFloor: 119, noParking: 90, heavy: 268 },
  { id: "gross", label: "5 Zimmer", volume: 70, crew: 3, hours: 6.5, fill: 7, base: 1141, perFloor: 119, noParking: 90, heavy: 268 },
  { id: "haus", label: "6 Zimmer oder Haus", volume: 90, crew: 4, hours: 8, fill: 8, base: 1637, perFloor: 139, noParking: 100, heavy: 308 },
];

const MOVE_PER_KM = 2.09;
const MOVE_DISPOSAL_PER_M3 = 112;
export const MOVE_MAX_KM = 100;

const JUNK = {
  base: 261,
  perKm: 1,
  perM3: 80,
  perFloor: 60,
  noParking: 60,
  electronics: 119,
  dismantling: 100,
};

export const JUNK_M3_PER_EIGHTH = 2.5;

export const JUNK_ZONES = [
  { id: "dortmund", label: "Dortmund", km: 10 },
  { id: "nah", label: "Bochum, Hagen, Herne, Lünen, Unna, Witten", km: 25 },
  { id: "weiter", label: "Essen, Gelsenkirchen, Hamm", km: 40 },
];

const WEEKEND_FACTOR = 1.2;
const EXPRESS_FACTOR = 1.25;

export interface Access {
  /** 0 = Erdgeschoss */
  floor: number;
  elevator: boolean;
  noParking: boolean;
}

export interface MoveInput {
  sizeId: string;
  km: number;
  from: Access;
  to: Access;
  heavy: boolean;
  weekend: boolean;
  disposalM3: number;
}

export interface JunkInput {
  /** Ladung in Achteln eines Lkw, 1 bis 8 */
  eighths: number;
  zoneId: string;
  access: Access;
  electronics: boolean;
  dismantling: boolean;
  weekend: boolean;
}

export interface Price {
  standard: number;
  express: number;
}

const roundUp5 = (value: number) => Math.ceil(Number((value / 5).toFixed(6))) * 5;

/** Rundungsreserve, damit gerundete Preise nie unter der Kalkulation landen. */
const ROUNDING = 6;

const toPrice = (sum: number, weekend: boolean): Price => {
  const standard = roundUp5(weekend ? sum * WEEKEND_FACTOR + ROUNDING : sum + ROUNDING);
  return { standard, express: roundUp5(standard * EXPRESS_FACTOR + ROUNDING) };
};

const floorsToCarry = (a: Access) => (a.elevator ? 0 : a.floor);

export const getMoveSize = (id: string) => MOVE_SIZES.find((s) => s.id === id) ?? MOVE_SIZES[1];

export function moveHours(input: MoveInput): number {
  const size = getMoveSize(input.sizeId);
  return (
    size.hours +
    (floorsToCarry(input.from) + floorsToCarry(input.to)) * 0.5 +
    (Number(input.from.noParking) + Number(input.to.noParking)) * 0.25 +
    (input.heavy ? 1 : 0)
  );
}

export function quoteMove(input: MoveInput): Price {
  const size = getMoveSize(input.sizeId);
  const sum =
    size.base +
    input.km * MOVE_PER_KM +
    (floorsToCarry(input.from) + floorsToCarry(input.to)) * size.perFloor +
    (Number(input.from.noParking) + Number(input.to.noParking)) * size.noParking +
    (input.heavy ? size.heavy : 0) +
    input.disposalM3 * MOVE_DISPOSAL_PER_M3;
  return toPrice(sum, input.weekend);
}

export function quoteJunk(input: JunkInput): Price {
  const zone = JUNK_ZONES.find((z) => z.id === input.zoneId) ?? JUNK_ZONES[0];
  const sum =
    JUNK.base +
    zone.km * JUNK.perKm +
    input.eighths * JUNK_M3_PER_EIGHTH * JUNK.perM3 +
    floorsToCarry(input.access) * JUNK.perFloor +
    (input.access.noParking ? JUNK.noParking : 0) +
    (input.electronics ? JUNK.electronics : 0) +
    (input.dismantling ? JUNK.dismantling : 0);
  return toPrice(sum, input.weekend);
}

export const euro = (value: number) => `${value.toLocaleString("de-DE")} €`;
export const decimal = (value: number) => value.toLocaleString("de-DE");

export const FLOORS = ["Erdgeschoss", "1. Etage", "2. Etage", "3. Etage", "4. Etage", "5. Etage"];

export const GROUND: Access = { floor: 0, elevator: false, noParking: false };
