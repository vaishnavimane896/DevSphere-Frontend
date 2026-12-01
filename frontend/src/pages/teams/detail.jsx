import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import Avatar from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import EmptyState from "../../components/ui/empty-state";
import { Progress } from "../../components/ui/progress";
import Toast from "../../components/ui/toast";
import ApplicationsPanel from "../../components/pages/teams/ApplicationsPanel";
import ApplyModal from "../../components/pages/teams/ApplyModal";
import TeamFormModal from "../../components/pages/teams/TeamFormModal";
import { api } from "../../lib/api";
import { isSignedIn } from "../../lib/auth";
import { stageOf } from "./options";

const STATUS_TONE = { pending: "warning", accepted: "success", rejected: "critical" };

export default function TeamDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [team, setTeam] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | missing
  const [applyRole, setApplyRole] = useState(null);
  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message) => { setToast(message); setTimeout(() => setToast(null), 2600); }, []);
  const load = useCallback(() => api.get(`/projects/${id}`).then((d) => { setTeam(d.project); setStatus("ready"); }).catch(() => setStatus("missing")), [id]);
  useEffect(() => { load(); }, [load]);

  const run = async (action, success) => {
    try { await action(); if (success) notify(success); await load(); }
    catch (err) { notify(err.data?.error || err.message || "Something went wrong"); }
  };

  if (status === "loading") return <div className="max-w-3xl mx-auto h-64 rounded-xl bg-surface-container animate-pulse" aria-busy="true" />;
  if (status === "missing") {
    return <div className="max-w-xl mx-auto mt-10"><EmptyState title="Team not found" description="It may have been deleted." action={<Link to="/teams"><Button variant="surface">Back to teams</Button></Link>} /></div>;
  }

  const members = team.members || [];
  const isMember = team.isOwnTeam;
  const mine = team.myApplication;
  const roles = team.openPositions || [];

  const apply = (message) => api.post(`/projects/${id}/apply`, { role: applyRole, message }).then(() => { setApplyRole(null); notify("Application sent"); return load(); });
  const save = async (payload) => { await api.patch(`/projects/${id}`, payload); setEditing(false); notify("Team updated"); await load(); };
  const remove = async () => {
    if (!window.confirm("Delete this team? This can't be undone.")) return;
    try { await api.delete(`/projects/${id}`); navigate("/teams", { replace: true }); } catch (err) { notify(err.data?.error || "Couldn't delete the team"); }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <Link to="/teams" className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-on-surface self-start"><ArrowLeft className="w-4 h-4" /> Teams</Link>

      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-2"><Badge variant="neutral">{stageOf(team)}</Badge><Badge variant="neutral">{team.difficulty}</Badge></div>
          <div className="flex items-center gap-1">
            {team.isLead && <>
              <Button variant="ghost" size="sm" onClick={() => setEditing(true)}><Pencil className="w-3.5 h-3.5" /> Edit</Button>
              <Button variant="ghost" size="sm" className="hover:text-critical" onClick={remove}><Trash2 className="w-3.5 h-3.5" /> Delete</Button>
            </>}
            {isMember && !team.isLead && <Button variant="ghost" size="sm" onClick={() => window.confirm("Leave this team?") && run(() => api.post(`/projects/${id}/leave`), "You left the team")}>Leave team</Button>}
          </div>
        </div>

        <h1 className="font-display text-2xl font-semibold tracking-tight mt-3">{team.title}</h1>
        <p className="text-sm text-on-surface-variant leading-relaxed mt-2 whitespace-pre-wrap">{team.description}</p>
        {team.techStack?.length > 0 && <div className="flex flex-wrap gap-1.5 mt-4">{team.techStack.map((t) => <Badge key={t} variant="code">{t}</Badge>)}</div>}
        {team.progress?.percent > 0 && (
          <div className="mt-5">
            <div className="flex justify-between text-xs text-on-surface-variant mb-1.5"><span>Progress</span><span className="tabular-nums">{team.progress.percent}%</span></div>
            <Progress value={team.progress.percent} className="h-1.5" />
          </div>
        )}
      </Card>

      <Card className="p-6">
        <h2 className="font-display font-semibold">Team <span className="text-on-surface-variant font-normal">({members.length || 1})</span></h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {(members.length ? members : [team.lead]).map((m) => (
            <li key={m._id} className="flex items-center gap-3">
              <Avatar name={m.name} src={m.avatar} size="md" />
              <div className="min-w-0"><p className="text-sm font-medium truncate">{m.name}</p><p className="text-xs text-on-surface-variant">{String(m._id) === String(team.lead._id) ? "Lead" : "Member"}</p></div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <h2 className="font-display font-semibold">Open roles</h2>
        {mine && <p className="mt-2 text-sm text-on-surface-variant flex items-center gap-2">Your application for {mine.role}: <Badge variant={STATUS_TONE[mine.status]} className="capitalize">{mine.status}</Badge>
          {mine.status === "pending" && <button type="button" onClick={() => run(() => api.delete(`/projects/${id}/apply`), "Application withdrawn")} className="text-xs text-primary font-semibold hover:underline">Withdraw</button>}</p>}
        {roles.length === 0 ? <p className="text-sm text-on-surface-variant mt-3">No open roles right now.</p> : (
          <ul className="mt-3 divide-y divide-outline-variant/50">
            {roles.map((r) => (
              <li key={r.role} className="flex items-center justify-between gap-3 py-3">
                <div><p className="text-sm font-medium">{r.role}</p><p className="text-xs text-on-surface-variant">{r.slots}</p></div>
                {!isMember && !mine && <Button size="sm" variant="surface" onClick={() => (isSignedIn() ? setApplyRole(r.role) : notify("Sign in to apply"))}>Apply</Button>}
              </li>
            ))}
          </ul>
        )}
      </Card>

      {team.isLead && <ApplicationsPanel applications={team.applications || []} onReview={(app, next) => run(() => api.patch(`/projects/${id}/applications/${app.id}`, { status: next }), next === "accepted" ? "Added to the team" : "Application declined")} />}

      {applyRole && <ApplyModal role={applyRole} onSubmit={apply} onClose={() => setApplyRole(null)} />}
      {editing && <TeamFormModal initial={team} onSubmit={save} onClose={() => setEditing(false)} />}
      <Toast message={toast} />
    </div>
  );
}
