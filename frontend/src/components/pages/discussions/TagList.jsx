import { Badge } from "../../ui/badge";

/** Tags as small chips. Pass `onSelect` to make them filters. */
export default function TagList({ tags = [], onSelect, limit = 4 }) {
  if (!tags.length) return null;
  const shown = tags.slice(0, limit);
  const extra = tags.length - shown.length;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {shown.map((tag) =>
        onSelect ? (
          <button key={tag} type="button" onClick={() => onSelect(tag)} className="relative z-10 rounded-lg transition-transform hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-primary-container">
            <Badge variant="code" className="hover:bg-primary-container/15">#{tag}</Badge>
          </button>
        ) : (
          <Badge key={tag} variant="code">#{tag}</Badge>
        )
      )}
      {extra > 0 && <span className="text-[11px] font-semibold text-outline">+{extra}</span>}
    </div>
  );
}
