import { motion } from "framer-motion";
import { Layers, ListChecks, Play, RotateCcw } from "lucide-react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import ProgressRing from "../../ui/progress-ring";

function Chip({ icon: Icon, children }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/20 backdrop-blur-sm"><Icon className="h-3.5 w-3.5" />{children}</span>;
}

/** Gradient banner: icon, title, summary, quick facts, progress ring and the one primary action. */
export default function RoadmapHeader({ roadmap, stageCount = 0, onResume }) {
  const Icon = roadmap.icon;
  const { progress } = roadmap;
  const finished = progress.topicsTotal > 0 && progress.topicsDone === progress.topicsTotal;

  return (
    <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden rounded-2xl bg-hero p-6 text-white shadow-glow sm:p-8">
      <Icon aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-56 w-56 -rotate-12 text-white/[0.07]" strokeWidth={1.1} />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/25"><Icon className="h-6 w-6" /></span>
            {roadmap.level && <Badge className="bg-white/20 text-white">{roadmap.level}</Badge>}
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">{roadmap.title}</h1>
          {roadmap.summary && <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-[15px]">{roadmap.summary}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {stageCount > 0 && <Chip icon={Layers}>{stageCount} {stageCount === 1 ? "stage" : "stages"}</Chip>}
            <Chip icon={ListChecks}>{progress.topicsDone} of {progress.topicsTotal} topics</Chip>
          </div>
          {progress.topicsTotal > 0 && (
            <Button onClick={onResume} className="mt-6 !bg-white !bg-none !text-primary shadow-lg hover:!bg-white/90">
              {finished ? <><RotateCcw className="h-4 w-4" /> Review</> : <><Play className="h-4 w-4" /> {progress.topicsDone ? "Resume" : "Start learning"}</>}
            </Button>
          )}
        </div>
        <div className="grid place-items-center rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-sm">
          <ProgressRing value={progress.percent} size={120} stroke={10}>
            <span className="text-center"><span className="block font-display text-3xl font-extrabold tabular-nums">{progress.percent}%</span><span className="text-[11px] font-semibold text-white/75">complete</span></span>
          </ProgressRing>
        </div>
      </div>
    </motion.section>
  );
}
