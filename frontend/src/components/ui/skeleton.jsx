import { cn } from "../../utils/cn";

/** Shimmering placeholder. Size it with className (h-*, w-*, rounded-*). */
export default function Skeleton({ className }) {
  return <div aria-hidden className={cn("skeleton rounded-xl", className)} />;
}

/** Grid of skeleton cards for list pages while data loads. */
export function SkeletonGrid({ count = 3, className = "h-48", columns = "sm:grid-cols-2 lg:grid-cols-3" }) {
  return (
    <div className={cn("grid gap-5", columns)} aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }, (_, n) => <Skeleton key={n} className={className} />)}
    </div>
  );
}
