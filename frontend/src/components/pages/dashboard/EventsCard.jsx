import { CalendarDays, ExternalLink, MapPin } from "lucide-react";
import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Stagger, StaggerItem } from "../../motion/Reveal";

const parts = (iso) => {
  const d = new Date(iso);
  return { month: d.toLocaleString(undefined, { month: "short" }), day: d.getDate(), time: d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) };
};

/** Upcoming events added by admins. Hidden entirely when there are none. */
export default function EventsCard({ events }) {
  if (!events.length) return null;
  return (
    <Card className="p-5">
      <h2 className="flex items-center gap-2 font-display font-extrabold"><CalendarDays className="h-4 w-4 text-primary" /> Upcoming</h2>
      <Stagger className="mt-4 space-y-2.5" stagger={0.07}>
        {events.map((event) => {
          const { month, day, time } = parts(event.startsAt);
          const body = (
            <>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-center text-on-primary shadow-glow">
                <span className="leading-none"><span className="block text-[10px] font-bold uppercase opacity-80">{month}</span><span className="font-display text-lg font-extrabold">{day}</span></span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold group-hover:text-primary">{event.title}</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-on-surface-variant">
                  {time}
                  {event.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{event.location}</span>}
                </span>
              </span>
              <Badge variant="neutral">{event.type}</Badge>
              {event.url && <ExternalLink className="h-4 w-4 shrink-0 text-outline" />}
            </>
          );
          const cls = "group flex items-center gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:border-primary-container/20 hover:bg-primary-fixed/50";
          return (
            <StaggerItem key={event.id}>
              {event.url ? <a href={event.url} target="_blank" rel="noreferrer" className={cls}>{body}</a> : <div className={cls}>{body}</div>}
            </StaggerItem>
          );
        })}
      </Stagger>
    </Card>
  );
}
