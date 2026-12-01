import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Button } from "../../ui/button";

/** Label + input (+ optional leading icon). */
export function Field({ id, label, icon: Icon, children, ...input }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />}
        <Input id={id} className={Icon ? "pl-10" : ""} {...input} />
        {children}
      </div>
    </div>
  );
}

/** Password input with a show/hide toggle. */
export function PasswordField({ id = "password", label = "Password", ...input }) {
  const [show, setShow] = useState(false);
  return (
    <Field id={id} label={label} type={show ? "text" : "password"} {...input}>
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-outline transition-colors hover:bg-primary-fixed hover:text-primary">
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </Field>
  );
}

/** Inline error that slides in. */
export function FormError({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex items-start gap-2 overflow-hidden rounded-xl bg-error-container px-4 py-3 text-sm font-medium text-on-error-container">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/** Submit button with loading and success states. */
export function SubmitButton({ loading, success, children }) {
  return (
    <Button type="submit" size="lg" disabled={loading || success} className="w-full">
      {success ? <><Check className="h-4 w-4" /> Success, redirecting…</> : loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Please wait…</> : children}
    </Button>
  );
}
