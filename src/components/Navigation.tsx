import { Phone } from "lucide-react";
import logo from "@/assets/brand/quickklar-horizontal-on-navy.svg";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";

const LINKS = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#ablauf", label: "Ablauf" },
  { href: "#fragen", label: "Fragen" },
  { href: "#english", label: "English", lang: "en" },
];

export const Navigation = () => (
  <header className="sticky top-0 z-40 bg-brand-navy text-white">
    <nav aria-label="Hauptmenü" className="qk-wrap flex h-16 items-center justify-between gap-6">
      <a href="#rechner" className="shrink-0">
        <img src={logo} alt="QuickKlar" width={605} height={100} className="h-6 w-auto sm:h-7" />
      </a>
      <div className="flex items-center gap-7">
        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} lang={l.lang} className="inline-flex min-h-11 items-center underline-offset-8 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={PHONE_HREF} aria-label={`Anrufen: ${PHONE_DISPLAY}`} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-semibold">
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span className="hidden min-[400px]:inline">{PHONE_DISPLAY}</span>
        </a>
      </div>
    </nav>
  </header>
);
