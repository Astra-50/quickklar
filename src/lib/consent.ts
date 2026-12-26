/** Google Ads wird erst nach ausdrücklicher Zustimmung geladen. */
const KEY = "qk-consent";
const ADS_ID = "AW-339757967";

type Choice = "yes" | "no";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const getConsent = (): Choice | null => {
  try {
    return localStorage.getItem(KEY) as Choice | null;
  } catch {
    return null;
  }
};

export const setConsent = (choice: Choice) => {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Ohne Speicher gilt die Wahl nur für diesen Besuch.
  }
  if (choice === "yes") loadAds();
};

export const loadAds = () => {
  if (window.gtag || import.meta.env.VITE_PREVIEW === "1") return;
  window.dataLayer = [];
  window.gtag = function gtag() {
    // gtag.js erwartet das arguments-Objekt, kein Array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", ADS_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`;
  document.head.append(script);
};

export const trackLead = () => window.gtag?.("event", "generate_lead");
