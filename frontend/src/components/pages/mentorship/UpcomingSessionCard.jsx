import { motion } from "framer-motion";
import { Video, Calendar, RotateCcw, CalendarPlus } from "lucide-react";
import { Card } from "../../ui/card";
import { Button } from "../../ui/button";
import Avatar from "../../ui/Avatar";
import { formatSlot } from "../../../utils/formatDate";

export default function UpcomingSessionCard({ session, onJoin, onReschedule }) {
  if (!session) {
    return (
      <Card className="flex items-center justify-center gap-3 border-dashed p-5 text-sm text-on-surface-variant">
        <CalendarPlus className="h-4 w-4 text-primary" /> No upcoming sessions yet. Pick a mentor below to get started.
      </Card>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <Card className="flex flex-col justify-between gap-4 border-primary-container/30 bg-gradient-to-r from-primary-fixed/70 to-surface-container-lowest p-5 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar name={session.mentor} size="lg" ring />
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-primary-fixed px-3 py-0.5 text-[11px] font-bold text-primary">Your next session</span>
            <h3 className="mt-1 truncate font-display text-lg font-extrabold">{session.mentor}</h3>
            <p className="truncate text-sm text-on-surface-variant">{session.topic}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <span className="flex items-center gap-2 text-sm font-medium text-on-surface-variant"><Calendar className="h-4 w-4 text-primary" />{formatSlot(session.slot)}</span>
          <Button variant="surface" size="sm" onClick={onReschedule}><RotateCcw className="h-4 w-4" />Reschedule</Button>
          <Button size="sm" onClick={onJoin}><Video className="h-4 w-4" />Join call</Button>
        </div>
      </Card>
    </motion.div>
  );
}
