import { MessageCircle } from "lucide-react";
import { decimal, euro, JUNK_M3_PER_EIGHTH, JUNK_ZONES, MOVE_MAX_KM, MOVE_SIZES, Service } from "@/lib/quote";
import { whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { AccessFields, Check, Select } from "./fields";
import { LoadingBay } from "./LoadingBay";
import { Quote, Speed } from "./useQuote";

const SERVICES: { id: Service; label: string }[] = [
  { id: "umzug", label: "Umzug" },
  { id: "entruempelung", label: "Entrümpelung" },
];

const LOADS = [
  "Ein paar Möbelstücke",
  "Ein kleiner Kellerraum",
  "Ein voller Keller",
  "Ein Zimmer mit Keller",
  "Eine kleine Wohnung",
  "Ein kleines Büro",
  "Eine Wohnung mit Keller",
  "Eine komplette Wohnung",
];

const FRACTIONS = ["1/8", "1/4", "3/8", "1/2", "5/8", "3/4", "7/8", "Voll"];

const SPEEDS: { id: Speed; label: string; hint: string }[] = [
  { id: "standard", label: "Standard", hint: "Termin nach Absprache" },
  { id: "express", label: "Express", hint: "Kurzfristig, mit Vorrang" },
];

const ServiceSwitch = ({ quote: { service, setService }, className }: { quote: Quote; className?: string }) => (
  <div role="group" aria-label="Leistung" className={cn("grid grid-cols-2 rounded-md bg-brand-fog p-1", className)}>
    {SERVICES.map((s) => (
      <button
        key={s.id}
        type="button"
        aria-pressed={service === s.id}
        onClick={() => setService(s.id)}
        className={cn(
          "min-h-12 rounded font-semibold transition-colors",
          service === s.id ? "bg-brand-navy text-white" : "text-brand-navy hover:bg-white",
        )}
      >
        {s.label}
      </button>
    ))}
  </div>
);

const MoveForm = ({ quote: { move, setMove } }: { quote: Quote }) => (
  <>
    <fieldset>
      <legend className="mb-2 font-semibold">Wie groß ist Ihr Zuhause?</legend>
      <div className="grid grid-cols-2 gap-2">
        {MOVE_SIZES.map((s) => (
          <label
            key={s.id}
            className="flex min-h-12 cursor-pointer items-center rounded-md border border-[#8793a5] px-3 py-2 leading-tight first:col-span-2 has-[:checked]:border-brand-navy has-[:checked]:bg-brand-navy has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-orange"
          >
            <input
              type="radio"
              name="size"
              className="sr-only"
              checked={move.sizeId === s.id}
              onChange={() => setMove({ ...move, sizeId: s.id })}
            />
            {s.label}
          </label>
        ))}
      </div>
    </fieldset>

    <div>
      <label htmlFor="km" className="flex items-baseline justify-between font-semibold">
        Von Tür zu Tür <span className="tabular-nums">{move.km} km</span>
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
      {move.km === MOVE_MAX_KM && (
        <p className="text-sm text-brand-steel">Weiter als {MOVE_MAX_KM} km? Dann rechnen wir persönlich für Sie. Schreiben Sie uns kurz.</p>
      )}
    </div>

    <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
      <AccessFields label="Auszug aus" value={move.from} onChange={(from) => setMove({ ...move, from })} />
      <AccessFields label="Einzug in" value={move.to} onChange={(to) => setMove({ ...move, to })} />
    </div>

    <Select
      label="Altes gleich mitnehmen und entsorgen?"
      value={move.disposalM3}
      onChange={(v) => setMove({ ...move, disposalM3: Number(v) })}
    >
      <option value={0}>Nein, alles zieht mit um</option>
      <option value={2}>Ja, zwei bis drei Möbelstücke (ca. 2 m³)</option>
      <option value={5}>Ja, ein kleiner Kellerraum voll (ca. 5 m³)</option>
    </Select>

    <div>
      <Check label="Klavier, Tresor oder andere schwere Stücke" checked={move.heavy} onChange={(heavy) => setMove({ ...move, heavy })} />
      <Check label="Termin am Wochenende" checked={move.weekend} onChange={(weekend) => setMove({ ...move, weekend })} />
    </div>
  </>
);

const JunkForm = ({ quote: { junk, setJunk } }: { quote: Quote }) => (
  <>
    <div>
      <label htmlFor="load" className="flex items-baseline justify-between gap-3 font-semibold">
        Wie viel muss weg? <span className="tabular-nums">ca. {decimal(junk.eighths * JUNK_M3_PER_EIGHTH)} m³</span>
      </label>
      <input
        id="load"
        type="range"
        min={1}
        max={8}
        value={junk.eighths}
        aria-valuetext={`${LOADS[junk.eighths - 1]}, ca. ${decimal(junk.eighths * JUNK_M3_PER_EIGHTH)} Kubikmeter`}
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
      <p className="mt-2 rounded-md bg-brand-fog px-3 py-2.5">Entspricht etwa: {LOADS[junk.eighths - 1]}</p>
    </div>

    <Select label="Wo holen wir ab?" value={junk.zoneId} onChange={(zoneId) => setJunk({ ...junk, zoneId })}>
      {JUNK_ZONES.map((z) => (
        <option key={z.id} value={z.id}>
          {z.label}
        </option>
      ))}
    </Select>

    <AccessFields label="In welcher Etage?" value={junk.access} onChange={(access) => setJunk({ ...junk, access })} />

    <div>
      <Check label="Elektrogeräte dabei" checked={junk.electronics} onChange={(electronics) => setJunk({ ...junk, electronics })} />
      <Check label="Schränke oder Küche abbauen" checked={junk.dismantling} onChange={(dismantling) => setJunk({ ...junk, dismantling })} />
      <Check label="Termin am Wochenende" checked={junk.weekend} onChange={(weekend) => setJunk({ ...junk, weekend })} />
    </div>
    <p className="text-sm text-brand-steel">
      Einzelstück, Laminat, Bad oder mehr als eine Ladung? Schicken Sie uns Fotos, dann nennen wir Ihnen den Preis direkt.
    </p>
  </>
);

export const Calculator = ({ quote }: { quote: Quote }) => {
  const { service, speed, setSpeed, price, headline, fill, summary } = quote;
  const chatUrl = whatsappUrl(`Hallo QuickKlar,\n\n${summary.join("\n")}\n\nBitte bestätigen Sie mir den Festpreis.`);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div id="rechner-formular" className="order-2 rounded-md bg-white p-4 text-brand-navy sm:p-6 lg:order-1 lg:col-span-5">
        <ServiceSwitch quote={quote} className="mb-6 hidden lg:grid" />
        <div className="space-y-6">{service === "umzug" ? <MoveForm quote={quote} /> : <JunkForm quote={quote} />}</div>
      </div>

      <div className="order-1 lg:order-2 lg:col-span-7">
        <ServiceSwitch quote={quote} className="mb-6 lg:hidden" />
        <div className="lg:sticky lg:top-20">
          <div className="mx-auto max-w-[600px]">
            <LoadingBay eighths={fill} label={`Laderaum, zu ${fill} von 8 Teilen gefüllt`} />
          </div>
          <div className="h-1 bg-white/30" />

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SPEEDS.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={speed === s.id}
                onClick={() => setSpeed(s.id)}
                className={cn(
                  "rounded-md border-2 p-4 text-left transition-colors",
                  speed === s.id ? "border-white bg-white text-brand-navy" : "border-white/40 text-white hover:border-white",
                )}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold">{s.label}</span>
                  <span className={cn("text-sm", speed === s.id ? "text-brand-steel" : "text-white/80")}>{s.hint}</span>
                </span>
                <span className="qk-display mt-1 block text-4xl tabular-nums lg:text-5xl">{euro(price[s.id])}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {speed === "express" ? "Express" : "Standard"}: {euro(price[speed])}
          </p>
          <p className="mt-4 text-lg font-semibold">{headline}</p>
          <p className="mt-1 max-w-prose text-white/80">
            Endpreis auf Basis Ihrer Angaben. Nach Fotos oder einer Besichtigung bestätigen wir ihn als Festpreis.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href="#anfrage" className="qk-btn-action text-lg">
              Festpreis bestätigen lassen
            </a>
            <a
              href={chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="qk-btn border-2 border-white text-white hover:bg-white hover:text-brand-navy"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Per WhatsApp senden
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
