import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/contact";
import { trackLead } from "@/lib/consent";
import { Quote } from "../quote/useQuote";

const PREVIEW = import.meta.env.VITE_PREVIEW === "1";
export const EMPTY_FORM = { name: "", phone: "", location: "", date: "", note: "" };

export type Status = "idle" | "sending" | "sent" | "failed";

interface Props {
  quote: Quote;
  status: Status;
  setStatus: (status: Status) => void;
  /** Liegt beim Rechner, damit Eingaben beim Zurückblättern stehen bleiben. */
  form: typeof EMPTY_FORM;
  setForm: (form: typeof EMPTY_FORM) => void;
}

export const RequestStep = ({ quote, status, setStatus, form, setForm }: Props) => {
  const [chatUrl, setChatUrl] = useState("");

  const set = (key: keyof typeof EMPTY_FORM) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value });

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
    setForm(EMPTY_FORM);
    trackLead();
    const { error } = await supabase.functions.invoke("send-lead-notification", {
      body: { ...lead, created_at: new Date().toISOString() },
    });
    if (error) console.error("Benachrichtigung fehlgeschlagen:", error);
  };

  if (status === "sent")
    return (
      <div role="status">
        <p className="qk-display text-2xl sm:text-3xl">{PREVIEW ? "Vorschau: nichts gesendet" : "Fertig. Ihre Anfrage ist da"}</p>
        <p className="mt-3 max-w-prose">
          {PREVIEW
            ? "Auf der echten Website landet die Anfrage jetzt in der Datenbank und per E-Mail bei QuickKlar."
            : "Wir prüfen Ihre Angaben und melden uns mit dem Festpreis. Mit ein paar Fotos per WhatsApp geht es am schnellsten."}
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="qk-btn-action">
            Fotos per WhatsApp schicken
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="qk-btn-line">
            Weitere Anfrage stellen
          </button>
        </div>
      </div>
    );

  return (
    <form id="anfrage-formular" onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      <p className="font-semibold sm:col-span-2">Wohin sollen wir den Festpreis schicken?</p>
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold">Name</label>
        <input id="name" className="qk-field" autoComplete="name" required maxLength={100} value={form.name} onChange={set("name")} />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-semibold">Telefon oder WhatsApp</label>
        <input
          id="phone" type="tel" className="qk-field" autoComplete="tel" required maxLength={50}
          pattern="[+]?[0-9 \-\(\)]{6,}" title="Bitte nur Ziffern, Leerzeichen und +"
          value={form.phone} onChange={set("phone")}
        />
      </div>
      <div>
        <label htmlFor="location" className="mb-1 block text-sm font-semibold">
          {quote.service === "umzug" ? "Von wo nach wo?" : "Ort oder Stadtteil"}
        </label>
        <input
          id="location" className="qk-field" required maxLength={200} value={form.location} onChange={set("location")}
          placeholder={quote.service === "umzug" ? "Hörde nach Bochum" : "Dortmund-Hörde"}
        />
      </div>
      <div>
        <label htmlFor="date" className="mb-1 block text-sm font-semibold">Wunschtermin (optional)</label>
        <input id="date" type="date" className="qk-field" value={form.date} onChange={set("date")} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="note" className="mb-1 block text-sm font-semibold">Was sollten wir wissen? (optional)</label>
        <textarea id="note" rows={2} maxLength={500} className="qk-field h-auto py-2" value={form.note} onChange={set("note")} />
      </div>
      {status === "failed" && (
        <p role="alert" className="rounded-md border-2 border-destructive p-4 sm:col-span-2">
          Die Anfrage konnte nicht gespeichert werden. Senden Sie sie stattdessen{" "}
          <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">per WhatsApp</a>{" "}
          oder rufen Sie an: <a href={PHONE_HREF} className="font-semibold underline">{PHONE_DISPLAY}</a>.
        </p>
      )}
      <p className="text-sm text-brand-steel sm:col-span-2">
        Kostenlos und unverbindlich. Ihre Angaben schicken wir gleich mit und nutzen sie nur für Ihr Angebot, siehe{" "}
        <Link to="/datenschutz" className="underline">Datenschutzerklärung</Link>. Lieber per E-Mail? {EMAIL}
      </p>
    </form>
  );
};
