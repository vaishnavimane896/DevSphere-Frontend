import { motion } from "framer-motion";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import { Badge } from "../../ui/badge";
import { cn } from "../../../utils/cn";
import { helpfulnessOf, nextReaction } from "../../../pages/discussions/reactions";

function ReactButton({ active, tone, icon: Icon, count, label, onClick }) {
  return (
    <motion.button
      type="button" whileTap={{ scale: 0.88 }} aria-label={label} aria-pressed={active} onClick={onClick}
      className={cn("inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold tabular-nums transition-colors", active ? (tone === "like" ? "bg-primary-container text-on-primary shadow-glow" : "bg-critical text-white") : "bg-surface-container text-on-surface-variant hover:bg-primary-fixed hover:text-primary")}
    >
      <motion.span key={String(active)} initial={{ rotate: -25, scale: 0.7 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }} className="flex"><Icon className="h-4 w-4" fill={active ? "currentColor" : "none"} /></motion.span>
      {count}
    </motion.button>
  );
}

/**
 * Like / dislike control for a discussion or a reply.
 * `item` needs { likeCount, dislikeCount, myReaction }. `onReact(next)` gets "like" | "dislike" | null.
 * With `showRating`, a Helpful / Mixed / Not helpful badge appears once there are enough ratings.
 */
export default function ReactionBar({ item, onReact, showRating = true, className }) {
  const h = showRating ? helpfulnessOf(item) : null;
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <ReactButton tone="like" icon={ThumbsUp} active={item.myReaction === "like"} count={item.likeCount || 0} label={`Like (${item.likeCount || 0})`} onClick={() => onReact(nextReaction(item.myReaction, "like"))} />
      <ReactButton tone="dislike" icon={ThumbsDown} active={item.myReaction === "dislike"} count={item.dislikeCount || 0} label={`Dislike (${item.dislikeCount || 0})`} onClick={() => onReact(nextReaction(item.myReaction, "dislike"))} />
      {h && h.verdict !== "unrated" && <Badge variant={h.tone}>{h.label} · {h.percent}%</Badge>}
    </div>
  );
}
