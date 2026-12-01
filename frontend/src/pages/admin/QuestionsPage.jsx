import { CheckCircle2, Flag, HelpCircle } from "lucide-react";
import ManagerPage, { cell } from "../../components/admin/ManagerPage";

const view = {
  id: "questions", label: "Questions", addNoun: "Question",
  searchPlaceholder: "Search questions...", searchKeys: ["title", "askedBy", "category"],
  statusTabs: ["All Questions", "Pending", "Reported", "Resolved"],
  columns: [
    cell.index, cell.title(), cell.person("askedBy", "Asked By"), cell.pill("category", "Category"),
    cell.muted("votes", "Votes"), cell.muted("answers", "Answers"), cell.status,
  ],
  // Moderation page: admins edit status only, they don't write questions for users.
  fields: [
    { name: "title", label: "Title" },
    { name: "category", label: "Category" },
    { name: "status", label: "Status", type: "select", options: ["Published", "Pending", "Reported", "Resolved"] },
  ],
};

export default function QuestionsPage() {
  return (
    <ManagerPage
      title="Questions" subtitle="Moderate and manage community questions." noun="question" views={[view]}
      stats={(d) => [
        { icon: HelpCircle, label: "Questions", value: d.questions.length },
        { icon: CheckCircle2, label: "Resolved", value: d.questions.filter((q) => q.status === "Resolved").length, tone: "success" },
        { icon: Flag, label: "Reported", value: d.questions.filter((q) => q.status === "Reported").length, tone: "warning" },
      ]}
    />
  );
}
