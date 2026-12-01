import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import Avatar from "../../ui/Avatar";
import { cn } from "../../../utils/cn";

const GRID = "grid grid-cols-[1.75rem_minmax(0,1fr)_3.5rem] sm:grid-cols-[1.75rem_minmax(0,1fr)_4rem_4rem_4.5rem] items-center gap-x-3";

/**
 * Rows from rank 4 down (the podium shows the top three).
 * Only four columns: who, solved, streak, points. Tick a row to compare it.
 */
export default function LeaderboardTable({ rows, selected, onToggle }) {
  if (!rows.length) return null;
  const full = selected.length >= 2;
  return (
    <div className="rounded-xl border border-outline-variant/70 bg-surface-container-lowest overflow-hidden">
      <div className={cn(GRID, "px-4 py-2.5 text-[11px] font-medium uppercase tracking-wide text-outline bg-surface-container-low border-b border-outline-variant/60")}>
        <span>#</span><span>Developer</span>
        <span className="hidden sm:block text-right">Solved</span>
        <span className="hidden sm:block text-right">Streak</span>
        <span className="text-right">Points</span>
      </div>
      <ul className="divide-y divide-outline-variant/50">
        {rows.map((row, i) => {
          const checked = selected.includes(row.userId);
          return (
            <motion.li
              key={row.userId}
              layout
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i, 12) * 0.03 }}
              className={cn(GRID, "px-4 py-3 text-sm", row.isMe && "bg-primary-container/5", checked && "bg-primary-container/10")}
            >
              <span className="text-on-surface-variant tabular-nums">{row.rank}</span>
              <label className="flex items-center gap-3 min-w-0 cursor-pointer">
                <input type="checkbox" checked={checked} disabled={!checked && full} onChange={() => onToggle(row.userId)} aria-label={`Select ${row.name} to compare`} className="w-4 h-4 shrink-0 accent-[var(--color-primary-container)] disabled:opacity-30" />
                <Avatar name={row.name} src={row.avatar} size="sm" />
                <span className="min-w-0">
                  <span className="block font-medium truncate">{row.name}{row.isMe && <span className="text-primary text-xs"> (you)</span>}</span>
                  <span className="block sm:hidden text-xs text-on-surface-variant">{row.solved} solved</span>
                </span>
              </label>
              <span className="hidden sm:block text-right tabular-nums">{row.solved}</span>
              <span className="hidden sm:flex justify-end items-center gap-0.5 tabular-nums text-on-surface-variant">{row.streak > 0 ? <><Flame className="w-3.5 h-3.5 text-warning" />{row.streak}</> : "–"}</span>
              <span className="text-right font-semibold tabular-nums">{row.points}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
