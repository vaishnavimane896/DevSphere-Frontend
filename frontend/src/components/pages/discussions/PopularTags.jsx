import { Hash } from "lucide-react";
import { Card } from "../../ui/card";
import { cn } from "../../../utils/cn";

/** Sidebar card. Clicking a tag filters the feed. */
export default function PopularTags({ tags = [], active, onSelect }) {
  if (!tags.length) return null;
  return (
    <Card className="p-5">
      <h2 className="flex items-center gap-2 font-display text-sm font-extrabold"><Hash className="h-4 w-4 text-primary" /> Popular tags</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map(({ tag, count }) => (
          <button
            key={tag}
            type="button"
            onClick={() => onSelect(active === tag ? "" : tag)}
            aria-pressed={active === tag}
            className={cn("h-8 rounded-full px-3 text-xs font-semibold transition-all hover:-translate-y-px", active === tag ? "bg-brand text-on-primary shadow-glow" : "bg-primary-fixed text-primary hover:bg-primary-container/15")}
          >
            #{tag} <span className="opacity-60">{count}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
