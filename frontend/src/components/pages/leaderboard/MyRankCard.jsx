import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../../ui/button";
import { useCountUp } from "./useCountUp";

function Figure({ label, value, suffix = "" }) {
  const shown = useCountUp(value);
  return (
    <div>
      <p className="text-xs text-on-surface-variant">{label}</p>
      <p className="font-display text-xl font-semibold tabular-nums">{shown}{suffix}</p>
    </div>
  );
}

/** "Where do I stand?" strip. Shows even when the viewer is outside the visible list. */
export default function MyRankCard({ me, signedIn, participants, periodLabel }) {
  if (!signedIn) {
    return (
      <div className="rounded-xl border border-dashed border-outline-variant p-4 text-sm text-on-surface-variant flex items-center justify-between gap-3">
        <span>Sign in to see where you stand.</span>
        <Link to="/login" className="font-semibold text-primary">Sign in</Link>
      </div>
    );
  }
  if (!me) {
    return (
      <div className="rounded-xl border border-dashed border-outline-variant p-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-on-surface-variant">You're not ranked for {periodLabel} yet. Solve a problem to join.</p>
        <Link to="/coding"><Button variant="primary" size="sm">Start coding</Button></Link>
      </div>
    );
  }
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-primary-container/30 bg-primary-container/5 px-5 py-4 flex flex-wrap items-center gap-x-10 gap-y-3">
      <div>
        <p className="text-xs text-on-surface-variant">Your rank</p>
        <p className="font-display text-2xl font-semibold tabular-nums">#{me.rank}<span className="text-sm font-medium text-on-surface-variant"> of {participants}</span></p>
      </div>
      <Figure label="Points" value={me.points} />
      <Figure label="Solved" value={me.solved} />
      <Figure label="Acceptance" value={Math.round(me.acceptanceRate)} suffix="%" />
    </motion.div>
  );
}
