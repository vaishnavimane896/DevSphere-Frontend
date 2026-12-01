import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import Avatar from "../../ui/Avatar";
import { Badge } from "../../ui/badge";
import { stageOf } from "../../../pages/teams/options";

/** A team: what it builds, what it needs, who leads it. The whole card opens the team page. */
export default function TeamCard({ team, index = 0 }) {
  const lead = team.lead?.name || "Member";
  const roles = team.openPositions || [];
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.04, ease: "easeOut" }}
      className="group relative flex flex-col rounded-xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-xs transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary-container/40 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-2">
        <Badge variant="neutral">{stageOf(team)}</Badge>
        {team.isOwnTeam && <Badge variant="default">Your team</Badge>}
      </div>

      <h2 className="font-display font-semibold mt-3 leading-snug">
        <Link to={`/teams/${team.id}`} className="outline-none after:absolute after:inset-0 after:rounded-xl group-hover:text-primary focus-visible:after:ring-2 focus-visible:after:ring-primary-container">{team.title}</Link>
      </h2>
      <p className="text-sm text-on-surface-variant mt-1 line-clamp-2">{team.description}</p>

      {team.techStack?.length > 0 && <div className="flex flex-wrap gap-1.5 mt-3">{team.techStack.slice(0, 3).map((t) => <Badge key={t} variant="code">{t}</Badge>)}</div>}

      <div className="mt-auto pt-4">
        {roles.length > 0 && <p className="text-xs text-success font-medium mb-3">Looking for {roles.slice(0, 2).map((r) => r.role).join(", ")}{roles.length > 2 ? ` +${roles.length - 2}` : ""}</p>}
        <div className="flex items-center justify-between text-xs text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5"><Avatar name={lead} src={team.lead?.avatar} size="sm" />{lead}</span>
          <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" />{team.members?.length || 1}</span>
        </div>
      </div>
    </motion.article>
  );
}
