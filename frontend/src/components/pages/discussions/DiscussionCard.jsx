import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Eye, MessageCircle } from "lucide-react";
import Avatar from "../../ui/Avatar";
import { Badge } from "../../ui/badge";
import { Card } from "../../ui/card";
import { timeAgo } from "../../../utils/formatDate";
import ReactionBar from "./ReactionBar";
import TagList from "./TagList";
import { authorName } from "../../../pages/discussions/helpers";

/**
 * One row in the feed. The whole card opens the discussion (the title link is stretched over it);
 * reactions and tag chips sit above that link so they work on their own.
 */
export default function DiscussionCard({ item, index = 0, onReact, onTagSelect }) {
  const id = item.id || item._id;
  const name = authorName(item.author);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card interactive className="group relative flex gap-4 p-5 focus-within:border-primary-container/60">
        <Avatar name={name} src={item.author?.avatar} size="lg" className="hidden sm:flex" />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-display text-[17px] font-extrabold leading-snug tracking-tight">
              <Link to={`/discussions/${id}`} className="outline-none transition-colors after:absolute after:inset-0 after:rounded-xl group-hover:text-primary focus-visible:after:ring-2 focus-visible:after:ring-primary-container">
                {item.title}
              </Link>
            </h2>
            <time dateTime={item.createdAt} className="hidden shrink-0 items-center gap-1.5 text-xs text-on-surface-variant sm:inline-flex">
              <Clock className="h-3.5 w-3.5" />{timeAgo(item.createdAt)}
            </time>
          </div>

          <p className="mt-1 text-xs text-on-surface-variant">
            <span className="font-semibold text-on-surface">{name}</span> <span className="sm:hidden">· {timeAgo(item.createdAt)}</span>
          </p>
          <p className="mt-2 line-clamp-2 text-sm text-on-surface-variant">{item.body}</p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="relative z-10 flex flex-wrap items-center gap-2">
              {item.solved && <Badge variant="success"><CheckCircle2 className="h-3 w-3" /> Solved</Badge>}
              <TagList tags={item.tags} onSelect={onTagSelect} />
            </div>
            <div className="flex items-center gap-4 text-xs text-on-surface-variant">
              <span className="relative z-10 -my-1"><ReactionBar item={item} onReact={onReact} showRating={false} /></span>
              <span className="inline-flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" />{item.answerCount || 0}</span>
              <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{item.views || 0}</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}
