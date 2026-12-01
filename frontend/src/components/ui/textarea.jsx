import * as React from "react";
import { cn } from "../../utils/cn";

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn("min-h-24 w-full resize-y rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm leading-relaxed text-on-surface shadow-xs outline-none transition-[border-color,box-shadow] placeholder:text-outline hover:border-outline focus:border-primary-container focus:ring-4 focus:ring-primary-container/15 aria-[invalid=true]:border-error", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";
export { Textarea };
