import { motion } from "framer-motion";
import { cn } from "../../../utils/cn";
import { helpfulnessOf, MIN_RATINGS } from "../../../pages/discussions/reactions";

/** How helpful people found something, from the like : dislike ratio. Bars grow in on mount. */
export default function HelpfulnessMeter({ item, className }) {
  const h = helpfulnessOf(item);
  const text =
    h.verdict === "unrated"
      ? h.total === 0 ? `Rate this to help others (needs ${MIN_RATINGS} ratings)` : `${h.needed} more ${h.needed === 1 ? "rating" : "ratings"} needed to classify`
      : `${h.percent}% found this helpful · ${h.total} ratings`;

  return (
    <div className={cn("space-y-1.5", className)} title="Helpful = 70% or more likes · Not helpful = 40% or less">
      <div className="flex h-2 overflow-hidden rounded-full bg-surface-container" role="img" aria-label={text}>
        {h.total > 0 && (
          <>
            <motion.div initial={{ width: 0 }} animate={{ width: `${h.percent}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className={cn("h-full", h.verdict === "unrated" ? "bg-outline" : "bg-gradient-to-r from-[#34d399] to-success")} />
            <motion.div initial={{ width: 0 }} animate={{ width: `${100 - h.percent}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className={cn("h-full", h.verdict === "unrated" ? "bg-outline-variant" : "bg-critical/70")} />
          </>
        )}
      </div>
      <p className="text-[11px] font-medium text-on-surface-variant">{text}</p>
    </div>
  );
}
