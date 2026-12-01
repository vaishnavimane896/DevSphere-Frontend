import { Link } from "react-router-dom";
import { ArrowRight, Route } from "lucide-react";
import { Card } from "../../ui/card";
import ProgressRing from "../../ui/progress-ring";
import IconTile from "../../ui/icon-tile";
import { buttonVariants } from "../../ui/button";

/** The roadmap in progress, shown as a ring with the next topic. Empty state invites the first roadmap. */
export default function LearningCard({ learning }) {
  if (!learning) {
    return (
      <Card className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
        <IconTile icon={Route} size="lg" className="animate-float" />
        <div className="flex-1">
          <h2 className="font-display text-lg font-extrabold">Start learning</h2>
          <p className="mt-0.5 text-sm text-on-surface-variant">Pick a roadmap and tick off topics as you go.</p>
        </div>
        <Link to="/roadmaps" className={buttonVariants()}>Browse roadmaps</Link>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-5">
        <ProgressRing value={learning.percent} size={104}>
          <span className="font-display text-2xl font-extrabold tabular-nums text-primary">{learning.percent}<span className="text-sm">%</span></span>
        </ProgressRing>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Continue learning</p>
          <h2 className="mt-1 font-display text-xl font-extrabold leading-snug">{learning.title}</h2>
          <p className="mt-1 text-sm text-on-surface-variant">{learning.topicsDone} of {learning.topicsTotal} topics complete</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-primary-fixed/60 px-4 py-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">{learning.next ? "Up next" : "All done"}</p>
          <p className="truncate text-sm font-semibold">{learning.next ? learning.next.title : "You've finished this roadmap"}</p>
        </div>
        <Link to={`/roadmaps/${learning.slug}`} className={`${buttonVariants({ size: "sm" })} group`}>
          {learning.next ? "Resume" : "Review"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Card>
  );
}
