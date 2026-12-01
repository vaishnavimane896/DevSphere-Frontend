import { useState } from "react";
import { FiArrowDown, FiArrowUp, FiChevronDown, FiPlus, FiTrash2 } from "react-icons/fi";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { ConfirmModal } from "./AdminUI";
import { ICON_NAMES } from "../../pages/roadmap/icons";

const move = (list, i, dir) => { const j = i + dir; if (j < 0 || j >= list.length) return list; const next = [...list]; [next[i], next[j]] = [next[j], next[i]]; return next; };
const replaceAt = (list, i, patch) => list.map((item, idx) => (idx === i ? { ...item, ...patch } : item));

const blankTopic = () => ({ title: "", description: "", level: "", duration: "", practiceSlug: "", outcomes: [{ label: "" }], resources: [] });
const blankStage = () => ({ title: "", topics: [blankTopic()] });

function IconButton({ label, onClick, children, danger }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={`grid h-8 w-8 place-items-center rounded-lg text-outline transition-all hover:scale-110 ${danger ? "hover:bg-critical-container hover:text-critical" : "hover:bg-primary-fixed hover:text-primary"}`}>{children}</button>
  );
}

function TopicEditor({ topic, onChange, onMove, onDelete }) {
  const setOutcome = (i, label) => onChange({ outcomes: replaceAt(topic.outcomes, i, { label }) });
  const setResource = (i, patch) => onChange({ resources: replaceAt(topic.resources, i, patch) });
  return (
    <details className="group rounded-xl border border-outline-variant/70 bg-surface-container-lowest shadow-xs transition-shadow open:shadow-md" open={!topic.id}>
      <summary className="flex items-center gap-2 px-3 py-2.5 cursor-pointer list-none">
        <FiChevronDown className="h-4 w-4 shrink-0 text-outline transition-transform group-open:rotate-180" /><span className="min-w-0 flex-1 truncate text-sm font-semibold">{topic.title || "New topic"}</span>
        <span className="hidden text-xs text-outline sm:inline">{topic.outcomes.filter((o) => o.label?.trim()).length} checklist items</span>
        <span onClick={(e) => e.preventDefault()} className="flex">
          <IconButton label="Move up" onClick={() => onMove(-1)}><FiArrowUp className="w-3.5 h-3.5" /></IconButton>
          <IconButton label="Move down" onClick={() => onMove(1)}><FiArrowDown className="w-3.5 h-3.5" /></IconButton>
          <IconButton label="Delete topic" onClick={onDelete} danger><FiTrash2 className="w-3.5 h-3.5" /></IconButton>
        </span>
      </summary>
      <div className="p-3 pt-1 space-y-3 border-t border-outline-variant/50">
        <Input placeholder="Topic title" value={topic.title} onChange={(e) => onChange({ title: e.target.value })} />
        <Textarea rows={2} placeholder="What will the learner understand after this topic?" value={topic.description} onChange={(e) => onChange({ description: e.target.value })} />
        <div className="grid gap-3 sm:grid-cols-3">
          <Input placeholder="Level (e.g. Beginner)" value={topic.level} onChange={(e) => onChange({ level: e.target.value })} />
          <Input placeholder="Duration (e.g. 2 hrs)" value={topic.duration} onChange={(e) => onChange({ duration: e.target.value })} />
          <Input placeholder="Practice problem slug" value={topic.practiceSlug} onChange={(e) => onChange({ practiceSlug: e.target.value })} />
        </div>

        <div>
          <p className="mb-1.5 text-[13px] font-semibold">Checklist <span className="text-outline font-normal">(a topic is done when all are ticked)</span></p>
          <div className="space-y-1.5">
            {topic.outcomes.map((o, i) => (
              <div key={o.id || i} className="flex items-center gap-1.5">
                <Input placeholder="e.g. Explain closures in your own words" value={o.label} onChange={(e) => setOutcome(i, e.target.value)} className="h-10" />
                <IconButton label="Remove" onClick={() => onChange({ outcomes: topic.outcomes.filter((_, idx) => idx !== i) })} danger><FiTrash2 className="w-3.5 h-3.5" /></IconButton>
              </div>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange({ outcomes: [...topic.outcomes, { label: "" }] })}><FiPlus className="w-3.5 h-3.5" /> Add item</Button>
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-[13px] font-semibold">Reading links <span className="text-outline font-normal">(optional)</span></p>
          <div className="space-y-1.5">
            {topic.resources.map((r, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <Input placeholder="Title" value={r.title} onChange={(e) => setResource(i, { title: e.target.value })} className="h-10" />
                <Input placeholder="https://…" value={r.url} onChange={(e) => setResource(i, { url: e.target.value })} className="h-10" />
                <IconButton label="Remove" onClick={() => onChange({ resources: topic.resources.filter((_, idx) => idx !== i) })} danger><FiTrash2 className="w-3.5 h-3.5" /></IconButton>
              </div>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange({ resources: [...topic.resources, { title: "", url: "", type: "article" }] })}><FiPlus className="w-3.5 h-3.5" /> Add link</Button>
          </div>
        </div>
      </div>
    </details>
  );
}

/**
 * Visual roadmap editor: details, then stages, topics, checklist items and reading links.
 * Existing ids are kept (so learners keep their progress); new ones are generated by the server.
 */
export default function RoadmapBuilder({ initial, onSubmit, onClose }) {
  const editing = Boolean(initial);
  const [form, setForm] = useState({
    title: initial?.title || "", tagline: initial?.tagline || "", level: initial?.level || "Beginner",
    summary: initial?.summary || "", iconName: initial?.iconName || "Code2",
    stages: (initial?.stages || []).map((s) => ({ ...s, topics: (s.topics || []).map((t) => ({ ...blankTopic(), ...t, outcomes: t.outcomes || [], resources: t.resources || [] })) })),
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmStage, setConfirmStage] = useState(null);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setStages = (fn) => setForm((f) => ({ ...f, stages: fn(f.stages) }));
  const patchTopic = (si, ti, patch) => setStages((st) => replaceAt(st, si, { topics: replaceAt(st[si].topics, ti, patch) }));

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try { await onSubmit(form); }
    catch (err) { setError(err.message || "Couldn't save the roadmap"); setBusy(false); }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit roadmap" : "Create roadmap"}</DialogTitle>
          <DialogDescription>Details first, then stages and topics. Existing topics keep learners' progress.</DialogDescription>
        </DialogHeader>
        <DialogBody>
      <form id="roadmap-form" onSubmit={submit} className="space-y-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2"><Label htmlFor="r-title">Title <span className="text-critical">*</span></Label><Input id="r-title" required value={form.title} onChange={set("title")} placeholder="Full-stack web development" /></div>
          <div className="space-y-2 sm:col-span-2"><Label htmlFor="r-tagline">One-line tagline</Label><Input id="r-tagline" value={form.tagline} onChange={set("tagline")} placeholder="Shown on the roadmap card" /></div>
          <div className="space-y-2"><Label>Level</Label>
            <Select value={form.level} onValueChange={(v) => setForm((f) => ({ ...f, level: v }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["Beginner", "Intermediate", "Advanced"].map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-2"><Label>Icon</Label>
            <Select value={form.iconName} onValueChange={(v) => setForm((f) => ({ ...f, iconName: v }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{ICON_NAMES.map((n) => <SelectItem key={n} value={n}>{n}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-2 sm:col-span-2"><Label htmlFor="r-summary">Summary</Label><Textarea id="r-summary" rows={3} value={form.summary} onChange={set("summary")} placeholder="What will a learner be able to do after finishing?" /></div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-lg font-extrabold">Stages</h3>
          {form.stages.map((stage, si) => (
            <div key={stage.id || si} className="space-y-3 rounded-2xl border border-outline-variant/70 bg-primary-fixed/30 p-4">
              <div className="flex items-center gap-1.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-extrabold tabular-nums text-on-primary shadow-glow">{si + 1}</span>
                <Input placeholder="Stage title (e.g. Foundations)" value={stage.title} onChange={(e) => setStages((st) => replaceAt(st, si, { title: e.target.value }))} className="h-10" />
                <IconButton label="Move stage up" onClick={() => setStages((st) => move(st, si, -1))}><FiArrowUp className="w-4 h-4" /></IconButton>
                <IconButton label="Move stage down" onClick={() => setStages((st) => move(st, si, 1))}><FiArrowDown className="w-4 h-4" /></IconButton>
                <IconButton label="Delete stage" onClick={() => setConfirmStage(si)} danger><FiTrash2 className="w-4 h-4" /></IconButton>
              </div>
              <div className="space-y-2">
                {stage.topics.map((topic, ti) => (
                  <TopicEditor
                    key={topic.id || ti}
                    topic={topic}
                    onChange={(patch) => patchTopic(si, ti, patch)}
                    onMove={(dir) => setStages((st) => replaceAt(st, si, { topics: move(st[si].topics, ti, dir) }))}
                    onDelete={() => setStages((st) => replaceAt(st, si, { topics: st[si].topics.filter((_, i) => i !== ti) }))}
                  />
                ))}
                <Button type="button" variant="surface" size="sm" onClick={() => setStages((st) => replaceAt(st, si, { topics: [...st[si].topics, blankTopic()] }))}><FiPlus className="w-3.5 h-3.5" /> Add topic</Button>
              </div>
            </div>
          ))}
          <Button type="button" variant="surface" onClick={() => setStages((st) => [...st, blankStage()])}><FiPlus className="w-4 h-4" /> Add stage</Button>
        </div>

        {error && <p role="alert" className="rounded-xl bg-error-container px-4 py-3 text-sm font-medium text-on-error-container">{error}</p>}
      </form>
        </DialogBody>
        <DialogFooter>
          <Button type="button" variant="surface" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="roadmap-form" disabled={busy || !form.title.trim()}>{busy ? "Saving…" : "Save roadmap"}</Button>
        </DialogFooter>
      </DialogContent>
      <ConfirmModal open={confirmStage !== null} title="Delete this stage?" message="The stage and all of its topics will be removed when you save." onClose={() => setConfirmStage(null)} onConfirm={() => { setStages((st) => st.filter((_, i) => i !== confirmStage)); setConfirmStage(null); }} />
    </Dialog>
  );
}
