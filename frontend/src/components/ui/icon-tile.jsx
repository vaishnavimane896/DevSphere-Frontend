import { cn } from "../../utils/cn";

const TONES = {
  primary: "bg-primary-fixed text-primary",
  sky: "bg-secondary-fixed text-secondary",
  mint: "bg-success-container text-success",
  amber: "bg-warning-container text-warning",
  rose: "bg-critical-container text-critical",
  solid: "bg-brand text-on-primary shadow-glow",
};
const SIZES = { sm: "w-9 h-9 rounded-lg [&>svg]:w-4 [&>svg]:h-4", md: "w-12 h-12 rounded-xl [&>svg]:w-5 [&>svg]:h-5", lg: "w-14 h-14 rounded-2xl [&>svg]:w-6 [&>svg]:h-6" };

/** Rounded square holding an icon. Used by stat cards, roadmap cards, banners. */
export default function IconTile({ icon: Icon, tone = "primary", size = "md", className }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center", TONES[tone], SIZES[size], className)}>
      <Icon />
    </span>
  );
}
