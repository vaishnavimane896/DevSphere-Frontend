import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold tracking-[-0.005em] transition-[background-color,box-shadow,color,transform,border-color] duration-200 ease-out-soft active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-brand text-on-primary shadow-glow hover:-translate-y-px hover:brightness-110",
        primary: "bg-brand text-on-primary shadow-glow hover:-translate-y-px hover:brightness-110",
        dark: "bg-inverse-surface text-inverse-on-surface shadow-sm hover:bg-on-surface",
        outline: "bg-surface-container-lowest text-primary border border-primary-container/30 shadow-xs hover:bg-primary-fixed hover:border-primary-container/50",
        surface: "bg-surface-container-lowest text-primary border border-outline-variant shadow-xs hover:bg-primary-fixed hover:border-primary-container/40",
        soft: "bg-primary-fixed text-primary hover:bg-primary-container/15",
        ghost: "text-on-surface-variant hover:bg-primary-fixed hover:text-primary",
      },
      size: {
        default: "h-10 px-5 text-sm",
        sm: "h-9 px-3.5 text-[13px]",
        lg: "h-12 px-6 text-[15px]",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants };
