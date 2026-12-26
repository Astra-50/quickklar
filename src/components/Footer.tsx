import { Link } from "react-router-dom";
import logo from "@/assets/brand/quickklar-horizontal-on-navy.svg";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/contact";
import { OPEN_CONSENT } from "./ConsentBanner";

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export const Footer = () => (
  <footer className="bg-brand-navy pb-24 pt-14 text-white lg:pb-10">
    <div className="qk-wrap">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <img src={logo} alt="QuickKlar" width={605} height={100} loading="lazy" className="h-8 w-auto" />
          <p className="mt-4 max-w-xs text-white/85">Umzug und Entrümpelung in Dortmund und Umgebung.</p>
        </div>
        <div>
          <h2 className="font-bold">Kontakt</h2>
          <ul className="mt-2">
            <li><a href={PHONE_HREF} className={link}>{PHONE_DISPLAY}</a></li>
            <li><a href={whatsappUrl("Hallo QuickKlar, ")} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="font-bold">Erreichbar</h2>
          <p className="mt-4 text-white/85">Montag bis Freitag, 7 bis 19 Uhr<br />Samstag, 8 bis 16 Uhr<br />Express auch sonntags</p>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 border-t border-white/25 pt-4 text-sm">
        <span className="mr-auto">© {new Date().getFullYear()} QuickKlar</span>
        <Link to="/impressum" className={link}>Impressum</Link>
        <Link to="/datenschutz" className={link}>Datenschutz</Link>
        <Link to="/agb" className={link}>AGB</Link>
        <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT))} className={link}>Cookies</button>
      </div>
    </div>
  </footer>
);
