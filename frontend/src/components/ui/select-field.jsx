import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";

/** Styled native select with a leading icon. options: string[] or [{ value, label }]. */
export default function SelectField({ icon: Icon, value, onChange, options, allLabel, label, className }) {
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  return (
    <label className={cn("relative flex items-center", className)}>
      {Icon && <Icon className="pointer-events-none absolute left-3.5 w-4 h-4 text-primary" />}
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn("h-12 w-full appearance-none rounded-xl bg-surface-container-lowest border border-outline-variant/70 shadow-card pr-9 text-[13px] font-semibold text-on-surface outline-none transition-[border-color,box-shadow] focus:border-primary-container focus:ring-4 focus:ring-primary-container/15", Icon ? "pl-10" : "pl-4")}
      >
        {allLabel != null && <option value="">{allLabel}</option>}
        {items.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 w-4 h-4 text-outline" />
    </label>
  );
}
