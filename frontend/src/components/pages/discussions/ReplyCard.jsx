import { motion } from "framer-motion";
import { BadgeCheck, CheckCircle2, Trash2 } from "lucide-react";
import Avatar from "../../ui/Avatar";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { cn } from "../../../utils/cn";
import { timeAgo } from "../../../utils/formatDate";
import FormattedText from "./FormattedText";
import HelpfulnessMeter from "./HelpfulnessMeter";
import ReactionBar from "./ReactionBar";
import { authorName } from "../../../pages/discussions/helpers";

/** One reply: author, text, reactions, plus accept (for the discussion's author) and delete (when allowed). */
export default function ReplyCard({ reply, index = 0, canAccept, onReact, onAccept, onDelete }) {
  const name = authorName(reply.author);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      id={`reply-${reply._id}`}
      className={cn("scroll-mt-24 rounded-xl border p-5 shadow-card transition-shadow hover:shadow-md", reply.accepted ? "border-success/40 bg-gradient-to-br from-success-container/60 to-surface-container-lowest ring-1 ring-success/20" : "border-outline-variant/60 bg-surface-container-lowest")}
    >
      <div className="flex items-center gap-3">
        <Avatar name={name} src={reply.author?.avatar} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{name}</p>
          <time dateTime={reply.createdAt} className="text-xs text-on-surface-variant">{timeAgo(reply.createdAt)}</time>
        </div>
        {reply.accepted && <Badge variant="success" className="ml-auto"><BadgeCheck className="h-3.5 w-3.5" /> Accepted answer</Badge>}
      </div>

      <FormattedText text={reply.body} className="mt-4" />
      <HelpfulnessMeter item={reply} className="mt-4 max-w-xs" />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/40 pt-4">
        <ReactionBar item={reply} onReact={onReact} />
        <div className="flex items-center gap-1">
          {canAccept && (
            <Button variant="ghost" size="sm" onClick={onAccept} className="text-success hover:!bg-success-container hover:!text-success">
              <CheckCircle2 className="h-4 w-4" />{reply.accepted ? "Unmark accepted" : "Mark as accepted"}
            </Button>
          )}
          {reply.canDelete && (
            <Button variant="ghost" size="icon" onClick={onDelete} aria-label="Delete reply" className="hover:!bg-critical-container hover:!text-critical"><Trash2 className="h-4 w-4" /></Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
