import { motion } from "framer-motion";

/** One number, one label. Nothing else. */
export default function StatTile({ icon: Icon, label, value, hint, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: "easeOut" }}
      className="flex items-center gap-4 rounded-xl border border-outline-variant/70 bg-surface-container-lowest px-5 py-4"
    >
      <span className="w-10 h-10 shrink-0 rounded-lg bg-primary-container/10 text-primary flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </span>
      <div className="min-w-0">
        <p className="font-display text-2xl font-semibold leading-none tabular-nums">{value}</p>
        <p className="text-xs text-on-surface-variant mt-1.5">{label}{hint && <span className="text-outline"> · {hint}</span>}</p>
      </div>
    </motion.div>
  );
}
