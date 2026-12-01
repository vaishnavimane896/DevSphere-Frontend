import { motion } from "framer-motion";
import { Crown, Flame, TrendingUp } from "lucide-react";
import Avatar from "../../ui/Avatar";
import { cn } from "../../../utils/cn";
import { useCountUp } from "../../../lib/useCountUp";

const ORDER = { 1: "order-2", 2: "order-1", 3: "order-3" };
const BLOCK = {
  1: { h: "h-20", cls: "bg-brand text-on-primary shadow-glow" },
  2: { h: "h-14", cls: "bg-primary-fixed text-primary" },
  3: { h: "h-10", cls: "bg-warning-container text-bronze" },
};
const BADGE = { 1: "bg-gold text-white", 2: "bg-silver text-white", 3: "bg-bronze text-white" };

function Place({ row, delay, checked, disabled, onToggle }) {
  const points = useCountUp(row.points);
  const first = row.rank === 1;
  const block = BLOCK[row.rank];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 17, delay }}
      className={cn("flex flex-1 flex-col justify-end", ORDER[row.rank])}
    >
      <div className={cn("relative rounded-xl border bg-surface-container-lowest px-3 pb-4 pt-4 text-center transition-shadow hover:shadow-lg", first ? "border-primary-container/50 shadow-lg" : "border-outline-variant/60 shadow-card", row.isMe && "ring-2 ring-primary-container/40")}>
        <input type="checkbox" checked={checked} disabled={disabled} onChange={() => onToggle(row.userId)} aria-label={`Select ${row.name} to compare`} className="absolute top-3 right-3 h-4 w-4 accent-[var(--color-primary-container)] disabled:opacity-30" />
        {first && <Crown className="absolute left-1/2 -top-[4.6rem] h-9 w-9 -translate-x-1/2 text-gold drop-shadow animate-float" fill="currentColor" />}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ top: first ? "-2.75rem" : "-2rem" }}>
          <div className="relative">
            <Avatar name={row.name} src={row.avatar} size={first ? "xl" : "lg"} ring className={first ? "ring-4 ring-primary-container/30" : ""} />
            <span className={cn("absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full text-xs font-extrabold ring-2 ring-surface-container-lowest", BADGE[row.rank])}>{row.rank}</span>
          </div>
        </div>
        <div className={first ? "pt-14" : "pt-10"}>
          <p className="truncate font-display font-extrabold">{row.name}{row.isMe && <span className="text-xs font-semibold text-primary"> (you)</span>}</p>
          {row.username && <p className="truncate text-xs text-outline">@{row.username}</p>}
          <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums">{points}<span className="ml-1 text-xs font-semibold text-on-surface-variant">pts</span></p>
          <p className="mt-1 inline-flex items-center gap-2 text-xs text-on-surface-variant">
            <span className="inline-flex items-center gap-1"><TrendingUp className="h-3 w-3 text-success" />{row.solved} solved</span>
            {row.streak > 0 && <span className="inline-flex items-center gap-0.5 text-warning"><Flame className="h-3 w-3" />{row.streak}</span>}
          </p>
        </div>
      </div>
      <motion.div
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.6, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ originY: 1 }}
        className={cn("mt-2 grid place-items-center rounded-xl font-display text-3xl font-extrabold", block.h, block.cls)}
      >
        {row.rank}
      </motion.div>
    </motion.div>
  );
}

/** Top three on a podium. With fewer than three developers it shows the ones that exist. */
export default function Podium({ rows, selected = [], onToggle = () => {} }) {
  if (!rows.length) return null;
  return (
    <div className="flex items-end gap-3 pt-20 sm:gap-4">
      {rows.slice(0, 3).map((row, i) => (
        <Place key={row.userId} row={row} delay={i * 0.1} checked={selected.includes(row.userId)} disabled={!selected.includes(row.userId) && selected.length >= 2} onToggle={onToggle} />
      ))}
    </div>
  );
}
