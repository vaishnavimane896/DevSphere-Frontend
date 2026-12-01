import { cn } from "../../utils/cn";

const PALETTE = [
  "from-[#6d5cf5] to-[#4338ca]",
  "from-[#38bdf8] to-[#3558d6]",
  "from-[#f472b6] to-[#8b5cf6]",
  "from-[#34d399] to-[#0b6cb0]",
  "from-[#fbbf24] to-[#ef6c4d]",
];

function initials(name) {
  return name.split(" ").filter(Boolean).map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

const SIZES = {
  xs: "w-6 h-6 text-[9px]",
  sm: "w-8 h-8 text-[11px]",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-base",
  xl: "w-20 h-20 text-2xl",
  "2xl": "w-24 h-24 text-3xl",
};

/** Shows `src` when given (uploaded photo), otherwise gradient initials. */
export default function Avatar({ name = "", src, size = "md", ring = false, className }) {
  const palette = PALETTE[name.length % PALETTE.length];

  return (
    <div
      title={name}
      className={cn(
        "shrink-0 rounded-full flex items-center justify-center font-bold overflow-hidden",
        SIZES[size] ?? SIZES.md,
        !src && `bg-gradient-to-br ${palette} text-white`,
        ring && "ring-2 ring-surface-container-lowest shadow-md",
        className
      )}
    >
      {src ? <img src={src} alt={name} className="h-full w-full object-cover" /> : initials(name)}
    </div>
  );
}
