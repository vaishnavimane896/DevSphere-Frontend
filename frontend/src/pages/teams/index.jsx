import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Plus, Search, Users } from "lucide-react";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import PageHeader from "../../components/ui/page-header";
import Toast from "../../components/ui/toast";
import TeamCard from "../../components/pages/teams/TeamCard";
import TeamFormModal from "../../components/pages/teams/TeamFormModal";
import { api } from "../../lib/api";
import { isSignedIn } from "../../lib/auth";
import { cn } from "../../utils/cn";
import { STAGES } from "./options";

const normalize = (p) => ({ ...p, id: p._id || p.id });

/** "Teams": find people to build with, or manage your own team. */
export default function TeamsPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const mineOnly = params.get("mine") === "1";
  const [teams, setTeams] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("");
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (message) => { setToast(message); setTimeout(() => setToast(null), 2600); };

  useEffect(() => {
    let cancelled = false;
    api.get("/projects")
      .then((data) => { if (!cancelled) { setTeams((data.projects || []).map(normalize)); setStatus("ready"); } })
      .catch(() => !cancelled && setStatus("error"));
    return () => { cancelled = true; };
  }, [reloadKey]);

  const shown = useMemo(() => {
    const term = query.trim().toLowerCase();
    return teams.filter((t) => (!mineOnly || t.isOwnTeam) && (!stage || t.status?.stage === stage) && (!term || `${t.title} ${t.description} ${(t.techStack || []).join(" ")}`.toLowerCase().includes(term)));
  }, [teams, query, stage, mineOnly]);

  const create = async (payload) => {
    const result = await api.post("/projects", payload);
    setCreating(false);
    navigate(`/teams/${result.project._id || result.project.id}`);
  };

  const setTab = (mine) => setParams(mine ? { mine: "1" } : {});

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <PageHeader
        title="Teams"
        description="Find people to build with, or start your own team."
        action={<Button variant="primary" onClick={() => (isSignedIn() ? setCreating(true) : notify("Sign in to start a team"))}><Plus className="w-4 h-4" /> Start a team</Button>}
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="inline-flex rounded-lg bg-surface-container p-0.5 self-start" role="group" aria-label="Which teams">
          {[[false, "All teams"], [true, "My teams"]].map(([mine, label]) => (
            <button key={label} type="button" onClick={() => setTab(mine)} aria-pressed={mineOnly === mine} className={cn("h-9 px-4 rounded-md text-[13px] font-medium transition-colors", mineOnly === mine ? "bg-surface-container-lowest shadow-xs text-on-surface" : "text-on-surface-variant hover:text-on-surface")}>{label}</button>
          ))}
        </div>
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline pointer-events-none" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search teams" aria-label="Search teams" className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-sm outline-none hover:border-outline focus:border-primary-container focus:ring-4 focus:ring-primary-container/15" />
        </div>
        <select value={stage} onChange={(e) => setStage(e.target.value)} aria-label="Stage" className="h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm outline-none focus:border-primary-container">
          <option value="">Any stage</option>
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {status === "loading" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">{[0, 1, 2].map((n) => <div key={n} className="h-52 rounded-xl bg-surface-container animate-pulse" />)}</div>
      ) : status === "error" ? (
        <EmptyState icon={Users} title="Couldn't load teams" description="Check your connection and try again." action={<Button variant="surface" onClick={() => { setStatus("loading"); setReloadKey((k) => k + 1); }}>Retry</Button>} />
      ) : shown.length === 0 ? (
        <EmptyState icon={Users} title={mineOnly ? "You're not on a team yet" : teams.length ? "No matches" : "No teams yet"} description={mineOnly ? "Join one from All teams, or start your own." : teams.length ? "Try a different search or stage." : "Start the first team and invite people to join."} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map((t, i) => <TeamCard key={t.id} team={t} index={i} />)}</div>
      )}

      {creating && <TeamFormModal onSubmit={create} onClose={() => setCreating(false)} />}
      <Toast message={toast} />
    </div>
  );
}
