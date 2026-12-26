import { ReactNode, useId } from "react";
import { Access, FLOORS } from "@/lib/quote";

export const Check = ({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) => (
  <label className="flex min-h-11 cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="h-5 w-5 shrink-0 accent-brand-navy"
    />
    {label}
  </label>
);

export const Select = ({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  children: ReactNode;
}) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="qk-field">
        {children}
      </select>
    </div>
  );
};

export const AccessFields = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Access;
  onChange: (value: Access) => void;
}) => (
  <div>
    <Select label={label} value={value.floor} onChange={(v) => onChange({ ...value, floor: Number(v) })}>
      {FLOORS.map((name, i) => (
        <option key={name} value={i}>
          {name}
        </option>
      ))}
    </Select>
    <div className="mt-1">
      <Check label="Aufzug vorhanden" checked={value.elevator} onChange={(elevator) => onChange({ ...value, elevator })} />
      <Check label="Kein Parkplatz" checked={value.noParking} onChange={(noParking) => onChange({ ...value, noParking })} />
    </div>
  </div>
);
