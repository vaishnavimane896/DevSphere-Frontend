import { motion } from "framer-motion";
import { cn } from "../../utils/cn";
import { useCountUp } from "../../lib/useCountUp";

// Gradient tile + matching accent per tone. Admin tone names (success/info/warning/critical) are accepted too.
const TONES = {
  primary: { tile: "from-[#6d5cf5] to-[#4338ca]", glow: "bg-primary-container/15", bar: "from-primary-container to-accent" },
  sky: { tile: "from-[#38bdf8] to-[#3558d6]", glow: "bg-secondary-container/25", bar: "from-secondary-container to-tertiary-container" },
  mint: { tile: "from-[#34d399] to-[#0b8a6a]", glow: "bg-success/10", bar: "from-[#34d399] to-[#0b8a6a]" },
  amber: { tile: "from-[#fbbf24] to-[#ef7a2b]", glow: "bg-warning/10", bar: "from-[#fbbf24] to-[#ef7a2b]" },
  rose: { tile: "from-[#fb7185] to-[#be123c]", glow: "bg-critical/10", bar: "from-[#fb7185] to-[#be123c]" },
};
const ALIAS = { success: "mint", info: "sky", warning: "amber", critical: "rose" };

/**
 * Stat tile: gradient icon, big number, label, optional chip (`hint`) and footnote (`note`).
 * A numeric `value` counts up; strings render as-is.
 */
export default function StatCard({ icon: Icon, tone = "primary", label, value, suffix = "", hint, note, index = 0, className }) {
  const t = TONES[ALIAS[tone] ?? tone] ?? TONES.primary;
  const numeric = typeof value === "number";
  const counted = useCountUp(numeric ? value : 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={cn("group relative overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-5 shadow-card transition-shadow duration-300 hover:shadow-lg", className)}
    >
      <span aria-hidden className={cn("absolute -right-6 -top-8 h-28 w-28 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-150", t.glow)} />
      <Icon aria-hidden className="pointer-events-none absolute -bottom-4 -right-3 h-24 w-24 text-on-surface/[0.04] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" strokeWidth={1.4} />

      <div className="relative flex items-start justify-between gap-3">
        <span className={cn("grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6", t.tile)}>
          <Icon className="h-5 w-5" />
        </span>
        {hint && <span className="rounded-full bg-primary-fixed px-2.5 py-1 text-[11px] font-bold text-primary">{hint}</span>}
      </div>

      <p className="relative mt-5 font-display text-[2rem] font-extrabold leading-none tabular-nums tracking-tight">{numeric ? counted : value}{suffix}</p>
      <p className="relative mt-2 text-[13px] font-medium text-on-surface-variant">{label}</p>
      {note && <p className="relative mt-1 text-[11px] text-outline">{note}</p>}

      <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100", t.bar)} />
    </motion.div>
  );
}
