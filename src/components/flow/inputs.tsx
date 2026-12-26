import { ReactNode } from "react";
import { Check } from "lucide-react";
import { Access, FLOORS } from "@/lib/quote";
import { cn } from "@/lib/utils";

const chip =
  "relative flex min-h-12 cursor-pointer select-none items-center justify-center gap-2 rounded-md border-2 border-brand-line px-3 py-2 text-center leading-tight transition-[transform,background-color,border-color,color] duration-150 hover:border-brand-navy active:scale-[0.96] has-[:checked]:border-brand-navy has-[:checked]:bg-brand-navy has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-orange";

export const Radio = ({
  name,
  checked,
  onChange,
  children,
  className,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  className?: string;
}) => (
  <label className={cn(chip, className)}>
    <input type="radio" name={name} className="sr-only" checked={checked} onChange={onChange} />
    {children}
  </label>
);

export const Toggle = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) => (
  <label className={cn(chip, "justify-start text-left")}>
    <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <span
      aria-hidden="true"
      className={cn("grid h-5 w-5 shrink-0 place-items-center rounded border-2", checked ? "border-white" : "border-brand-steel")}
    >
      {checked && <Check className="qk-tick h-3.5 w-3.5" strokeWidth={4} />}
    </span>
    {label}
  </label>
);

export const AccessPicker = ({
  id,
  question,
  value,
  onChange,
}: {
  id: string;
  question: string;
  value: Access;
  onChange: (value: Access) => void;
}) => (
  <fieldset>
    <legend className="mb-2 font-semibold">{question}</legend>
    <div className="grid grid-cols-6 gap-1.5">
      {FLOORS.map((name, i) => (
        <Radio key={name} name={`floor-${id}`} checked={value.floor === i} onChange={() => onChange({ ...value, floor: i })} className="px-0 font-bold">
          <span aria-hidden="true">{i === 0 ? "EG" : i}</span>
          <span className="sr-only">{name}</span>
        </Radio>
      ))}
    </div>
    <div className="mt-2 grid grid-cols-2 gap-2">
      <Toggle label="Aufzug" checked={value.elevator} onChange={(elevator) => onChange({ ...value, elevator })} />
      <Toggle label="Kein Parkplatz" checked={value.noParking} onChange={(noParking) => onChange({ ...value, noParking })} />
    </div>
  </fieldset>
);
