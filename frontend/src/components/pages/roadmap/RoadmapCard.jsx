import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "../../ui/badge";
import { Card } from "../../ui/card";
import IconTile from "../../ui/icon-tile";
import { Progress } from "../../ui/progress";

// Colour a level badge by its wording ("Beginner", "Intermediate", "Beginner to Advanced" …).
function levelVariant(level = "") {
  const l = level.toLowerCase();
  if (l.includes("to")) return "success";
  if (l.includes("advanced")) return "warning";
  if (l.includes("intermediate")) return "info";
  if (l.includes("beginner")) return "success";
  return "default";
}

/** Roadmap tile: icon, level, title, one line, progress and a Start / Continue button. */
export default function RoadmapCard({ roadmap, index = 0 }) {
  const Icon = roadmap.icon;
  const started = roadmap.percent > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link to={`/roadmaps/${roadmap.slug}`} className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary-container">
        <Card interactive className="relative h-full overflow-hidden p-6 flex flex-col">
          <Icon aria-hidden className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 text-primary-container/[0.07] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" strokeWidth={1.2} />

          <div className="relative flex items-center gap-3">
            <IconTile icon={Icon} size="lg" tone="primary" className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3" />
            {roadmap.level && <Badge variant={levelVariant(roadmap.level)}>{roadmap.level}</Badge>}
          </div>

          <h2 className="relative font-display text-lg font-extrabold mt-5 leading-snug">{roadmap.title}</h2>
          {roadmap.tagline && <p className="relative text-sm text-on-surface-variant mt-1.5 line-clamp-2 max-w-[22rem]">{roadmap.tagline}</p>}

          <div className="relative mt-auto pt-6">
            <Progress value={roadmap.percent} className="h-1.5" />
            <div className="flex items-center justify-between gap-3 mt-3">
              <span className="text-[13px] text-on-surface-variant">{started ? `${roadmap.topicsDone} of ${roadmap.topicsTotal} topics` : `${roadmap.topicsTotal} topics`}</span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-primary-container/25 bg-surface-container-lowest px-4 text-[13px] font-bold text-primary transition-colors group-hover:bg-brand group-hover:text-on-primary group-hover:border-transparent">
                {started ? "Continue" : "Start"} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
