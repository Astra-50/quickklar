import { euro } from "@/lib/quote";

const DIGITS = "0123456789".split("");

/** Preis, dessen Ziffern wie ein Zählwerk auf den neuen Wert laufen. */
export const Odometer = ({ value }: { value: number }) => {
  const text = euro(value);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex whitespace-pre leading-none tabular-nums">
        {[...text].map((ch, i) => {
          // Von rechts gezählt, damit Einer beim Sprung auf vier Stellen Einer bleiben.
          const key = text.length - i;
          if (!/\d/.test(ch)) return <span key={key}>{ch}</span>;
          return (
            <span key={key} className="qk-digit">
              <span style={{ transform: `translateY(-${ch}em)` }}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
};
