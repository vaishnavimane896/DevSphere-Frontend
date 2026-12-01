import { motion } from "framer-motion";
import { Flame, TrendingUp } from "lucide-react";
import Avatar from "../../ui/Avatar";
import { Card } from "../../ui/card";
import { cn } from "../../../utils/cn";

/** Ranks 4 and below (the podium shows the top three). Tick two rows to compare. */
export default function TopPerformers({ rows, selected, onToggle }) {
  const full = selected.length >= 2;
  return (
    <Card className="flex max-h-[34rem] flex-col overflow-hidden p-0">
      <div className="flex items-center gap-2.5 px-5 pt-5 pb-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-fixed text-primary"><TrendingUp className="h-4 w-4" /></span>
        <h2 className="font-display font-extrabold">Top performers</h2>
      </div>
      {rows.length === 0 ? (
        <p className="px-5 pb-6 pt-2 text-sm text-on-surface-variant">Everyone ranked so far is on the podium.</p>
      ) : (
        <ul className="flex-1 divide-y divide-outline-variant/40 overflow-y-auto px-2 pb-2">
          {rows.map((row, i) => {
            const checked = selected.includes(row.userId);
            return (
              <motion.li
                key={row.userId} layout
                initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i, 12) * 0.04 }}
                className={cn("rounded-xl", row.isMe && "bg-primary-fixed/60", checked && "bg-primary-fixed")}
              >
                <label className="flex cursor-pointer items-center gap-3 px-3 py-3">
                  <span className="w-5 text-sm font-bold tabular-nums text-on-surface-variant">{row.rank}</span>
                  <Avatar name={row.name} src={row.avatar} size="md" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{row.name}{row.isMe && <span className="text-xs font-semibold text-primary"> (you)</span>}</span>
                    <span className="flex items-center gap-2 text-xs text-on-surface-variant">
                      {row.solved} solved
                      {row.streak > 0 && <span className="inline-flex items-center gap-0.5 text-warning"><Flame className="h-3 w-3" />{row.streak}</span>}
                    </span>
                  </span>
                  <span className="text-sm font-extrabold tabular-nums">{row.points} <span className="text-xs font-semibold text-on-surface-variant">pts</span></span>
                  <input type="checkbox" checked={checked} disabled={!checked && full} onChange={() => onToggle(row.userId)} aria-label={`Select ${row.name} to compare`} className="h-4 w-4 shrink-0 accent-[var(--color-primary-container)] disabled:opacity-30" />
                </label>
              </motion.li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
