/** Die Fragen des Rechners, eine Frage pro Bild. */
import { decimal, JUNK_M3_PER_EIGHTH, JUNK_ZONES, MOVE_MAX_KM, MOVE_SIZES, Service } from "@/lib/quote";
import { cn } from "@/lib/utils";
import { Quote } from "../quote/useQuote";
import { Phase } from "../scene/useStage";
import { AccessPicker, Radio, Toggle } from "./inputs";

export interface Step {
  id: string;
  label: string;
  phase: Phase;
}

export const STEPS: Record<Service, Step[]> = {
  umzug: [
    { id: "groesse", label: "Größe", phase: "home" },
    { id: "abholung", label: "Abholung", phase: "access" },
    { id: "ziel", label: "Ziel", phase: "drive" },
    { id: "extras", label: "Extras", phase: "extras" },
    { id: "anfrage", label: "Anfrage", phase: "deliver" },
  ],
  entruempelung: [
    { id: "menge", label: "Menge", phase: "home" },
    { id: "abholung", label: "Abholung", phase: "access" },
    { id: "extras", label: "Extras", phase: "extras" },
    { id: "anfrage", label: "Anfrage", phase: "deliver" },
  ],
};

export const LOADS = [
  "ein paar Möbelstücke",
  "ein kleiner Kellerraum",
  "ein voller Keller",
  "ein Zimmer mit Keller",
  "eine kleine Wohnung",
  "ein kleines Büro",
  "eine Wohnung mit Keller",
  "eine komplette Wohnung",
];

const FRACTIONS = ["1/8", "1/4", "3/8", "1/2", "5/8", "3/4", "7/8", "Voll"];

export const Question = ({ step, quote }: { step: string; quote: Quote }) => {
  const { service, move, setMove, junk, setJunk } = quote;

  if (step === "groesse")
    return (
      <fieldset>
        <legend className="mb-2 font-semibold">Wie groß ist Ihr Zuhause?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {MOVE_SIZES.map((s) => (
            <Radio key={s.id} name="size" checked={move.sizeId === s.id} onChange={() => setMove({ ...move, sizeId: s.id })} className="min-h-14">
              {s.label}
            </Radio>
          ))}
        </div>
      </fieldset>
    );

  if (step === "menge") {
    const volume = decimal(junk.eighths * JUNK_M3_PER_EIGHTH);
    return (
      <div>
        <label htmlFor="load" className="flex items-baseline justify-between gap-3 font-semibold">
          Wie viel muss weg? <span className="tabular-nums">ca. {volume} m³</span>
        </label>
        <input
          id="load"
          type="range"
          min={1}
          max={8}
          value={junk.eighths}
          aria-valuetext={`${LOADS[junk.eighths - 1]}, ca. ${volume} Kubikmeter`}
          onChange={(e) => setJunk({ ...junk, eighths: Number(e.target.value) })}
          className="qk-range"
        />
        <div className="flex justify-between text-sm tabular-nums text-brand-steel" aria-hidden="true">
          {FRACTIONS.map((f, i) => (
            <span key={f} className={cn("w-7 text-center", i + 1 === junk.eighths && "font-bold text-brand-navy")}>
              {f}
            </span>
          ))}
        </div>
        <p className="mt-3">
          Ziehen Sie den Regler und räumen Sie die Wohnung in den Wagen. Das entspricht etwa: {LOADS[junk.eighths - 1]}.
        </p>
      </div>
    );
  }

  if (step === "abholung" && service === "umzug")
    return <AccessPicker id="from" question="Aus welcher Etage ziehen Sie aus?" value={move.from} onChange={(from) => setMove({ ...move, from })} />;

  if (step === "abholung")
    return (
      <div className="grid gap-5 xl:grid-cols-2">
        <fieldset>
          <legend className="mb-2 font-semibold">Wo holen wir ab?</legend>
          <div className="grid gap-2">
            {JUNK_ZONES.map((z) => (
              <Radio key={z.id} name="zone" checked={junk.zoneId === z.id} onChange={() => setJunk({ ...junk, zoneId: z.id })} className="justify-start text-left">
                {z.label}
              </Radio>
            ))}
          </div>
        </fieldset>
        <AccessPicker id="junk" question="In welcher Etage?" value={junk.access} onChange={(access) => setJunk({ ...junk, access })} />
      </div>
    );

  if (step === "ziel")
    return (
      <div className="grid gap-5 xl:grid-cols-2">
        <div>
          <label htmlFor="km" className="flex items-baseline justify-between font-semibold">
            Wie weit ist es? <span className="tabular-nums">{move.km} km</span>
          </label>
          <input
            id="km"
            type="range"
            min={1}
            max={MOVE_MAX_KM}
            value={move.km}
            onChange={(e) => setMove({ ...move, km: Number(e.target.value) })}
            className="qk-range"
          />
          <p className="text-sm text-brand-steel">
            {move.km === MOVE_MAX_KM
              ? `Weiter als ${MOVE_MAX_KM} km? Dann rechnen wir persönlich für Sie. Schreiben Sie uns kurz.`
              : "Von Tür zu Tür, alle Kilometer und Sprit sind im Preis."}
          </p>
        </div>
        <AccessPicker id="to" question="In welche Etage ziehen Sie ein?" value={move.to} onChange={(to) => setMove({ ...move, to })} />
      </div>
    );

  if (service === "umzug")
    return (
      <div className="grid gap-5 xl:grid-cols-2">
        <div>
          <p className="mb-2 font-semibold">Noch etwas Besonderes?</p>
          <div className="grid gap-2">
            <Toggle label="Klavier, Tresor oder andere schwere Stücke" checked={move.heavy} onChange={(heavy) => setMove({ ...move, heavy })} />
            <Toggle label="Termin am Wochenende" checked={move.weekend} onChange={(weekend) => setMove({ ...move, weekend })} />
          </div>
        </div>
        <fieldset>
          <legend className="mb-2 font-semibold">Altes gleich mitnehmen und entsorgen?</legend>
          <div className="grid gap-2">
            {[
              { v: 0, label: "Nein, alles zieht mit um" },
              { v: 2, label: "Zwei bis drei Möbelstücke (ca. 2 m³)" },
              { v: 5, label: "Ein kleiner Kellerraum voll (ca. 5 m³)" },
            ].map((o) => (
              <Radio key={o.v} name="disposal" checked={move.disposalM3 === o.v} onChange={() => setMove({ ...move, disposalM3: o.v })} className="justify-start text-left">
                {o.label}
              </Radio>
            ))}
          </div>
        </fieldset>
      </div>
    );

  return (
    <div>
      <p className="mb-2 font-semibold">Was kommt dazu?</p>
      <div className="grid gap-2 sm:grid-cols-3">
        <Toggle label="Elektrogeräte dabei" checked={junk.electronics} onChange={(electronics) => setJunk({ ...junk, electronics })} />
        <Toggle label="Schränke oder Küche abbauen" checked={junk.dismantling} onChange={(dismantling) => setJunk({ ...junk, dismantling })} />
        <Toggle label="Termin am Wochenende" checked={junk.weekend} onChange={(weekend) => setJunk({ ...junk, weekend })} />
      </div>
      <p className="mt-3 text-sm text-brand-steel">
        Einzelstück, Laminat, Bad oder mehr als eine Ladung? Schicken Sie uns Fotos, dann nennen wir Ihnen den Preis direkt.
      </p>
    </div>
  );
};
