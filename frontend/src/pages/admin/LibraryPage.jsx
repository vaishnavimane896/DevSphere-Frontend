import { FiCheckCircle, FiClock, FiFolder, FiStar } from "react-icons/fi";
import ManagerPage, { cell } from "../../components/admin/ManagerPage";

const view = {
  id: "library", label: "Explore projects", addLabel: "Add project", addNoun: "Project",
  searchPlaceholder: "Search projects...", searchKeys: ["title", "author", "language", "tags"],
  statusTabs: ["All", "Pending", "Published"],
  columns: [cell.index, cell.title(), cell.person("author", "Shared by"), cell.pill("language", "Language"), cell.muted("likes", "Likes"), cell.muted("featured", "Featured"), cell.status],
  fields: [
    { name: "title", label: "Project title" },
    { name: "language", label: "Language", type: "select", options: ["JavaScript", "TypeScript", "Python", "Java", "C++", "Go", "Rust", "PHP", "Kotlin", "Swift", "Other"] },
    { name: "description", label: "Description", type: "textarea", rows: 4, full: true },
    { name: "tags", label: "Tags", placeholder: "api, auth, mongodb", required: false },
    { name: "repoUrl", label: "Repository link", placeholder: "https://github.com/…", required: false },
    { name: "status", label: "Status", type: "select", options: ["Published", "Pending"] },
    { name: "featured", label: "Featured", type: "select", options: ["No", "Yes"] },
  ],
};

// Member submissions arrive as "Pending". Publish to show them on Explore projects; Featured pins them first.
export default function LibraryPage() {
  return (
    <ManagerPage
      icon={FiFolder}
      title="Explore projects" subtitle="Review member submissions and curate what appears on the Explore page." noun="project" views={[view]}
      stats={(d) => [
        { icon: FiFolder, label: "Projects", value: d.library.length },
        { icon: FiClock, label: "Waiting for review", value: d.library.filter((p) => p.status === "Pending").length, tone: "warning" },
        { icon: FiCheckCircle, label: "Published", value: d.library.filter((p) => p.status === "Published").length, tone: "success" },
        { icon: FiStar, label: "Featured", value: d.library.filter((p) => p.featured === "Yes").length, tone: "info" },
      ]}
    />
  );
}
