import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Clock, Lock, Play } from "lucide-react";
import { Progress } from "../../ui/progress";
import { cn } from "../../../utils/cn";

function TopicRow({ topic, selected, onSelect }) {
  const locked = topic.status === "locked" || topic.status === "next";
  const done = topic.status === "completed";
  const active = topic.status === "active";
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(topic.id)}
        className={cn("group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all", selected ? "bg-primary-fixed shadow-sm" : "hover:bg-primary-fixed/60 hover:translate-x-0.5", locked && "opacity-60")}
      >
        <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition-colors", done ? "border-success bg-success text-white" : active ? "border-primary-container bg-primary-container text-on-primary" : "border-outline-variant text-outline")}>
          {done ? <Check className="h-4 w-4" /> : locked ? <Lock className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-px" fill="currentColor" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className={cn("block truncate text-sm font-semibold", done && "text-on-surface-variant")}>{topic.title}</span>
          {topic.level && <span className="text-xs text-outline">{topic.level}</span>}
        </span>
        {topic.duration && <span className="inline-flex shrink-0 items-center gap-1 text-xs text-outline"><Clock className="h-3.5 w-3.5" />{topic.duration}</span>}
      </button>
    </li>
  );
}

/** Stages as a vertical timeline. The stage in progress starts open; the others stay closed. */
export default function StageList({ stages, selectedTopicId, onSelectTopic }) {
  const firstActive = stages.find((s) => s.status === "active")?.id ?? stages[0]?.id;
  const [open, setOpen] = useState(() => new Set(firstActive ? [firstActive] : []));
  const toggle = (id) => setOpen((cur) => { const next = new Set(cur); next.has(id) ? next.delete(id) : next.add(id); return next; });

  return (
    <ol className="relative flex flex-col gap-4 before:absolute before:bottom-6 before:left-[1.65rem] before:top-6 before:w-0.5 before:bg-gradient-to-b before:from-primary-container/40 before:to-outline-variant/30">
      {stages.map((stage, i) => {
        const done = stage.topics.filter((t) => t.status === "completed").length;
        const total = stage.topics.length;
        const complete = stage.status === "complete";
        const isOpen = open.has(stage.id);
        return (
          <motion.li key={stage.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 6) * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative pl-14">
            <span className={cn("absolute left-0 top-4 z-10 grid h-[3.3rem] w-[3.3rem] place-items-center rounded-2xl border-4 border-surface font-display text-lg font-extrabold shadow-md", complete ? "bg-success text-white" : "bg-brand text-on-primary")}>
              {complete ? <Check className="h-6 w-6" /> : stage.index}
            </span>
            <div className="overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-lowest shadow-card">
              <button type="button" onClick={() => toggle(stage.id)} aria-expanded={isOpen} className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-primary-fixed/40">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-base font-extrabold">{stage.title}</span>
                  <span className="mt-2 flex items-center gap-3">
                    <Progress value={total ? (done / total) * 100 : 0} className="h-1.5 max-w-[10rem]" />
                    <span className="text-xs font-semibold tabular-nums text-on-surface-variant">{done}/{total}</span>
                  </span>
                </span>
                <ChevronDown className={cn("h-5 w-5 text-outline transition-transform duration-300", isOpen && "rotate-180")} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <ul className="border-t border-outline-variant/50 p-2">
                      {stage.topics.map((topic) => <TopicRow key={topic.id} topic={topic} selected={topic.id === selectedTopicId} onSelect={onSelectTopic} />)}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
