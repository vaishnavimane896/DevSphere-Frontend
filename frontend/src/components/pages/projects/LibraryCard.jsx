import { motion } from "framer-motion";
import { Heart, User } from "lucide-react";
import { Badge } from "../../ui/badge";
import { Card } from "../../ui/card";
import { cn } from "../../../utils/cn";
import { colorOf } from "../../../pages/projects/languages";

/** A project to explore. The card opens the preview; the heart is a separate button. */
export default function LibraryCard({ project, index = 0, onOpen, onLike }) {
  const author = typeof project.author === "object" ? project.author?.name : project.author;
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Card interactive className="group relative flex h-full flex-col p-5">
        <div className="flex items-center justify-between text-xs font-semibold text-on-surface-variant">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colorOf(project.language) }} />
            {project.language}
          </span>
          {project.status === "pending" && <Badge variant="warning">Waiting for review</Badge>}
          {project.featured && project.status !== "pending" && <Badge variant="default">Featured</Badge>}
        </div>

        <div className="mt-4 flex items-start gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-lg font-extrabold text-white shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3" style={{ background: `linear-gradient(135deg, ${colorOf(project.language)}, var(--color-primary-container))` }}>
            {project.title?.[0]?.toUpperCase()}
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-extrabold leading-snug">
              <button type="button" onClick={() => onOpen(project)} className="text-left outline-none transition-colors after:absolute after:inset-0 after:rounded-xl group-hover:text-primary focus-visible:after:ring-2 focus-visible:after:ring-primary-container">
                {project.title}
              </button>
            </h2>
            <p className="mt-1 line-clamp-2 text-sm text-on-surface-variant">{project.description}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => <Badge key={tag} variant="code">{tag}</Badge>)}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-outline-variant/50 pt-4 mt-5">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-on-surface-variant">
            {author && <><User className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{author}</span></>}
          </span>
          <button
            type="button"
            onClick={() => onLike(project)}
            aria-pressed={project.liked}
            aria-label={project.liked ? "Remove like" : "Like"}
            className={cn("relative z-10 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-bold tabular-nums transition-colors", project.liked ? "bg-critical-container text-critical" : "text-on-surface-variant hover:bg-primary-fixed hover:text-primary")}
          >
            <motion.span key={String(project.liked)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }} className="flex">
              <Heart className="h-4 w-4" fill={project.liked ? "currentColor" : "none"} />
            </motion.span>
            {project.likeCount || 0}
          </button>
        </div>
      </Card>
    </motion.article>
  );
}
