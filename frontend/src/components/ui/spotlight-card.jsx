import { useRef } from "react";
import { cn } from "../../utils/cn";

/**
 * Card with a soft glow that follows the cursor. Pass `as` (e.g. Link) to make it a link.
 * The effect is pure CSS variables, so it costs no React re-renders.
 */
export default function SpotlightCard({ as: Tag = "div", className, children, ...props }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      className={cn("group/spot relative overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-lowest shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out-soft hover:-translate-y-1 hover:border-primary-container/30 hover:shadow-lg", className)}
      {...props}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100" style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgb(139 92 246 / 0.13), transparent 70%)" }} />
      <div className="relative">{children}</div>
    </Tag>
  );
}
