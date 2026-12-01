import { Link } from "react-router-dom";
import { BarChart3, CheckCircle2, Star, Users } from "lucide-react";
import StatCard from "../../ui/stat-card";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";

/** Four headline cards. Personal ones need a signed-in user who is ranked for the period. */
export default function LeaderboardStats({ me, signedIn, participants, periodLabel }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard index={0} icon={Users} tone="primary" label="Total users" value={participants} />
      {signedIn && me ? (
        <>
          <StatCard index={1} icon={CheckCircle2} tone="primary" label="Your rank" value={`#${me.rank}`} />
          <StatCard index={2} icon={BarChart3} tone="sky" label="Solved problems" value={me.solved} />
          <StatCard index={3} icon={Star} tone="amber" label="Acceptance" value={Math.round(me.acceptanceRate)} suffix="%" />
        </>
      ) : (
        <Card className="col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-3 p-5 border-dashed">
          <p className="text-sm text-on-surface-variant">
            {signedIn ? `You're not ranked for ${periodLabel} yet. Solve a problem to join.` : "Sign in to see where you stand."}
          </p>
          <Link to={signedIn ? "/coding" : "/login"}><Button size="sm">{signedIn ? "Start coding" : "Sign in"}</Button></Link>
        </Card>
      )}
    </div>
  );
}
