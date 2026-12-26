import { Check as CheckIcon, X } from "lucide-react";
import { euro, GROUND, JunkInput, MoveInput, quoteJunk, quoteMove } from "@/lib/quote";
import { PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/contact";

const move = (input: Partial<MoveInput>) =>
  quoteMove({ sizeId: "klein", km: 10, from: GROUND, to: GROUND, heavy: false, weekend: false, disposalM3: 0, ...input }).standard;
const junk = (input: Partial<JunkInput>) =>
  quoteJunk({ eighths: 2, zoneId: "dortmund", access: GROUND, electronics: false, dismantling: false, weekend: false, ...input }).standard;

const SERVICES = [
  {
    title: "Umzug",
    text: "Vom WG-Zimmer bis zum Haus. Unsere Träger laden, fahren und stellen alles dort ab, wo Sie es haben wollen.",
    examples: [
      { label: "WG-Zimmer, 5 km, beide im Erdgeschoss", price: move({ sizeId: "zimmer", km: 5 }) },
      { label: "2 Zimmer, 10 km, aus der 2. Etage ohne Aufzug", price: move({ from: { ...GROUND, floor: 2 } }) },
      { label: "4 Zimmer, 20 km, aus der 2. Etage ohne Aufzug", price: move({ sizeId: "mittel", km: 20, from: { ...GROUND, floor: 2 } }) },
    ],
  },
  {
    title: "Entrümpelung",
    text: "Keller, Wohnung, Büro oder Garten. Wir tragen raus, laden auf und entsorgen fachgerecht.",
    examples: [
      { label: "Ein paar Möbelstücke, ca. 2,5 m³", price: junk({ eighths: 1 }) },
      { label: "Kleiner Kellerraum, ca. 5 m³", price: junk({}) },
      { label: "Zimmer mit Keller, ca. 10 m³", price: junk({ eighths: 4 }) },
    ],
  },
];

const INCLUDED = ["Träger und Transporter", "Be- und Entladen", "Alle Kilometer und Sprit", "Bei Entrümpelung: Entsorgung"];
const EXTRA = ["Kartons und Einpacken", "Halteverbotszone", "Reinigung und Renovierung", "Farben, Chemikalien und andere Gefahrstoffe"];

const STEPS = [
  { title: "Preis ausrechnen", text: "Sie geben im Rechner an, was mitmuss. Der Preis steht sofort da." },
  { title: "Festpreis bekommen", text: "Sie schicken Fotos oder wir schauen kurz vorbei. Danach steht der Festpreis, bevor es losgeht." },
  { title: "Fertig", text: "Wir kommen zum vereinbarten Termin und erledigen den Rest." },
];

const FAQ = [
  { q: "Ist der Preis aus dem Rechner verbindlich?", a: "Er gilt für genau die Angaben, die Sie machen. Verbindlich wird er, sobald wir Fotos gesehen oder kurz vor Ort geschaut haben. Dann bekommen Sie den Festpreis, bevor Sie zusagen." },
  { q: "Wie schnell können Sie kommen?", a: "Oft noch am selben Tag, je nach Auslastung. Wählen Sie im Rechner Express, wenn es eilt." },
  { q: "Arbeiten Sie auch am Wochenende?", a: "Ja, samstags regulär und in eiligen Fällen auch sonntags. Der Aufpreis ist im Rechner schon drin, wenn Sie Wochenende ankreuzen." },
  { q: "Nehmen Sie Elektrogeräte mit?", a: "Ja, vom Kühlschrank bis zur Waschmaschine. Kreuzen Sie es im Rechner an, damit der Preis stimmt." },
  { q: "Was nehmen Sie nicht mit?", a: "Gefahrstoffe und Sondermüll, zum Beispiel Lacke, Chemikalien oder Asbest. Persönliche Dokumente legen Sie bitte vorher zur Seite." },
];

export const Services = () => (
  <section id="leistungen" className="py-16 lg:py-24">
    <div className="qk-wrap">
      <h2 className="qk-h2 max-w-3xl">Zwei Leistungen, ein Termin, wenn Sie wollen</h2>
      <p className="mt-4 max-w-prose text-lg text-brand-steel">
        Beim Umzug nehmen wir auf Wunsch gleich mit, was nicht mehr mit soll.
      </p>
      <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-16">
        {SERVICES.map((s) => (
          <div key={s.title}>
            <h3 className="qk-display text-2xl">{s.title}</h3>
            <p className="mt-3 max-w-prose">{s.text}</p>
            <table className="mt-6 w-full">
              <caption className="pb-2 text-left font-semibold">Preisbeispiele, Standard</caption>
              <tbody>
                {s.examples.map((e) => (
                  <tr key={e.label} className="border-t border-brand-line">
                    <th scope="row" className="py-3 pr-4 text-left font-normal">{e.label}</th>
                    <td className="qk-display whitespace-nowrap py-3 text-right text-xl tabular-nums">{euro(e.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const PriceContents = () => (
  <section className="bg-brand-fog py-16 lg:py-24">
    <div className="qk-wrap grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="qk-h2">Festpreis vor Start</h2>
        <p className="mt-4 max-w-prose text-lg text-brand-steel">
          Sie wissen vorher, was Sie bezahlen und was dafür passiert. Keine versteckten Kosten.
        </p>
      </div>
      <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
        <div>
          <h3 className="text-lg font-bold">Im Preis enthalten</h3>
          <ul className="mt-3 space-y-3">
            {INCLUDED.map((t) => (
              <li key={t} className="flex gap-3"><CheckIcon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold">Nicht enthalten</h3>
          <ul className="mt-3 space-y-3 text-brand-steel">
            {EXTRA.map((t) => (
              <li key={t} className="flex gap-3"><X className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export const Steps = () => (
  <section id="ablauf" className="py-16 lg:py-24">
    <div className="qk-wrap">
      <h2 className="qk-h2">Einfach. Schnell. Fertig.</h2>
      <ol className="mt-10 grid gap-10 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="border-t-4 border-brand-navy pt-5">
            <h3 className="qk-display text-xl">{i + 1}. {s.title}</h3>
            <p className="mt-2 max-w-prose">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Audiences = () => (
  <section className="bg-brand-navy text-white">
    <div className="qk-wrap grid lg:grid-cols-2">
      <div className="py-14 lg:py-20 lg:pr-14">
        <h2 className="qk-display text-2xl sm:text-3xl">Für Vermieter und Hausverwaltungen</h2>
        <p className="mt-4 max-w-prose text-white/85">
          Mieter weg, Wohnung noch voll? Schicken Sie uns Fotos und den Übergabetermin. Sie bekommen einen Festpreis und eine leere Wohnung.
        </p>
        <a
          href={whatsappUrl("Hallo QuickKlar, ich habe eine Wohnung, die geräumt werden muss. Übergabetermin: ")}
          target="_blank" rel="noopener noreferrer"
          className="qk-btn mt-6 border-2 border-white hover:bg-white hover:text-brand-navy"
        >
          Objekt per WhatsApp melden
        </a>
      </div>
      <div id="english" lang="en" className="border-t border-white/25 py-14 lg:border-l lg:border-t-0 lg:py-20 lg:pl-14">
        <h2 className="qk-display text-2xl sm:text-3xl">Moving in Dortmund? We speak English</h2>
        <p className="mt-4 max-w-prose text-white/85">
          Tell us what you are moving, from where to where, and when. You get a fixed price before we start. We also clear out furniture and basements.
        </p>
        <a
          href={whatsappUrl("Hi QuickKlar, I need help with a move. From / to / date: ")}
          target="_blank" rel="noopener noreferrer"
          className="qk-btn mt-6 border-2 border-white hover:bg-white hover:text-brand-navy"
        >
          Message us on WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export const Questions = () => (
  <section id="fragen" className="py-16 lg:py-24">
    <div className="qk-wrap grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="qk-h2">Häufige Fragen</h2>
        <p className="mt-4 text-brand-steel">Etwas anderes? Rufen Sie an:</p>
        <a href={PHONE_HREF} className="inline-flex min-h-11 items-center text-lg font-bold underline underline-offset-4">{PHONE_DISPLAY}</a>
      </div>
      <div className="border-b border-brand-line lg:col-span-8">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="group border-t border-brand-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-prose pb-5">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
