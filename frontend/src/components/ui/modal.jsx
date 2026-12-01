import { Dialog, DialogBody, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import { cn } from "../../utils/cn";

/**
 * Shared dialog used across the app, now built on shadcn Dialog (Radix): focus trap, Escape,
 * backdrop click, scroll lock and animations come for free.
 * Usage: {open && <Modal title="…" onClose={…}>…</Modal>}
 */
export default function Modal({ title, description, onClose, children, className }) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className={cn("max-w-2xl", className)} aria-describedby={description ? undefined : undefined}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : <DialogDescription className="sr-only">{title}</DialogDescription>}
        </DialogHeader>
        <DialogBody>{children}</DialogBody>
      </DialogContent>
    </Dialog>
  );
}
