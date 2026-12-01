import { Search, X } from "lucide-react";
import { cn } from "../../utils/cn";

/** Pill search input with clear button. Controlled: value + onChange(string). */
export default function SearchField({ value, onChange, placeholder = "Search", className, ...rest }) {
  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-outline pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full h-12 pl-11 pr-10 rounded-xl bg-surface-container-lowest border border-outline-variant/70 shadow-card text-sm outline-none placeholder:text-outline transition-[border-color,box-shadow] focus:border-primary-container focus:ring-4 focus:ring-primary-container/15"
        {...rest}
      />
      {value && (
        <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-lg text-outline hover:bg-primary-fixed hover:text-primary">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
