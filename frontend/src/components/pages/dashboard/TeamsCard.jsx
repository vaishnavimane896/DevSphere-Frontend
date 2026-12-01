import { Link } from "react-router-dom";
import { Card } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";

/** The teams the person leads or belongs to. */
export default function TeamsCard({ teams }) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold">Your teams</h2>
        <Link to="/teams" className="text-xs font-semibold text-primary hover:underline">{teams.length ? "All teams" : "Find a team"}</Link>
      </div>

      {teams.length === 0 ? (
        <p className="text-sm text-on-surface-variant mt-3">You haven't joined a team yet.</p>
      ) : (
        <ul className="mt-3 divide-y divide-outline-variant/50">
          {teams.map((team) => (
            <li key={team.id}>
              <Link to={`/teams/${team.id}`} className="flex items-center gap-4 py-3 group">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate group-hover:text-primary">{team.title}</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">{team.stage}</p>
                </div>
                <Progress value={team.percent} className="w-20 h-1.5 hidden sm:block" />
                <Badge variant={team.role === "Lead" ? "default" : "neutral"}>{team.role}</Badge>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
