import { cn } from "../../utils/cn";

/** Plain page title block for inner pages that don't use the big PageHero. */
export default function PageHeader({ title, description, action, className }) {
  return (
    <header className={cn("flex flex-col sm:flex-row sm:items-center justify-between gap-4", className)}>
      <div className="min-w-0">
        <h1 className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-on-surface-variant mt-1">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
