import { Rocket, Users, UserPlus, CheckCircle2 } from "lucide-react";
import ManagerPage, { cell } from "../../components/admin/ManagerPage";

const STAGES = ["Ideation", "MVP in Progress", "Alpha Testing", "Production"];

const view = {
  id: "projects", label: "Teams", addNoun: "Team",
  searchPlaceholder: "Search teams...", searchKeys: ["title", "author", "tech"],
  statusTabs: ["All teams", ...STAGES],
  columns: [cell.index, cell.title(), cell.person("author", "Lead"), cell.muted("tech", "Tech stack"), cell.muted("members", "Members"), cell.status],
  fields: [
    { name: "title", label: "Team / project name" },
    { name: "description", label: "Description", type: "textarea", rows: 5, full: true },
    { name: "difficulty", label: "Difficulty", type: "select", options: ["Beginner Friendly", "Intermediate", "Advanced"] },
    { name: "status", label: "Stage", type: "select", options: STAGES },
  ],
};

// Teams are created by members (Teams page). Admins moderate: edit wording, change stage, or remove.
export default function ProjectsPage() {
  return (
    <ManagerPage
      title="Teams" subtitle="Team collaboration projects started by members." noun="team" views={[view]}
      stats={(d) => [
        { icon: Rocket, label: "Teams", value: d.projects.length },
        { icon: UserPlus, label: "Looking for people", value: d.projects.filter((p) => (p.openPositions || []).length > 0).length, tone: "warning" },
        { icon: Users, label: "Members in teams", value: d.projects.reduce((n, p) => n + (p.members || 0), 0), tone: "info" },
        { icon: CheckCircle2, label: "In production", value: d.projects.filter((p) => p.status === "Production").length, tone: "success" },
      ]}
    />
  );
}
