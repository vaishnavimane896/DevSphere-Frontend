import * as React from "react";
import * as AlertPrimitive from "@radix-ui/react-alert-dialog";
import { cn } from "../../utils/cn";
import { buttonVariants } from "./button";

const AlertDialog = AlertPrimitive.Root;

const AlertDialogContent = React.forwardRef(({ className, ...props }, ref) => (
  <AlertPrimitive.Portal>
    <AlertPrimitive.Overlay className="fixed inset-0 z-[90] bg-inverse-surface/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
    <AlertPrimitive.Content
      ref={ref}
      className={cn("fixed left-1/2 top-1/2 z-[91] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-6 shadow-xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", className)}
      {...props}
    />
  </AlertPrimitive.Portal>
));
AlertDialogContent.displayName = "AlertDialogContent";

const AlertDialogTitle = React.forwardRef(({ className, ...props }, ref) => <AlertPrimitive.Title ref={ref} className={cn("font-display text-lg font-extrabold", className)} {...props} />);
AlertDialogTitle.displayName = "AlertDialogTitle";
const AlertDialogDescription = React.forwardRef(({ className, ...props }, ref) => <AlertPrimitive.Description ref={ref} className={cn("mt-2 text-sm text-on-surface-variant", className)} {...props} />);
AlertDialogDescription.displayName = "AlertDialogDescription";
const AlertDialogFooter = ({ className, ...props }) => <div className={cn("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;

const AlertDialogAction = React.forwardRef(({ className, destructive, ...props }, ref) => (
  <AlertPrimitive.Action ref={ref} className={cn(buttonVariants(), destructive && "bg-none bg-critical shadow-none hover:bg-critical/90", className)} {...props} />
));
AlertDialogAction.displayName = "AlertDialogAction";
const AlertDialogCancel = React.forwardRef(({ className, ...props }, ref) => <AlertPrimitive.Cancel ref={ref} className={cn(buttonVariants({ variant: "surface" }), className)} {...props} />);
AlertDialogCancel.displayName = "AlertDialogCancel";

export { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel };
