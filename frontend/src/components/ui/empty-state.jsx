import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

/** Friendly "nothing here / something failed" block. `action` is any node (usually a Button). */
export default function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex flex-col items-center text-center py-14 px-6 rounded-xl border border-dashed border-primary-container/25 bg-surface-container-lowest/70", className)}
    >
      {Icon && (
        <span className="w-14 h-14 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center animate-float">
          <Icon className="w-6 h-6" />
        </span>
      )}
      <h3 className="font-display font-bold text-lg mt-4">{title}</h3>
      {description && <p className="text-sm text-on-surface-variant mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </motion.div>
  );
}
