import Avatar from "../../ui/Avatar";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { timeAgo } from "../../../utils/formatDate";

const TONE = { pending: "warning", accepted: "success", rejected: "critical" };

/** For the team lead: everyone who applied, with accept / decline for the pending ones. */
export default function ApplicationsPanel({ applications, onReview }) {
  if (!applications.length) return null;
  const pending = applications.filter((a) => a.status === "pending").length;
  return (
    <Card className="p-6">
      <h2 className="font-display font-semibold">Applications {pending > 0 && <span className="text-primary">({pending} new)</span>}</h2>
      <ul className="mt-3 divide-y divide-outline-variant/50">
        {applications.map((app) => (
          <li key={app.id} className="py-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3 min-w-0">
              <Avatar name={app.applicant?.name || "?"} src={app.applicant?.avatar} size="md" />
              <div className="min-w-0">
                <p className="text-sm font-medium">{app.applicant?.name || "Member"} <span className="text-on-surface-variant font-normal">for {app.role}</span></p>
                <p className="text-xs text-outline">{timeAgo(app.createdAt)}</p>
                {app.message && <p className="text-sm text-on-surface-variant mt-1.5 whitespace-pre-wrap">{app.message}</p>}
              </div>
            </div>
            {app.status === "pending" ? (
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="surface" onClick={() => onReview(app, "rejected")}>Decline</Button>
                <Button size="sm" variant="primary" onClick={() => onReview(app, "accepted")}>Accept</Button>
              </div>
            ) : <Badge variant={TONE[app.status]} className="shrink-0 capitalize">{app.status}</Badge>}
          </li>
        ))}
      </ul>
    </Card>
  );
}
