import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Clock } from "lucide-react";
import { Button } from "../../ui/button";
import Avatar from "../../ui/Avatar";

export default function BookingModal({ mentor, onClose, onConfirm }) {
  const [selectedSlot, setSelectedSlot] = useState("");

  // Reset the picked slot whenever a new mentor is opened, and close on Escape.
  useEffect(() => {
    setSelectedSlot("");
    if (!mentor) return;
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mentor, onClose]);

  return (
    <AnimatePresence>
      {mentor && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-inverse-surface/40"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Book a session with ${mentor.name}`}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-[26rem] bg-surface-container-lowest rounded-2xl shadow-xl p-lg"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-md pr-8">
              <Avatar name={mentor.name} size="lg" ring />
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-on-surface truncate">
                  {mentor.name}
                </h3>
                <p className="text-xs text-on-surface-variant truncate">
                  {mentor.title} · {mentor.company}
                </p>
              </div>
            </div>

            <p className="text-sm text-on-surface-variant mt-md">
              Choose when you'd like to meet. {mentor.price === "Free" ? "these sessions are free." : `sessions are ${mentor.price}.`}
            </p>

            <label className="block mt-sm">
              <span className="text-[13px] font-medium flex items-center gap-1.5"><Clock className="w-4 h-4" /> Date and time</span>
              <input
                type="datetime-local"
                value={selectedSlot}
                min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000 + 3600000).toISOString().slice(0, 16)}
                onChange={(e) => setSelectedSlot(e.target.value)}
                className="mt-1.5 w-full h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm outline-none focus:border-primary-container focus:ring-4 focus:ring-primary-container/15"
              />
            </label>

            <Button
              variant="primary"
              size="default"
              type="button"
              className="w-full mt-lg"
              disabled={!selectedSlot}
              onClick={() => selectedSlot && onConfirm(mentor, new Date(selectedSlot).toISOString())}
            >
              Confirm booking
            </Button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
