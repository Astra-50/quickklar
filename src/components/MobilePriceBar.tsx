import { useEffect, useState } from "react";
import { euro } from "@/lib/quote";
import { Quote } from "./quote/useQuote";

/** Hält den Preis auf dem Handy sichtbar, solange der Rechner im Bild ist. */
export const MobilePriceBar = ({ quote }: { quote: Quote }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById("rechner-formular");
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "-40% 0px -20% 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-white/25 bg-brand-navy px-4 py-3 text-white lg:hidden">
      <div>
        <p className="text-sm text-white/80">{quote.speed === "express" ? "Express" : "Standard"}</p>
        <p className="qk-display text-2xl tabular-nums">{euro(quote.price[quote.speed])}</p>
      </div>
      <a href="#anfrage" className="qk-btn-action">Weiter zur Anfrage</a>
    </div>
  );
};
