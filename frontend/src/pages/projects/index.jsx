import { useEffect, useMemo, useState } from "react";
import { FolderGit2, Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import PageHero from "../../components/ui/page-hero";
import SearchField from "../../components/ui/search-field";
import FilterPills from "../../components/ui/filter-pills";
import { SkeletonGrid } from "../../components/ui/skeleton";
import { ProjectsIllustration } from "../../components/illustrations";
import Toast from "../../components/ui/toast";
import LibraryCard from "../../components/pages/projects/LibraryCard";
import ProjectPreviewModal from "../../components/pages/projects/ProjectPreviewModal";
import ShareProjectModal from "../../components/pages/projects/ShareProjectModal";
import { api } from "../../lib/api";
import { isSignedIn } from "../../lib/auth";

const normalize = (item) => ({ ...item, tags: item.tags || [] });

/** "Explore projects": finished projects to browse. Looking for teammates lives on /teams. */
export default function ExploreProjectsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All");
  const [preview, setPreview] = useState(null);
  const [sharing, setSharing] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (message) => { setToast(message); setTimeout(() => setToast(null), 2600); };

  useEffect(() => {
    let cancelled = false;
    api.get("/library")
      .then((data) => { if (!cancelled) { setItems((data.items || []).map(normalize)); setStatus("ready"); } })
      .catch(() => !cancelled && setStatus("error"));
    return () => { cancelled = true; };
  }, [reloadKey]);

  const languages = useMemo(() => [...new Set(items.map((p) => p.language))].sort(), [items]);
  const shown = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.filter((p) => (language === "All" || p.language === language) && (!term || `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(term)));
  }, [items, query, language]);

  const like = async (project) => {
    if (!isSignedIn()) return notify("Sign in to like projects");
    setItems((rows) => rows.map((r) => (r.id === project.id ? { ...r, liked: !r.liked, likeCount: r.likeCount + (r.liked ? -1 : 1) } : r)));
    try { await api.post(`/library/${project.id}/like`); }
    catch { setItems((rows) => rows.map((r) => (r.id === project.id ? project : r))); notify("Couldn't save your like"); }
  };

  const share = async (form) => {
    const result = await api.post("/library", form);
    setSharing(false);
    setReloadKey((k) => k + 1);
    notify(result.pending ? "Thanks! It will appear once it's reviewed." : "Project published");
  };

  const remove = async (project) => {
    if (!window.confirm("Delete this project?")) return;
    try { await api.delete(`/library/${project.id}`); setPreview(null); setReloadKey((k) => k + 1); notify("Project deleted"); }
    catch (err) { notify(err.data?.error || "Couldn't delete the project"); }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHero title="Explore projects" description="See what others have built and borrow ideas." illustration={<ProjectsIllustration />} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchField value={query} onChange={setQuery} placeholder="Search projects" className="flex-1" />
        <Button className="h-12 shrink-0 px-6" onClick={() => (isSignedIn() ? setSharing(true) : notify("Sign in to share a project"))}><Plus className="h-4 w-4" /> Share a project</Button>
      </div>
      {languages.length > 1 && (
        <FilterPills label="Language" value={language} onChange={setLanguage} options={[{ id: "All", label: "All" }, ...languages.map((l) => ({ id: l, label: l }))]} />
      )}

      {status === "loading" ? (
        <SkeletonGrid count={6} className="h-56" columns="md:grid-cols-2 xl:grid-cols-3" />
      ) : status === "error" ? (
        <EmptyState icon={FolderGit2} title="Couldn't load projects" description="Check your connection and try again." action={<Button variant="surface" onClick={() => { setStatus("loading"); setReloadKey((k) => k + 1); }}>Retry</Button>} />
      ) : shown.length === 0 ? (
        <EmptyState icon={FolderGit2} title={items.length ? "No matches" : "Nothing here yet"} description={items.length ? "Try a different search or language." : "Be the first to share a project."} />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{shown.map((p, i) => <LibraryCard key={p.id} project={p} index={i} onOpen={setPreview} onLike={like} />)}</div>
      )}

      {preview && <ProjectPreviewModal project={preview} onClose={() => setPreview(null)} onDelete={remove} />}
      {sharing && <ShareProjectModal onSubmit={share} onClose={() => setSharing(false)} />}
      <Toast message={toast} />
    </div>
  );
}
