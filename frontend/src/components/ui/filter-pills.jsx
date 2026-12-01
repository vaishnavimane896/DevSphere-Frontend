import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

/**
 * Pill group with a sliding active indicator.
 * options: [{ id, label, icon?: LucideIcon, count?: number }]
 */
export default function FilterPills({ options, value, onChange, label = "Filter", className }) {
  const group = useId();
  return (
    <div role="group" aria-label={label} className={cn("flex items-center gap-2 overflow-x-auto py-1 -mx-1 px-1", className)}>
      {options.map((opt) => {
        const active = value === opt.id;
        const Icon = opt.icon;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              "relative shrink-0 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors",
              active ? "text-on-primary" : "bg-surface-container-lowest text-on-surface-variant border border-outline-variant/60 shadow-xs hover:text-primary hover:border-primary-container/40"
            )}
          >
            {active && (
              <motion.span layoutId={`pill-${group}`} className="absolute inset-0 rounded-full bg-brand shadow-glow" transition={{ type: "spring", stiffness: 480, damping: 36 }} />
            )}
            <span className="relative inline-flex items-center gap-2">
              {Icon && <Icon className="w-4 h-4" />}
              {opt.label}
              {opt.count != null && <span className={cn("text-[11px] tabular-nums", active ? "text-white/80" : "text-outline")}>{opt.count}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
