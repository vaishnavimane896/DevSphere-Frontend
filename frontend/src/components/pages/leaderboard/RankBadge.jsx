import { cn } from "../../../utils/cn";

const TINT = {
  1: "bg-warning-container text-warning",
  2: "bg-surface-container-high text-on-surface-variant",
  3: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
};

/** Round rank marker; the top three get a tint. */
export default function RankBadge({ rank, className }) {
  return (
    <span className={cn("inline-flex w-7 h-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums", TINT[rank] || "text-on-surface-variant", className)}>
      {rank}
    </span>
  );
}
