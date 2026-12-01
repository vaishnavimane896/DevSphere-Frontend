import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Eye, Pencil, Trash2 } from "lucide-react";
import Avatar from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import Toast from "../../components/ui/toast";
import Skeleton from "../../components/ui/skeleton";
import FilterPills from "../../components/ui/filter-pills";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Card } from "../../components/ui/card";
import ComposeModal from "../../components/pages/discussions/ComposeModal";
import { authorName } from "./helpers";
import FormattedText from "../../components/pages/discussions/FormattedText";
import ReactionBar from "../../components/pages/discussions/ReactionBar";
import ReplyCard from "../../components/pages/discussions/ReplyCard";
import ReplyForm from "../../components/pages/discussions/ReplyForm";
import TagList from "../../components/pages/discussions/TagList";
import { isSignedIn } from "../../lib/auth";
import { timeAgo } from "../../utils/formatDate";
import { discussionsApi } from "./api";
import HelpfulnessMeter from "../../components/pages/discussions/HelpfulnessMeter";
import { helpfulnessOf, qualityScore, VERDICTS, withReaction } from "./reactions";

export default function DiscussionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [discussion, setDiscussion] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | missing
  const [sort, setSort] = useState("best");
  const [filter, setFilter] = useState("all"); // all | helpful | mixed | not_helpful
  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState(null);
  const signedIn = isSignedIn();

  const notify = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus("loading");
    discussionsApi.get(id)
      .then((data) => { if (!cancelled) { setDiscussion(data.discussion); setStatus("ready"); } })
      .catch(() => { if (!cancelled) setStatus("missing"); });
    return () => { cancelled = true; };
  }, [id]);

  // Accepted reply first, then best-rated or newest.
  const allReplies = useMemo(() => {
    const list = [...(discussion?.answers || [])];
    list.sort((a, b) => {
      if (a.accepted !== b.accepted) return a.accepted ? -1 : 1;
      return sort === "best" ? qualityScore(b) - qualityScore(a) || (b.votes || 0) - (a.votes || 0) || new Date(a.createdAt) - new Date(b.createdAt) : new Date(b.createdAt) - new Date(a.createdAt);
    });
    return list;
  }, [discussion, sort]);

  // How many replies fall in each class, for the filter chips.
  const counts = useMemo(() => {
    const out = { all: allReplies.length, helpful: 0, mixed: 0, not_helpful: 0 };
    for (const reply of allReplies) { const v = helpfulnessOf(reply).verdict; if (out[v] !== undefined) out[v] += 1; }
    return out;
  }, [allReplies]);

  const replies = filter === "all" ? allReplies : allReplies.filter((reply) => helpfulnessOf(reply).verdict === filter);

  const needSignIn = (message) => { if (signedIn) return false; notify(message); return true; };

  const reactToPost = async (next) => {
    if (needSignIn("Sign in to react")) return;
    const previous = discussion;
    setDiscussion((d) => withReaction(d, next));
    try { await discussionsApi.react(id, next); }
    catch { setDiscussion(previous); notify("Couldn't save your reaction"); }
  };

  const reactToReply = async (reply, next) => {
    if (needSignIn("Sign in to react")) return;
    const previous = discussion;
    setDiscussion((d) => ({ ...d, answers: d.answers.map((a) => (a._id === reply._id ? withReaction(a, next) : a)) }));
    try { await discussionsApi.reactToReply(id, reply._id, next); }
    catch { setDiscussion(previous); notify("Couldn't save your reaction"); }
  };

  const postReply = async (body) => {
    try {
      const data = await discussionsApi.reply(id, body);
      setDiscussion(data.discussion);
      notify("Reply posted");
    } catch (error) { notify(error.data?.error || error.message || "Couldn't post reply"); throw error; }
  };

  const accept = async (reply) => {
    try {
      const data = await discussionsApi.accept(id, reply._id);
      setDiscussion((d) => ({
        ...d,
        solved: data.solved,
        answers: d.answers.map((a) => ({ ...a, accepted: a._id === data.acceptedAnswerId })),
      }));
    } catch (error) { notify(error.data?.error || "Couldn't update the accepted reply"); }
  };

  const removeReply = async (reply) => {
    if (!window.confirm("Delete this reply?")) return;
    try { const data = await discussionsApi.removeReply(id, reply._id); setDiscussion(data.discussion); notify("Reply deleted"); }
    catch (error) { notify(error.data?.error || "Couldn't delete reply"); }
  };

  const removePost = async () => {
    if (!window.confirm("Delete this discussion and all its replies?")) return;
    try { await discussionsApi.remove(id); navigate("/discussions", { replace: true }); }
    catch (error) { notify(error.data?.error || "Couldn't delete discussion"); }
  };

  const saveEdit = async (payload) => {
    const data = await discussionsApi.update(id, payload);
    setDiscussion(data.discussion);
    setEditing(false);
    notify("Discussion updated");
  };

  if (status === "loading") return <div className="mx-auto max-w-4xl space-y-5" aria-busy="true"><Skeleton className="h-64" /><Skeleton className="h-32" /></div>;
  if (status === "missing") {
    return (
      <div className="max-w-3xl mx-auto">
        <EmptyState title="Discussion not found" description="It may have been deleted." action={<Link to="/discussions" className="text-sm font-semibold text-primary">Back to discussions</Link>} />
      </div>
    );
  }

  const name = authorName(discussion.author);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <Link to="/discussions" className="group inline-flex items-center gap-1.5 self-start rounded-full bg-surface-container-lowest px-3.5 py-1.5 text-sm font-semibold text-on-surface-variant shadow-card transition-colors hover:text-primary">
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Discussions
      </Link>

      <motion.article initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <Card className="overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-primary-container via-accent to-secondary-container" />
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-display text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">{discussion.title}</h1>
              {discussion.solved && <Badge variant="success" className="mt-1 shrink-0"><CheckCircle2 className="h-3 w-3" /> Solved</Badge>}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Avatar name={name} src={discussion.author?.avatar} size="md" />
              <div className="min-w-0 text-sm">
                <p className="font-bold">{name}</p>
                <p className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <time dateTime={discussion.createdAt}>{timeAgo(discussion.createdAt)}</time>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{discussion.views} views</span>
                </p>
              </div>
            </div>

            <FormattedText text={discussion.body} className="mt-6" />
            {discussion.tags?.length > 0 && <div className="mt-5"><TagList tags={discussion.tags} limit={8} /></div>}

            <HelpfulnessMeter item={discussion} className="mt-6 max-w-xs" />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/50 pt-5">
              <ReactionBar item={discussion} onReact={reactToPost} />
              <div className="flex items-center gap-1">
                {discussion.isOwner && <Button variant="ghost" size="sm" onClick={() => setEditing(true)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>}
                {discussion.canDelete && <Button variant="ghost" size="sm" onClick={removePost} className="hover:!bg-critical-container hover:!text-critical"><Trash2 className="h-3.5 w-3.5" /> Delete</Button>}
              </div>
            </div>
          </div>
        </Card>
      </motion.article>

      <section className="flex flex-col gap-3" aria-labelledby="replies-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="replies-heading" className="flex items-center gap-2 font-display text-xl font-extrabold">
            {discussion.answers?.length || 0} {discussion.answers?.length === 1 ? "reply" : "replies"}
          </h2>
          {allReplies.length > 1 && (
            <Tabs value={sort} onValueChange={setSort}>
              <TabsList><TabsTrigger value="best">Best</TabsTrigger><TabsTrigger value="newest">Newest</TabsTrigger></TabsList>
            </Tabs>
          )}
        </div>

        {allReplies.length > 1 && (
          <FilterPills
            label="Filter replies by helpfulness"
            value={filter}
            onChange={setFilter}
            options={[{ id: "all", label: "All", count: counts.all }, ...["helpful", "mixed", "not_helpful"].map((k) => ({ id: k, label: VERDICTS[k].label, count: counts[k] }))]}
          />
        )}

        {filter !== "all" && replies.length === 0 && (
          <p className="text-sm text-on-surface-variant py-6 text-center">No replies are classified as {VERDICTS[filter].label.toLowerCase()} yet.</p>
        )}

        {replies.map((reply, i) => (
          <ReplyCard
            key={reply._id}
            index={i}
            reply={reply}
            canAccept={discussion.isOwner}
            onReact={(next) => reactToReply(reply, next)}
            onAccept={() => accept(reply)}
            onDelete={() => removeReply(reply)}
          />
        ))}

        <ReplyForm signedIn={signedIn} onSubmit={postReply} />
      </section>

      {editing && <ComposeModal initial={discussion} onSubmit={saveEdit} onClose={() => setEditing(false)} />}
      <Toast message={toast} />
    </div>
  );
}
