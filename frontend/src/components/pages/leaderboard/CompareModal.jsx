import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Avatar from "../../ui/Avatar";
import Modal from "../../ui/modal";
import { cn } from "../../../utils/cn";
import { leaderboardApi } from "../../../pages/leaderboard/api";

const METRICS = [
  { key: "points", label: "Points" },
  { key: "solved", label: "Solved" },
  { key: "hard", label: "Hard" },
  { key: "medium", label: "Medium" },
  { key: "easy", label: "Easy" },
  { key: "acceptanceRate", label: "Acceptance", suffix: "%" },
  { key: "bestStreak", label: "Best streak", suffix: " d" },
];

function Metric({ label, a, b, suffix = "", index }) {
  const total = a + b;
  const pct = (n) => (total ? (n / total) * 100 : 50);
  return (
    <div className="py-2.5">
      <div className="flex items-center justify-between text-sm tabular-nums">
        <span className={cn(a > b ? "font-semibold text-primary" : "text-on-surface-variant")}>{a}{suffix}</span>
        <span className="text-xs text-on-surface-variant">{label}</span>
        <span className={cn(b > a ? "font-semibold text-primary" : "text-on-surface-variant")}>{b}{suffix}</span>
      </div>
      <div className="mt-1.5 flex h-1.5 gap-0.5 rounded-full overflow-hidden bg-surface-container">
        <motion.div initial={{ width: "50%" }} animate={{ width: `${pct(a)}%` }} transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }} className={cn("h-full", a > b ? "bg-primary-container" : "bg-outline-variant")} />
        <motion.div initial={{ width: "50%" }} animate={{ width: `${pct(b)}%` }} transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }} className={cn("h-full", b > a ? "bg-primary-container" : "bg-outline-variant")} />
      </div>
    </div>
  );
}

function Problems({ title, problems }) {
  if (!problems.length) return null;
  return (
    <div>
      <h4 className="text-[13px] font-semibold">{title} <span className="text-outline font-normal">({problems.length})</span></h4>
      <ul className="mt-1.5 flex flex-wrap gap-1.5">
        {problems.map((p) => (
          <li key={p.slug}><Link to={`/coding/${p.slug}`} className="inline-flex items-center h-7 px-2.5 rounded-md bg-surface-container text-xs hover:bg-surface-container-high">{p.title}</Link></li>
        ))}
      </ul>
    </div>
  );
}

/** Head-to-head view of two developers (all time). */
export default function CompareModal({ a, b, onClose }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    leaderboardApi.compare(a, b).then((r) => !cancelled && setData(r)).catch((e) => !cancelled && setError(e.message || "Couldn't load the comparison"));
    return () => { cancelled = true; };
  }, [a, b]);

  const [left, right] = data?.users || [];
  return (
    <Modal title="Compare" description="All-time, head to head." onClose={onClose}>
      {error && <p role="alert" className="text-sm text-error">{error}</p>}
      {!data && !error && <div className="h-48 rounded-lg bg-surface-container animate-pulse" aria-busy="true" />}
      {data && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            {[left, right].map((user) => (
              <div key={user.userId} className="flex flex-col items-center text-center gap-1.5">
                <Avatar name={user.name} src={user.avatar} size="lg" />
                <p className="font-display font-semibold truncate max-w-full">{user.name}</p>
                <p className="text-xs text-on-surface-variant">{user.rank ? `Rank #${user.rank}` : "Unranked"}</p>
              </div>
            ))}
          </div>
          <div className="divide-y divide-outline-variant/50">{METRICS.map((m, i) => <Metric key={m.key} index={i} label={m.label} a={left[m.key]} b={right[m.key]} suffix={m.suffix} />)}</div>
          <div className="space-y-4">
            <Problems title="Solved by both" problems={data.shared} />
            <Problems title={`Only ${left.name}`} problems={data.onlyA} />
            <Problems title={`Only ${right.name}`} problems={data.onlyB} />
          </div>
        </div>
      )}
    </Modal>
  );
}
