import { ExternalLink, Trash2 } from "lucide-react";
import Avatar from "../../ui/Avatar";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import Modal from "../../ui/modal";
import { timeAgo } from "../../../utils/formatDate";
import { colorOf } from "../../../pages/projects/languages";

export default function ProjectPreviewModal({ project, onClose, onDelete }) {
  const author = typeof project.author === "object" ? project.author?.name : project.author;
  return (
    <Modal title={project.title} onClose={onClose}>
      <div className="space-y-5">
        <div className="flex items-center gap-3 text-xs text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colorOf(project.language) }} />{project.language}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1.5"><Avatar name={author || "?"} size="sm" />{author || "Member"}</span>
          <span aria-hidden>·</span>
          <span>{timeAgo(project.createdAt)}</span>
        </div>

        <p className="text-sm leading-relaxed whitespace-pre-wrap">{project.description}</p>

        {project.tags.length > 0 && <div className="flex flex-wrap gap-1.5">{project.tags.map((tag) => <Badge key={tag} variant="code">{tag}</Badge>)}</div>}

        <div className="flex items-center justify-between gap-3 pt-1">
          {project.isMine ? (
            <Button variant="ghost" size="sm" className="hover:text-critical" onClick={() => onDelete(project)}><Trash2 className="w-4 h-4" /> Delete</Button>
          ) : <span />}
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noreferrer"><Button variant="primary">Open repository <ExternalLink className="w-4 h-4" /></Button></a>
          ) : <span className="text-xs text-outline">No repository link added</span>}
        </div>
      </div>
    </Modal>
  );
}
