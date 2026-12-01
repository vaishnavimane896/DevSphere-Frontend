import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";

/** Linear progress. The fill animates from 0 on mount and whenever `value` changes. */
const Progress = React.forwardRef(
  ({ className, indicatorClassName, value = 0, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const pct = Math.min(100, Math.max(0, value));

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn("w-full h-2 rounded-full bg-primary-fixed overflow-hidden", className)}
        {...props}
      >
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r from-primary-container to-accent", indicatorClassName)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
