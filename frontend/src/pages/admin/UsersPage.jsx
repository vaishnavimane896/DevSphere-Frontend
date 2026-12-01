import { FiEyeOff, FiShield, FiUsers } from "react-icons/fi";
import { Badge } from "../../components/ui/badge";
import ManagerPage, { cell } from "../../components/admin/ManagerPage";

const ROLE_VARIANT = { Mentor: "default", Admin: "critical", Student: "info" };
const roleColumn = { key: "role", label: "Role", render: (r) => <Badge variant={ROLE_VARIANT[r.role] ?? "neutral"}>{r.role}</Badge> };
const joinedColumn = { key: "joined", label: "Joined", render: (r) => <span className="text-on-surface-variant">{r.joined ? new Date(r.joined).toLocaleDateString() : "–"}</span> };

const view = {
  id: "users", label: "Users", addNoun: "User",
  searchPlaceholder: "Search users...", searchKeys: ["name", "role"],
  selects: [{ key: "role", label: "Role", options: ["All Roles", "Student", "Mentor", "Admin"] }],
  columns: [cell.index, cell.person("name", "User"), roleColumn, joinedColumn, cell.pill("leaderboard", "Leaderboard"), cell.status],
  fields: [
    { name: "name", label: "Full name" },
    { name: "role", label: "Role", type: "select", options: ["Student", "Mentor", "Admin"] },
    { name: "status", label: "Status", type: "select", options: ["Active", "Inactive", "Banned"] },
    { name: "leaderboard", label: "Show on leaderboard", type: "select", options: ["Visible", "Hidden"] },
  ],
};

export default function UsersPage() {
  return (
    <ManagerPage
      icon={FiUsers}
      title="Users" subtitle="Manage accounts, roles and who appears on the coding leaderboard." noun="user" views={[view]}
      stats={(d) => [
        { icon: FiUsers, label: "Total users", value: d.users.length },
        { icon: FiShield, label: "Admins", value: d.users.filter((u) => u.role === "Admin").length, tone: "success" },
        { icon: FiEyeOff, label: "Hidden from leaderboard", value: d.users.filter((u) => u.leaderboard === "Hidden").length, tone: "warning" },
      ]}
    />
  );
}
