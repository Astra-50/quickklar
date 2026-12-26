import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/contact";
import { trackLead } from "@/lib/consent";
import { Quote } from "./useQuote";

const PREVIEW = import.meta.env.VITE_PREVIEW === "1";
const EMPTY = { name: "", phone: "", location: "", date: "", note: "" };

type Status = "idle" | "sending" | "sent" | "failed";

export const RequestForm = ({ quote }: { quote: Quote }) => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [chatUrl, setChatUrl] = useState("");

  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const details = [
      ...quote.summary,
      form.date && `Wunschtermin: ${new Date(`${form.date}T12:00`).toLocaleDateString("de-DE")}`,
      form.note.trim() && `Nachricht: ${form.note.trim()}`,
    ].filter(Boolean);
    const lead = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      service: quote.service === "umzug" ? "umzug" : "entrümpelung",
      message: details.join("\n"),
      source: "contact_form",
    };
    setChatUrl(whatsappUrl(`Hallo QuickKlar,\n\nName: ${lead.name}\nOrt: ${lead.location}\n${lead.message}`));

    if (PREVIEW) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const { error } = await supabase.from("leads").insert(lead);
      if (error) throw error;
    } catch (error) {
      console.error("Lead konnte nicht gespeichert werden:", error);
      setStatus("failed");
      return;
    }
    setStatus("sent");
    setForm(EMPTY);
    trackLead();
    const { error } = await supabase.functions.invoke("send-lead-notification", {
      body: { ...lead, created_at: new Date().toISOString() },
    });
    if (error) console.error("Benachrichtigung fehlgeschlagen:", error);
  };

  return (
    <section id="anfrage" className="bg-brand-fog py-16 lg:py-24">
      <div className="qk-wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="qk-h2">Festpreis bestätigen lassen</h2>
          <p className="mt-4 max-w-prose text-lg text-brand-steel">
            Kostenlos und unverbindlich. Ihre Angaben aus dem Rechner schicken wir gleich mit.
          </p>
          <ul className="mt-6 divide-y divide-brand-line border-y border-brand-line">
            {quote.summary.map((line) => (
              <li key={line} className="py-2.5 last:font-bold">
                {line}
              </li>
            ))}
          </ul>
          <a href="#rechner" className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            Angaben ändern
          </a>
        </div>

        <div className="lg:col-span-7">
          {status === "sent" ? (
            <div role="status" className="rounded-md bg-white p-6 sm:p-8">
              <p className="qk-display text-2xl">{PREVIEW ? "Vorschau: nichts gesendet" : "Ihre Anfrage ist da"}</p>
              <p className="mt-3 max-w-prose">
                {PREVIEW
                  ? "Auf der echten Website landet die Anfrage jetzt in der Datenbank und per E-Mail bei QuickKlar."
                  : "Wir prüfen Ihre Angaben und melden uns mit dem Festpreis. Mit ein paar Fotos per WhatsApp geht es am schnellsten."}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="qk-btn-action">
                  Fotos per WhatsApp schicken
                </a>
                <button type="button" onClick={() => setStatus("idle")} className="qk-btn-line">
                  Weitere Anfrage stellen
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 rounded-md bg-white p-4 sm:grid-cols-2 sm:p-8">
              <div>
                <label htmlFor="name" className="mb-1.5 block font-semibold">Name</label>
                <input id="name" className="qk-field" autoComplete="name" required maxLength={100} value={form.name} onChange={set("name")} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block font-semibold">Telefon oder WhatsApp</label>
                <input
                  id="phone" type="tel" className="qk-field" autoComplete="tel" required maxLength={50}
                  pattern="[+]?[0-9 \-\(\)]{6,}" title="Bitte nur Ziffern, Leerzeichen und +"
                  value={form.phone} onChange={set("phone")}
                />
              </div>
              <div>
                <label htmlFor="location" className="mb-1.5 block font-semibold">
                  {quote.service === "umzug" ? "Von wo nach wo?" : "Ort oder Stadtteil"}
                </label>
                <input
                  id="location" className="qk-field" required maxLength={200} value={form.location} onChange={set("location")}
                  placeholder={quote.service === "umzug" ? "Hörde nach Bochum" : "Dortmund-Hörde"}
                />
              </div>
              <div>
                <label htmlFor="date" className="mb-1.5 block font-semibold">Wunschtermin (optional)</label>
                <input id="date" type="date" className="qk-field" value={form.date} onChange={set("date")} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="note" className="mb-1.5 block font-semibold">Was sollten wir wissen? (optional)</label>
                <textarea id="note" rows={3} maxLength={500} className="qk-field h-auto py-3" value={form.note} onChange={set("note")} />
              </div>
              {status === "failed" && (
                <p role="alert" className="rounded-md border-2 border-destructive p-4 sm:col-span-2">
                  Die Anfrage konnte nicht gespeichert werden. Senden Sie sie stattdessen{" "}
                  <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">per WhatsApp</a>{" "}
                  oder rufen Sie an: <a href={PHONE_HREF} className="font-semibold underline">{PHONE_DISPLAY}</a>.
                </p>
              )}
              <div className="sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="qk-btn-action w-full text-lg disabled:opacity-60 sm:w-auto">
                  {status === "sending" ? "Wird gesendet" : "Anfrage senden"}
                </button>
                <p className="mt-4 text-sm text-brand-steel">
                  Wir nutzen Ihre Daten nur für Ihr Angebot. Mehr dazu in der{" "}
                  <Link to="/datenschutz" className="underline">Datenschutzerklärung</Link>. Lieber per E-Mail? {EMAIL}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
