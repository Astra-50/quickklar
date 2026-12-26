import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getConsent, loadAds, setConsent } from "@/lib/consent";

export const OPEN_CONSENT = "qk-open-consent";

export const ConsentBanner = () => {
  const [open, setOpen] = useState(() => getConsent() === null && import.meta.env.VITE_PREVIEW !== "1");

  useEffect(() => {
    if (getConsent() === "yes") loadAds();
    const show = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT, show);
    return () => window.removeEventListener(OPEN_CONSENT, show);
  }, []);

  if (!open) return null;

  const choose = (choice: "yes" | "no") => {
    const revoked = choice === "no" && Boolean(window.gtag);
    setConsent(choice);
    setOpen(false);
    if (revoked) window.location.reload();
  };

  return (
    <div role="region" aria-label="Cookie-Einstellungen" className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-brand-navy bg-white p-4 sm:inset-x-auto sm:bottom-4 sm:left-4 sm:max-w-md sm:rounded-md sm:border-2">
      <p>
        Dürfen wir mit Google Ads messen, ob unsere Anzeigen funktionieren? Dafür setzt Google Cookies.{" "}
        <Link to="/datenschutz" className="underline">Mehr dazu</Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => choose("no")} className="qk-btn-line">Nein</button>
        <button type="button" onClick={() => choose("yes")} className="qk-btn-line">Ja, erlauben</button>
      </div>
    </div>
  );
};
