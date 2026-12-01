import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Crown, Trophy } from "lucide-react";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import FilterPills from "../../components/ui/filter-pills";
import PageHero from "../../components/ui/page-hero";
import Skeleton from "../../components/ui/skeleton";
import { TrophyIllustration } from "../../components/illustrations";
import CompareModal from "../../components/pages/leaderboard/CompareModal";
import LeaderboardStats from "../../components/pages/leaderboard/LeaderboardStats";
import Podium from "../../components/pages/leaderboard/Podium";
import StandingCard from "../../components/pages/leaderboard/StandingCard";
import TopPerformers from "../../components/pages/leaderboard/TopPerformers";
import { isSignedIn } from "../../lib/auth";
import { leaderboardApi } from "./api";

const PERIODS = [
  { id: "daily", label: "Today" },
  { id: "weekly", label: "This week" },
  { id: "all-time", label: "All time" },
];

export default function LeaderboardPage() {
  const [period, setPeriod] = useState("all-time");
  const [data, setData] = useState({ leaderboard: [], participants: 0, me: null });
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [selected, setSelected] = useState([]);
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus("loading");
    leaderboardApi.list(period)
      .then((result) => { if (!cancelled) { setData(result); setStatus("ready"); } })
      .catch(() => { if (!cancelled) setStatus("error"); });
    return () => { cancelled = true; };
  }, [period]);

  const toggle = (id) => setSelected((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length < 2 ? [...cur, id] : cur));
  const changePeriod = (id) => { setPeriod(id); setSelected([]); };
  const periodLabel = PERIODS.find((p) => p.id === period).label.toLowerCase();
  const rows = data.leaderboard;

  return (
    <div className="flex flex-col gap-6">
      <PageHero icon={Crown} label="Compete · Learn · Grow" title="Leaderboard" description="Earn points, climb the ranks and showcase your skills." illustration={<TrophyIllustration />} />

      <LeaderboardStats me={data.me} signedIn={isSignedIn()} participants={data.participants} periodLabel={periodLabel} />

      <FilterPills label="Time period" options={PERIODS} value={period} onChange={changePeriod} className="sm:self-end" />

      {status === "loading" ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" aria-busy="true"><Skeleton className="h-80" /><Skeleton className="h-80" /></div>
      ) : status === "error" ? (
        <EmptyState icon={Trophy} title="Couldn't load the leaderboard" description="Check your connection and try again." action={<Button variant="surface" onClick={() => changePeriod(period)}>Retry</Button>} />
      ) : rows.length === 0 ? (
        <EmptyState icon={Trophy} title="Nobody is ranked yet" description={`Solve a problem${period === "all-time" ? "" : ` ${periodLabel}`} to take the first spot.`} />
      ) : (
        <motion.div key={period} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            <Podium rows={rows} selected={selected} onToggle={toggle} />
            {rows.length > 1 && <p className="text-center text-xs text-outline">Tick two people to compare them.</p>}
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <TopPerformers rows={rows.slice(3)} selected={selected} onToggle={toggle} />
            <StandingCard me={data.me} participants={data.participants} />
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-inverse-surface py-2 pl-4 pr-2 text-inverse-on-surface shadow-xl">
            <span className="text-sm">{selected.length === 2 ? "2 selected" : "Pick one more"}</span>
            <Button size="sm" disabled={selected.length < 2} onClick={() => setComparing(true)}>Compare</Button>
            <Button variant="ghost" size="sm" className="text-inverse-on-surface hover:bg-white/10 hover:text-inverse-on-surface" onClick={() => setSelected([])}>Clear</Button>
          </motion.div>
        )}
      </AnimatePresence>

      {comparing && selected.length === 2 && <CompareModal a={selected[0]} b={selected[1]} onClose={() => setComparing(false)} />}
    </div>
  );
}
