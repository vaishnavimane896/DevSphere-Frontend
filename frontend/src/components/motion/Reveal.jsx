import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/** One-shot entrance for a block. */
export function Reveal({ children, delay = 0, y = 14, className }) {
  return (
    <motion.div initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay, ease: EASE }} className={className}>
      {children}
    </motion.div>
  );
}

const container = (stagger) => ({ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: 0.05 } } });
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } } };

/** Parent that staggers its <StaggerItem> children in on mount. */
export function Stagger({ children, className, stagger = 0.08 }) {
  return <motion.div variants={container(stagger)} initial="hidden" animate="show" className={className}>{children}</motion.div>;
}

export function StaggerItem({ children, className }) {
  return <motion.div variants={item} className={className}>{children}</motion.div>;
}

/** Fades/slides in once when scrolled into view. */
export function RevealOnScroll({ children, delay = 0, y = 22, className, amount = 0.25 }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount }} transition={{ duration: 0.55, delay, ease: EASE }} className={className}>
      {children}
    </motion.div>
  );
}

/** Staggered grid whose <StaggerItem> children animate in when scrolled into view. */
export function StaggerOnScroll({ children, className, stagger = 0.08 }) {
  return (
    <motion.div variants={container(stagger)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className={className}>
      {children}
    </motion.div>
  );
}
