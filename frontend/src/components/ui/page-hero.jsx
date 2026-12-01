import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

/**
 * Gradient banner that opens every main page: pill label, big title, one line, and an
 * illustration on the right. `children` renders under the description (e.g. a CTA).
 */
export default function PageHero({ icon: Icon, label, title, description, illustration, children, className }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("relative overflow-hidden rounded-2xl bg-hero text-white shadow-glow min-h-[11rem]", className)}
    >
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
      <div className="relative z-10 flex flex-col justify-center gap-3 px-6 py-8 sm:px-10 sm:py-10 max-w-[34rem]">
        {label && (
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm ring-1 ring-white/20">
            {Icon && <Icon className="h-3.5 w-3.5" />}
            {label}
          </span>
        )}
        <h1 className="font-display text-3xl sm:text-[2.6rem] sm:leading-[1.1] font-extrabold tracking-tight">{title}</h1>
        {description && <p className="text-[15px] text-white/85 max-w-md">{description}</p>}
        {children}
      </div>
      {illustration && (
        <div aria-hidden className="pointer-events-none absolute right-0 top-0 hidden h-full w-[48%] items-center justify-end pr-6 md:flex">
          {illustration}
        </div>
      )}
    </motion.section>
  );
}
