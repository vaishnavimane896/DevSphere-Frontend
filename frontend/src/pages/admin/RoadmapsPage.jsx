import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiBookOpen, FiEdit2, FiLayers, FiMap, FiTrash2 } from "react-icons/fi";
import { Badge } from "../../components/ui/badge";
import { Card } from "../../components/ui/card";
import EmptyState from "../../components/ui/empty-state";
import { SkeletonGrid } from "../../components/ui/skeleton";
import { Hint } from "../../components/ui/tooltip";
import Toast from "../../components/ui/toast";
import IconTile from "../../components/ui/icon-tile";
import { AddButton, ConfirmModal, FilterTabs, PageHeader, SearchBox, StatCard, StatGrid, useToast } from "../../components/admin/AdminUI";
import RoadmapBuilder from "../../components/admin/RoadmapBuilder";
import { api } from "../../lib/api";
import { resolveIcon } from "../roadmap/icons";

const LEVEL_VARIANT = { Beginner: "success", Intermediate: "info", Advanced: "warning" };

export default function RoadmapsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All");
  const [editor, setEditor] = useState(null); // { row? }
  const [deleting, setDeleting] = useState(null);
  const [toast, notify] = useToast();

  const load = () => api.get("/admin/roadmaps").then((r) => setRows(r.rows || [])).catch((e) => notify(e.message, "error")).finally(() => setLoading(false));
  // Load once on mount.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => rows.filter((r) => (level === "All" || r.level === level) && (!query || `${r.title} ${r.tagline}`.toLowerCase().includes(query.toLowerCase()))), [rows, query, level]);
  const topics = rows.reduce((n, r) => n + (r.topicCount || 0), 0);

  const save = async (values) => {
    if (editor.row) await api.patch(`/admin/roadmaps/${editor.row.id}`, values);
    else await api.post("/admin/roadmaps", values);
    setEditor(null);
    notify(editor.row ? "Roadmap saved" : "Roadmap created");
    await load();
  };
  const remove = async () => {
    try { await api.delete(`/admin/roadmaps/${deleting.id}`); setRows((old) => old.filter((x) => x.id !== deleting.id)); setDeleting(null); notify("Roadmap deleted"); }
    catch (e) { notify(e.message, "error"); }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader icon={FiMap} title="Roadmaps" subtitle="Build learning paths: stages, topics, checklists and reading links." action={<AddButton onClick={() => setEditor({})}>Create roadmap</AddButton>} />
      <StatGrid cols={3}>
        <StatCard index={0} icon={FiMap} label="Roadmaps" value={rows.length} />
        <StatCard index={1} icon={FiLayers} label="Stages" value={rows.reduce((n, r) => n + (r.stageCount || 0), 0)} tone="sky" />
        <StatCard index={2} icon={FiBookOpen} label="Topics" value={topics} tone="mint" />
      </StatGrid>

      <Card className="flex flex-col justify-between gap-3 p-4 md:flex-row md:items-center">
        <FilterTabs tabs={["All", "Beginner", "Intermediate", "Advanced"]} value={level} onChange={setLevel} />
        <SearchBox value={query} onChange={setQuery} placeholder="Search roadmaps" className="w-full md:w-72" />
      </Card>

      {loading ? <SkeletonGrid count={6} className="h-44" columns="sm:grid-cols-2 xl:grid-cols-3" /> : filtered.length === 0 ? (
        <EmptyState icon={FiMap} title={rows.length ? "No roadmaps match your filters" : "No roadmaps yet"} description={rows.length ? "Try a different level or search term." : "Create the first learning path for your members."} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}>
              <Card interactive className="group flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={resolveIcon(r.iconName)} size="md" className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                  <Badge variant={LEVEL_VARIANT[r.level] ?? "neutral"}>{r.level || "General"}</Badge>
                </div>
                <h2 className="mt-4 font-display text-lg font-extrabold leading-snug">{r.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-on-surface-variant">{r.tagline || r.summary || "No description yet."}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="flex items-center gap-3 text-xs font-semibold text-on-surface-variant">
                    <span className="inline-flex items-center gap-1"><FiLayers className="h-3.5 w-3.5" />{r.stageCount || 0}</span>
                    <span className="inline-flex items-center gap-1"><FiBookOpen className="h-3.5 w-3.5" />{r.topicCount || 0}</span>
                  </span>
                  <div className="flex gap-1 opacity-70 transition-opacity group-hover:opacity-100">
                    <Hint label="Edit"><button type="button" aria-label="Edit roadmap" onClick={() => setEditor({ row: r })} className="grid h-9 w-9 place-items-center rounded-xl text-primary transition-all hover:scale-110 hover:bg-primary-fixed"><FiEdit2 className="h-4 w-4" /></button></Hint>
                    <Hint label="Delete"><button type="button" aria-label="Delete roadmap" onClick={() => setDeleting(r)} className="grid h-9 w-9 place-items-center rounded-xl text-critical transition-all hover:scale-110 hover:bg-critical-container"><FiTrash2 className="h-4 w-4" /></button></Hint>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {editor && <RoadmapBuilder initial={editor.row} onSubmit={save} onClose={() => setEditor(null)} />}
      <ConfirmModal open={!!deleting} onClose={() => setDeleting(null)} onConfirm={remove} message={`“${deleting?.title || "This roadmap"}” and its learners' progress will be removed permanently.`} />
      <Toast message={toast?.message} tone={toast?.tone} />
    </div>
  );
}
