import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealOnScroll } from "../../motion/Reveal";

export default function SectionHeading({ eyebrow, title, description, linkLabel, linkHref }) {
  return (
    <RevealOnScroll className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-xl">
        <span className="inline-flex rounded-full bg-primary-fixed px-3 py-1 text-xs font-bold text-primary">{eyebrow}</span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-2 text-[15px] text-on-surface-variant">{description}</p>}
      </div>
      {linkLabel && (
        <Link to={linkHref || "/"} className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary">
          {linkLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </RevealOnScroll>
  );
}
