import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle, Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import PageHero from "../../components/ui/page-hero";
import { SkeletonGrid } from "../../components/ui/skeleton";
import { ChatIllustration } from "../../components/illustrations";
import Toast from "../../components/ui/toast";
import ComposeModal from "../../components/pages/discussions/ComposeModal";
import DiscussionCard from "../../components/pages/discussions/DiscussionCard";
import DiscussionFilters from "../../components/pages/discussions/DiscussionFilters";
import PopularTags from "../../components/pages/discussions/PopularTags";
import { isSignedIn } from "../../lib/auth";
import { discussionsApi } from "./api";
import { withReaction } from "./reactions";

export default function DiscussionsPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState("latest");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [composeOpen, setComposeOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2600);
  }, []);

  // Wait a moment after typing before searching.
  useEffect(() => {
    const timer = setTimeout(() => setQuery(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    discussionsApi.stats().then((data) => setTags(data.stats?.tags || [])).catch(() => {});
  }, []);

  // Reload from page 1 whenever the filters change.
  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    discussionsApi.list({ tab, search: query, tag, page: 1 })
      .then((data) => { if (!cancelled) { setItems(data.discussions || []); setPages(data.pages || 1); setPage(1); } })
      .catch((error) => { if (!cancelled) notify(error.message || "Couldn't load discussions"); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [tab, query, tag, notify]);

  const loadMore = async () => {
    try {
      const data = await discussionsApi.list({ tab, search: query, tag, page: page + 1 });
      setItems((current) => [...current, ...(data.discussions || [])]);
      setPage(page + 1);
      setPages(data.pages || 1);
    } catch (error) { notify(error.message || "Couldn't load more"); }
  };

  const react = async (item, next) => {
    if (!isSignedIn()) return notify("Sign in to react");
    const id = item.id || item._id;
    const previous = item;
    setItems((rows) => rows.map((row) => ((row.id || row._id) === id ? withReaction(row, next) : row)));
    try { await discussionsApi.react(id, next); }
    catch { setItems((rows) => rows.map((row) => ((row.id || row._id) === id ? previous : row))); notify("Couldn't save your reaction"); }
  };

  const create = async (payload) => {
    const data = await discussionsApi.create(payload);
    setComposeOpen(false);
    navigate(`/discussions/${data.discussion.id}`);
  };

  const startDiscussion = () => (isSignedIn() ? setComposeOpen(true) : notify("Sign in to start a discussion"));

  return (
    <div className="flex flex-col gap-6">
      <PageHero icon={MessageCircle} title="Discussions" description="Ask, answer and share what helps." illustration={<ChatIllustration />} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <main className="flex min-w-0 flex-col gap-5">
          <DiscussionFilters
            search={search} onSearch={setSearch} tab={tab} onTab={setTab} tag={tag} onClearTag={() => setTag("")}
            action={<Button onClick={startDiscussion} className="h-12 shrink-0 px-6"><Plus className="h-4 w-4" /> New discussion</Button>}
          />

          {loading ? (
            <SkeletonGrid count={3} className="h-36" columns="grid-cols-1" />
          ) : items.length === 0 ? (
            <EmptyState
              icon={MessageCircle}
              title={query || tag ? "No matches" : "No discussions yet"}
              description={query || tag ? "Try a different search or clear the filters." : "Start the first one and help the next learner."}
              action={!query && !tag && <Button onClick={startDiscussion}>New discussion</Button>}
            />
          ) : (
            <>
              {items.map((item, i) => (
                <DiscussionCard key={item.id || item._id} item={item} index={i} onReact={(next) => react(item, next)} onTagSelect={setTag} />
              ))}
              {page < pages && <Button variant="surface" className="self-center" onClick={loadMore}>Load more</Button>}
            </>
          )}
        </main>

        <aside className="lg:sticky lg:top-24">
          <PopularTags tags={tags} active={tag} onSelect={setTag} />
        </aside>
      </div>

      {composeOpen && <ComposeModal onSubmit={create} onClose={() => setComposeOpen(false)} />}
      <Toast message={toast} />
    </div>
  );
}
