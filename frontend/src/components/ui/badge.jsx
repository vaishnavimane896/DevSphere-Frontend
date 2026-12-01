import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../utils/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-4",
  {
    variants: {
      variant: {
        default: "bg-primary-fixed text-primary",
        solid: "bg-primary-container text-on-primary",
        neutral: "bg-surface-container text-on-surface-variant",
        muted: "bg-surface-container text-outline",
        success: "bg-success-container text-success",
        warning: "bg-warning-container text-warning",
        critical: "bg-critical-container text-critical",
        info: "bg-secondary-fixed text-secondary",
        code: "rounded-lg bg-primary-fixed/70 text-primary font-medium text-[11px]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

const Badge = React.forwardRef(({ className, variant, ...props }, ref) => (
  <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
));
Badge.displayName = "Badge";

// eslint-disable-next-line react-refresh/only-export-components
export { Badge, badgeVariants };
