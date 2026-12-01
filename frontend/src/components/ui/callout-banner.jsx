import { motion } from "framer-motion";
import { Card } from "./card";
import IconTile from "./icon-tile";
import { cn } from "../../utils/cn";

/** Horizontal prompt card: icon, bold line + sub line, action on the right. */
export default function CalloutBanner({ icon, tone = "primary", title, description, action, className, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
      <Card className={cn("flex flex-col sm:flex-row sm:items-center gap-4 p-5 bg-gradient-to-r from-primary-fixed to-surface-container-lowest", className)}>
        {icon && <IconTile icon={icon} tone={tone} size="lg" className="animate-float-slow" />}
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold">{title}</p>
          {description && <p className="text-sm text-on-surface-variant mt-0.5">{description}</p>}
          {children}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </Card>
    </motion.div>
  );
}
