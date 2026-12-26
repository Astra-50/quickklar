import { CSSProperties, useEffect, useRef, useState } from "react";
import { MessageCircle, Pause, Play } from "lucide-react";
import { whatsappUrl } from "@/lib/contact";
import { decimal, getMoveSize, JUNK_M3_PER_EIGHTH, JUNK_ZONES, Service } from "@/lib/quote";
import { cn } from "@/lib/utils";
import { Quote, Speed } from "../quote/useQuote";
import { StreetScene } from "../scene/StreetScene";
import { Odometer } from "./Odometer";
import { EMPTY_FORM, RequestStep, Status } from "./RequestStep";
import { Question, STEPS } from "./steps";

const SERVICES: { id: Service; label: string }[] = [
  { id: "umzug", label: "Umzug" },
  { id: "entruempelung", label: "Entrümpelung" },
];
const SPEEDS: { id: Speed; label: string; hint: string }[] = [
  { id: "standard", label: "Standard", hint: "Termin nach Absprache" },
  { id: "express", label: "Express", hint: "Kurzfristig" },
];

const useReducedMotion = () => {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
};

export const Stage = ({ quote }: { quote: Quote }) => {
  const { service, setService, speed, setSpeed, move, junk, price, headline, summary, fill } = quote;
  const [index, setIndex] = useState(0);
  const [back, setBack] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState(EMPTY_FORM);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const still = reduced || paused;
  const anchor = useRef<HTMLDivElement>(null);
  /** Bühne nach oben holen, damit Wagen und Formular gleichzeitig zu sehen sind. */
  const showStage = () => anchor.current?.scrollIntoView({ block: "start" });
  useEffect(() => {
    if (status === "sent") showStage();
  }, [status]);

  const steps = STEPS[service];
  const step = steps[Math.min(index, steps.length - 1)];
  const next = steps[index + 1];
  const isMove = service === "umzug";
  const size = getMoveSize(move.sizeId);
  const zone = JUNK_ZONES.find((z) => z.id === junk.zoneId) ?? JUNK_ZONES[0];
  const chatUrl = whatsappUrl(`Hallo QuickKlar,\n\n${summary.join("\n")}\n\nBitte bestätigen Sie mir den Festpreis.`);

  const goTo = (i: number) => {
    // Während des Sendens bleibt das Formular stehen.
    if (status === "sending") return;
    setBack(i < index);
    setIndex(i);
    setStatus("idle");
    if (steps[i].id === "anfrage") showStage();
  };

  const chooseService = (id: Service) => {
    if (id === service || status === "sending") return;
    setService(id);
    setIndex(0);
    setBack(false);
    setStatus("idle");
  };

  const label = isMove
    ? `Zeichnung Ihres Umzugs: ${size.label} in Etage ${move.from.floor}, ${move.km} km bis zur neuen Adresse.`
    : `Zeichnung Ihrer Entrümpelung: ca. ${decimal(junk.eighths * JUNK_M3_PER_EIGHTH)} Kubikmeter, der Transporter ist zu ${junk.eighths} von 8 Teilen gefüllt.`;

  return (
    <section id="rechner" className="bg-brand-fog">
      <div className="qk-wrap flex flex-col gap-x-8 pb-1 pt-4 lg:flex-row lg:items-center lg:justify-between lg:pt-3">
        <h1 className="qk-display shrink-0 text-[2rem] sm:text-5xl">Erst ansehen, dann anpacken</h1>
        <p className="mt-2 max-w-xl lg:mt-0">
          Umzug und Entrümpelung in Dortmund und Umgebung. Jede Angabe passiert sofort auf der Straße, der Preis rechnet mit.
        </p>
      </div>

      <div ref={anchor} />
      <div className="qk-stage sticky top-16 z-20 bg-brand-fog">
        <StreetScene
          phase={status === "sent" ? "done" : step.phase}
          junk={!isMove}
          fill={isMove ? size.fill : fill}
          crew={isMove ? size.crew : 2}
          from={isMove ? move.from : junk.access}
          to={move.to}
          km={move.km}
          place={zone.label.split(",")[0]}
          heavy={move.heavy}
          weekend={isMove ? move.weekend : junk.weekend}
          express={speed === "express"}
          disposalM3={move.disposalM3}
          electronics={junk.electronics}
          dismantling={junk.dismantling}
          still={still}
          label={label}
        />
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border-2 border-brand-navy bg-white transition-transform active:scale-90"
            aria-label={paused ? "Animation starten" : "Animation anhalten"}
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
        )}
        <div className="absolute left-3 top-3 rounded-md border-2 border-brand-navy bg-white px-3 py-1.5 lg:hidden" aria-hidden="true">
          <span className="block text-xs text-brand-steel">{speed === "express" ? "Express" : "Standard"}</span>
          <span className="qk-display text-2xl">
            <Odometer value={price[speed]} />
          </span>
        </div>
      </div>

      <div className="border-t-4 border-brand-navy bg-white">
        <div className="qk-wrap py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-8">
            <div role="group" aria-label="Leistung" className="relative grid shrink-0 grid-cols-2 rounded-md bg-brand-fog p-1">
              <span aria-hidden="true" className="qk-switch" data-right={!isMove} />
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={service === s.id}
                  onClick={() => chooseService(s.id)}
                  className={cn("relative min-h-11 rounded px-5 font-semibold transition-colors duration-200", service === s.id && "text-white")}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <ol className="relative flex grow" aria-label="Schritte">
              {steps.map((s, i) => (
                <li key={s.id} className="flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === index ? "step" : undefined}
                    className={cn(
                      "min-h-11 w-full border-b-4 px-1 pb-1 text-sm transition-colors duration-300 sm:text-base",
                      i <= index ? "border-brand-navy font-semibold" : "border-brand-line text-brand-steel",
                    )}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
              {/* kleiner Wagen, der am aktuellen Schritt parkt */}
              <li
                aria-hidden="true"
                className="qk-marker pointer-events-none absolute -bottom-[3px] left-0 flex justify-center"
                style={{ width: `${100 / steps.length}%`, "--at": `${index * 100}%` } as CSSProperties}
              >
                <svg viewBox="0 0 40 22" className="h-5 w-9 translate-y-1">
                  <rect width="25" height="15" rx="2" fill="#0B2545" />
                  <path d="M27 4h7l5 7v4H27z" fill="#0B2545" />
                  <circle cx="8" cy="17" r="4" fill="#0B2545" stroke="#fff" strokeWidth="1.5" />
                  <circle cx="31" cy="17" r="4" fill="#0B2545" stroke="#fff" strokeWidth="1.5" />
                </svg>
              </li>
            </ol>
          </div>

          <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-10">
            <div className="min-h-[10rem] overflow-x-clip px-0.5 py-1">
              <div key={`${service}-${step.id}`} className="qk-step" data-back={back}>
                {step.id === "anfrage" ? (
                  <RequestStep quote={quote} status={status} setStatus={setStatus} form={form} setForm={setForm} />
                ) : (
                  <Question step={step.id} quote={quote} />
                )}
              </div>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-2">
                {SPEEDS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={speed === s.id}
                    onClick={() => setSpeed(s.id)}
                    className={cn(
                      "rounded-md border-2 p-3 text-left transition-[transform,background-color,border-color,color] duration-200 active:scale-[0.97]",
                      speed === s.id ? "border-brand-navy bg-brand-navy text-white" : "border-brand-line hover:border-brand-navy",
                    )}
                  >
                    <span className="block font-semibold">{s.label}</span>
                    <span className={cn("block text-xs", speed === s.id ? "text-white/80" : "text-brand-steel")}>{s.hint}</span>
                    <span className="qk-display mt-1.5 block text-[1.75rem] sm:text-4xl">
                      <Odometer value={price[s.id]} />
                    </span>
                  </button>
                ))}
              </div>
              <p className="sr-only" aria-live="polite">
                {speed === "express" ? "Express" : "Standard"}: {price[speed]} Euro
              </p>
              {status !== "sent" && (
                <div className="mt-3 flex gap-2">
                  {next ? (
                    <button type="button" onClick={() => goTo(index + 1)} className="qk-btn-action grow">
                      Weiter: {next.label}
                    </button>
                  ) : (
                    <button type="submit" form="anfrage-formular" disabled={status === "sending"} className="qk-btn-action grow disabled:opacity-60">
                      {status === "sending" ? "Wird gesendet" : "Anfrage senden"}
                    </button>
                  )}
                  <a href={chatUrl} target="_blank" rel="noopener noreferrer" aria-label="Angaben per WhatsApp senden" className="qk-btn-line px-4">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              )}
              <p className="mt-2 text-sm leading-snug">
                <span className="font-semibold">{headline}.</span>{" "}
                <span className="text-brand-steel">Endpreis auf Basis Ihrer Angaben, Festpreis nach Fotos oder Besichtigung.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
