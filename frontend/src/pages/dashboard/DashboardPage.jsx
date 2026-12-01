import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code2, Flame, LayoutGrid, Medal } from "lucide-react";
import EmptyState from "../../components/ui/empty-state";
import Skeleton from "../../components/ui/skeleton";
import StatCard from "../../components/ui/stat-card";
import { Button } from "../../components/ui/button";
import EventsCard from "../../components/pages/dashboard/EventsCard";
import LearningCard from "../../components/pages/dashboard/LearningCard";
import QuickActions from "../../components/pages/dashboard/QuickActions";
import WelcomeHero from "../../components/pages/dashboard/WelcomeHero";
import { api } from "../../lib/api";
import { isSignedIn } from "../../lib/auth";
import { resetUserData } from "../../lib/userStore";

export default function DashboardPage() {
  const signedIn = isSignedIn();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState(signedIn ? "loading" : "guest"); // loading | ready | error | guest

  useEffect(() => {
    if (!signedIn) return;
    let cancelled = false;
    api.get("/me/dashboard")
      .then((result) => { if (!cancelled) { setData(result); setStatus("ready"); } })
      .catch((err) => {
        if (cancelled) return;
        // A rejected token means the session expired: clear it so the sign-in prompt shows (and /login works again).
        if (err?.status === 401) { resetUserData(); setStatus("guest"); } else setStatus("error");
      });
    return () => { cancelled = true; };
  }, [signedIn]);

  if (status === "guest") {
    return (
      <div className="mx-auto mt-10 max-w-xl">
        <EmptyState icon={LayoutGrid} title="Sign in to see your dashboard" description="Your progress, streak and rank show up here." action={<Link to="/login"><Button>Sign in</Button></Link>} />
      </div>
    );
  }
  if (status === "error") {
    return <div className="mx-auto mt-10 max-w-xl"><EmptyState icon={LayoutGrid} title="Couldn't load your dashboard" description="Check your connection and refresh the page." action={<Button variant="surface" onClick={() => window.location.reload()}>Refresh</Button>} /></div>;
  }
  if (status === "loading") {
    return (
      <div className="flex flex-col gap-6" aria-busy="true">
        <Skeleton className="h-44 rounded-2xl" />
        <div className="grid gap-4 sm:grid-cols-3">{[0, 1, 2].map((n) => <Skeleton key={n} className="h-36" />)}</div>
        <Skeleton className="h-56" />
      </div>
    );
  }

  const { user, stats, learning, events } = data;
  const first = user.name?.split(" ")[0] || "there";

  return (
    <div className="flex flex-col gap-6">
      <WelcomeHero name={first} learning={learning} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard index={0} icon={Code2} tone="primary" label="Problems solved" value={stats.solved} note={stats.solved === 0 ? "Solve one to join the leaderboard" : undefined} />
        <StatCard index={1} icon={Medal} tone="amber" label="Leaderboard rank" value={stats.rank ? `#${stats.rank}` : "–"} hint={stats.rank ? `of ${stats.participants}` : undefined} />
        <StatCard index={2} icon={Flame} tone="rose" label="Day streak" value={stats.streak} />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <LearningCard learning={learning} />
        <EventsCard events={events} />
      </div>

      <QuickActions />
    </div>
  );
}
