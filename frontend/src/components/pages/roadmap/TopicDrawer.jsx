import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Code2, Lock } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "../../ui/sheet";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { cn } from "../../../utils/cn";

/**
 * Slide-over for one topic: description, checklist with progress, and (only if an admin added them)
 * reading links and a practice problem. Nothing is generated or filled in.
 */
export default function TopicDrawer({ topic, onClose, onToggleOutcome }) {
  const locked = topic && (topic.status === "locked" || topic.status === "next");
  const done = topic?.outcomes.filter((o) => o.done).length ?? 0;
  const total = topic?.outcomes.length ?? 0;

  return (
    <Sheet open={Boolean(topic)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent>
        {topic && (
          <>
            <div className="border-b border-outline-variant/50 bg-gradient-to-br from-primary-fixed to-surface-container-lowest p-6 pr-14">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {topic.level && <Badge>{topic.level}</Badge>}
                {topic.duration && <Badge variant="neutral"><Clock className="h-3 w-3" />{topic.duration}</Badge>}
                {topic.status === "completed" && <Badge variant="success"><Check className="h-3 w-3" /> Completed</Badge>}
              </div>
              <SheetTitle>{topic.title}</SheetTitle>
              <SheetDescription className="sr-only">Topic details and checklist</SheetDescription>
              {total > 0 && (
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-xs font-semibold text-on-surface-variant"><span>Your progress</span><span className="tabular-nums">{done}/{total}</span></div>
                  <Progress value={(done / total) * 100} className="h-2" />
                </div>
              )}
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {topic.description && <p className="text-sm leading-relaxed text-on-surface-variant">{topic.description}</p>}

              {locked && (
                <p className="flex items-center gap-2 rounded-xl bg-warning-container px-4 py-3 text-sm font-medium text-warning"><Lock className="h-4 w-4 shrink-0" /> Finish the earlier topics to unlock this one.</p>
              )}

              {total > 0 && (
                <section>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Checklist</h3>
                  <ul className="space-y-1.5">
                    {topic.outcomes.map((outcome) => (
                      <li key={outcome.id}>
                        <button type="button" disabled={locked} onClick={() => onToggleOutcome(outcome.id)} className={cn("flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all disabled:cursor-not-allowed disabled:opacity-60", outcome.done ? "border-success/30 bg-success-container/50" : "border-outline-variant/60 hover:border-primary-container/40 hover:bg-primary-fixed/50")}>
                          <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition-colors", outcome.done ? "border-success bg-success text-white" : "border-outline")}>
                            {outcome.done && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}><Check className="h-3.5 w-3.5" strokeWidth={3} /></motion.span>}
                          </span>
                          <span className={cn("text-sm leading-snug", outcome.done && "text-on-surface-variant line-through")}>{outcome.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {topic.resources?.length > 0 && (
                <section>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Learn</h3>
                  <ul className="space-y-2">
                    {topic.resources.map((resource) => (
                      <li key={resource.url}>
                        <a href={resource.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-3 rounded-xl border border-outline-variant/60 px-4 py-3 text-sm font-medium transition-all hover:border-primary-container/40 hover:bg-primary-fixed/50">
                          <span className="truncate">{resource.title}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-outline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {topic.practiceSlug && (
                <Link to={`/coding/${topic.practiceSlug}`} className="group flex items-center gap-3 rounded-xl bg-brand px-5 py-4 text-sm font-bold text-on-primary shadow-glow transition-transform hover:-translate-y-0.5">
                  <Code2 className="h-5 w-5" /> Practise this topic <ArrowUpRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
