import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import Toast from "../../components/ui/toast";
import Skeleton from "../../components/ui/skeleton";
import RoadmapHeader from "../../components/pages/roadmap/RoadmapHeader";
import StageList from "../../components/pages/roadmap/StageList";
import TopicDrawer from "../../components/pages/roadmap/TopicDrawer";
import { api } from "../../lib/api";
import { isSignedIn } from "../../lib/auth";
import { resolveIcon } from "./icons";

export default function RoadmapDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | notfound | error
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (message) => { setToast(message); setTimeout(() => setToast(null), 2400); };

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus("loading");
    setSelectedId(null);
    api.get(`/roadmaps/${slug}`)
      .then((payload) => { if (!cancelled) { setData(payload); setStatus("ready"); } })
      .catch((err) => { if (!cancelled) setStatus(err?.status === 404 ? "notfound" : "error"); });
    return () => { cancelled = true; };
  }, [slug, reloadKey]);

  const topics = useMemo(() => (data ? data.stages.flatMap((s) => s.topics) : []), [data]);
  const selected = topics.find((t) => t.id === selectedId) || null;

  const toggleOutcome = async (outcomeId) => {
    if (!isSignedIn()) return notify("Sign in to track your progress");
    const current = selected?.outcomes.find((o) => o.id === outcomeId);
    if (!current) return;
    try {
      const payload = await api.put(`/roadmaps/${slug}/outcomes/${encodeURIComponent(outcomeId)}`, { done: !current.done });
      setData(payload);
      const nowDone = payload.stages.flatMap((s) => s.topics).find((t) => t.id === selected.id)?.status === "completed";
      if (!current.done && nowDone) notify(`"${selected.title}" completed`);
    } catch (err) { notify(err?.data?.error || err?.message || "Couldn't save your progress"); }
  };

  if (status === "loading") return <div className="mx-auto max-w-4xl space-y-5" aria-busy="true"><Skeleton className="h-56 rounded-2xl" /><Skeleton className="h-28" /><Skeleton className="h-28" /></div>;
  if (status !== "ready") {
    return (
      <div className="max-w-xl mx-auto mt-10">
        <EmptyState
          title={status === "notfound" ? "Roadmap not found" : "Couldn't load this roadmap"}
          description={status === "notfound" ? "It may have been removed." : "Check your connection and try again."}
          action={status === "notfound"
            ? <Link to="/roadmaps"><Button variant="surface">Back to roadmaps</Button></Link>
            : <Button variant="surface" onClick={() => setReloadKey((k) => k + 1)}>Retry</Button>}
        />
      </div>
    );
  }

  const roadmap = { ...data.roadmap, icon: resolveIcon(data.roadmap.iconName) };

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <Link to="/roadmaps" className="group inline-flex items-center gap-1.5 self-start rounded-full bg-surface-container-lowest px-3.5 py-1.5 text-sm font-semibold text-on-surface-variant shadow-card transition-colors hover:text-primary">
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Roadmaps
      </Link>

      <RoadmapHeader roadmap={roadmap} stageCount={data.stages.length} onResume={() => setSelectedId(data.activeTopicId || topics[0]?.id)} />

      {data.stages.length === 0 ? (
        <EmptyState title="No topics yet" description="This roadmap is still being written." />
      ) : (
        <StageList stages={data.stages} selectedTopicId={selectedId} onSelectTopic={setSelectedId} />
      )}

      <TopicDrawer topic={selected} onClose={() => setSelectedId(null)} onToggleOutcome={toggleOutcome} />
      <Toast message={toast} />
    </div>
  );
}
