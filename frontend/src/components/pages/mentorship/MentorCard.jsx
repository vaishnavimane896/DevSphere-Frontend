import { motion } from "framer-motion";
import { Star, BellRing, CalendarPlus } from "lucide-react";
import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import Avatar from "../../ui/Avatar";
import { cn } from "../../../utils/cn";

const AVAILABILITY_DOT = {
  "Available now": "bg-success",
  "Opens this week": "bg-warning",
  "Currently away": "bg-outline",
};

export default function MentorCard({ mentor, index = 0, onBook, onNotify }) {
  const isAway = mentor.availability === "Currently away";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.07 }}
      className="h-full"
    >
      <Card interactive className="flex h-full flex-col justify-between p-5">
        <div>
          <div className="flex items-start gap-4">
            <Avatar name={mentor.name} src={mentor.avatar} size="lg" ring />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="truncate font-display text-lg font-extrabold">{mentor.name}</h3>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold">
                  <Star className="h-4 w-4 fill-warning text-warning" />{(mentor.rating ?? 0).toFixed(1)}
                </span>
              </div>
              <p className="truncate text-[13px] text-on-surface-variant">{mentor.title} · {mentor.company}</p>
              <p className="text-xs text-outline">{mentor.sessions} {mentor.sessions === 1 ? "session" : "sessions"}</p>
            </div>
          </div>

          <p className="mt-4 line-clamp-2 text-sm text-on-surface-variant">{mentor.bio}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(mentor.tags || []).map((tag) => <Badge key={tag} variant="code">{tag}</Badge>)}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-outline-variant/50 pt-4">
          <div className="min-w-0">
            <span className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant">
              <span className={cn("h-2 w-2 rounded-full", AVAILABILITY_DOT[mentor.availability], !isAway && "animate-pulse-ring")} />
              {mentor.availability}
            </span>
            <span className="font-display text-lg font-extrabold">{mentor.price}</span>
          </div>
          {isAway ? (
            <Button variant="surface" size="sm" onClick={() => onNotify(mentor)}><BellRing className="h-4 w-4" />Notify me</Button>
          ) : (
            <Button size="sm" onClick={() => onBook(mentor)}><CalendarPlus className="h-4 w-4" />Book a session</Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
