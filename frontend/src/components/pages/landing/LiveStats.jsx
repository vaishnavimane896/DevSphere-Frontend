import { Code2, FolderGit2, Route, Users } from "lucide-react";
import { useLanding } from "./useLanding";
import { useCountUp } from "../../../lib/useCountUp";
import { RevealOnScroll } from "../../motion/Reveal";
import IconTile from "../../ui/icon-tile";

function Stat({ icon, tone, label, value }) {
  const shown = useCountUp(value, 1.2);
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-5 shadow-card transition-all hover:-translate-y-1 hover:shadow-lg">
      <IconTile icon={icon} tone={tone} />
      <div>
        <p className="font-display text-3xl font-extrabold tabular-nums leading-none">{shown}</p>
        <p className="mt-1.5 text-xs font-medium text-on-surface-variant">{label}</p>
      </div>
    </div>
  );
}

/** Real totals from the database. Hidden until there is something to show. */
export default function LiveStats() {
  const stats = useLanding("/public/stats", (r) => r);
  if (!stats) return null;
  return (
    <RevealOnScroll className="mx-auto -mt-2 max-w-[80rem] px-5 py-14 lg:px-10">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={Users} tone="primary" label="Developers" value={stats.developers} />
        <Stat icon={Code2} tone="sky" label="Coding problems" value={stats.problems} />
        <Stat icon={Route} tone="mint" label="Roadmaps" value={stats.roadmaps} />
        <Stat icon={FolderGit2} tone="amber" label="Projects shared" value={stats.projects} />
      </div>
    </RevealOnScroll>
  );
}
