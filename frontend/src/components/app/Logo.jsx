import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { cn } from "../../utils/cn";

/** Devsphere mark + wordmark. `compact` hides the wordmark on very small screens. */
export default function Logo({ compact = false, className }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)} aria-label="Devsphere home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-on-primary shadow-glow">
        <GraduationCap className="h-5 w-5" />
      </span>
      <span className={cn("font-display text-xl font-extrabold tracking-tight text-on-surface", compact && "hidden sm:inline")}>Devsphere</span>
    </Link>
  );
}
