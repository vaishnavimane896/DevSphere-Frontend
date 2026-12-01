import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import Modal from "../../ui/modal";
import { Textarea } from "../../ui/textarea";
import { DIFFICULTIES, STAGES, slotsLabel, stageOf } from "../../../pages/teams/options";

const selectClass = "mt-1.5 w-full h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm outline-none focus:border-primary-container focus:ring-4 focus:ring-primary-container/15";

/** Start a team (no `initial`) or edit one. `onSubmit(payload)` may throw; the message shows inline. */
export default function TeamFormModal({ initial, onSubmit, onClose }) {
  const editing = Boolean(initial);
  const [form, setForm] = useState({
    title: initial?.title || "",
    description: initial?.description || "",
    techStack: (initial?.techStack || []).join(", "),
    difficulty: initial?.difficulty || "Intermediate",
    stage: initial ? stageOf(initial) : "Ideation",
    percent: initial?.progress?.percent ?? 0,
  });
  const [roles, setRoles] = useState((initial?.openPositions || []).map((p) => ({ role: p.role, count: parseInt(p.slots, 10) || 1 })));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));
  const setRole = (i, patch) => setRoles((list) => list.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit({
        title: form.title,
        description: form.description,
        techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean),
        difficulty: form.difficulty,
        stage: form.stage,
        ...(editing ? { percent: Number(form.percent) } : {}),
        status: { stage: form.stage, label: form.stage },
        openPositions: roles.filter((r) => r.role.trim()).map((r) => ({ role: r.role.trim(), slots: slotsLabel(r.count) })),
      });
    } catch (err) { setError(err.data?.error || err.message || "Something went wrong"); setBusy(false); }
  };

  return (
    <Modal title={editing ? "Edit team" : "Start a team"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block"><span className="text-[13px] font-medium">Project name</span><Input required value={form.title} onChange={set("title")} className="mt-1.5" /></label>
        <label className="block"><span className="text-[13px] font-medium">What are you building?</span><Textarea required rows={4} value={form.description} onChange={set("description")} className="mt-1.5" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="text-[13px] font-medium">Stage</span><select value={form.stage} onChange={set("stage")} className={selectClass}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label className="block"><span className="text-[13px] font-medium">Difficulty</span><select value={form.difficulty} onChange={set("difficulty")} className={selectClass}>{DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}</select></label>
        </div>
        {editing && (
          <label className="block">
            <span className="text-[13px] font-medium">Progress: {form.percent}%</span>
            <input type="range" min={0} max={100} step={5} value={form.percent} onChange={set("percent")} className="mt-2 w-full accent-[var(--color-primary-container)]" />
          </label>
        )}
        <label className="block"><span className="text-[13px] font-medium">Tech stack <span className="text-outline font-normal">(comma separated)</span></span><Input value={form.techStack} onChange={set("techStack")} placeholder="React, Node.js, MongoDB" className="mt-1.5" /></label>

        <div>
          <span className="text-[13px] font-medium">Who are you looking for?</span>
          <div className="mt-1.5 space-y-2">
            {roles.map((r, i) => (
              <div key={i} className="flex items-center gap-2">
                <Input value={r.role} onChange={(e) => setRole(i, { role: e.target.value })} placeholder="e.g. Frontend developer" className="flex-1" />
                <Input type="number" min={1} max={9} value={r.count} onChange={(e) => setRole(i, { count: Math.max(1, Number(e.target.value) || 1) })} className="w-20" aria-label="Number of people" />
                <button type="button" onClick={() => setRoles((l) => l.filter((_, idx) => idx !== i))} aria-label="Remove role" className="p-2 rounded-lg text-outline hover:text-critical hover:bg-critical-container"><X className="w-4 h-4" /></button>
              </div>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={() => setRoles((l) => [...l, { role: "", count: 1 }])}><Plus className="w-4 h-4" /> Add a role</Button>
          </div>
        </div>

        {error && <p role="alert" className="text-sm text-error">{error}</p>}
        <div className="flex justify-end gap-2 pt-1"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit" variant="primary" disabled={busy}>{busy ? "Saving…" : editing ? "Save changes" : "Create team"}</Button></div>
      </form>
    </Modal>
  );
}
