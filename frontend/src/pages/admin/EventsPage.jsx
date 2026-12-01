import { FiCalendar, FiCheckCircle, FiEdit3 } from "react-icons/fi";
import ManagerPage, { cell } from "../../components/admin/ManagerPage";

const dateColumn = { key: "date", label: "Starts", render: (r) => <span className="text-on-surface-variant">{r.date ? new Date(r.date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "–"}</span> };

const view = {
  id: "events", label: "Events", addLabel: "Add event", addNoun: "Event",
  searchPlaceholder: "Search events...", searchKeys: ["title", "type"],
  statusTabs: ["All", "Published", "Draft"],
  columns: [cell.index, cell.title(), cell.pill("type", "Type"), dateColumn, cell.muted("location", "Where"), cell.status],
  fields: [
    { name: "title", label: "Event title" },
    { name: "type", label: "Type", type: "select", options: ["Hackathon", "Workshop", "Webinar", "Contest", "Meetup", "Other"] },
    { name: "startsAt", label: "Starts at", type: "datetime-local" },
    { name: "location", label: "Location", placeholder: "Online", required: false },
    { name: "url", label: "Link", placeholder: "https://…", required: false },
    { name: "description", label: "Description", type: "textarea", rows: 3, full: true, required: false },
    { name: "status", label: "Status", type: "select", options: ["Published", "Draft"] },
  ],
};

// Published, upcoming events appear on every member's dashboard.
export default function EventsPage() {
  return (
    <ManagerPage
      icon={FiCalendar}
      title="Events" subtitle="Add hackathons, workshops and contests. Upcoming ones show on members' dashboards." noun="event" views={[view]}
      stats={(d) => [
        { icon: FiCalendar, label: "Events", value: d.events.length },
        { icon: FiCheckCircle, label: "Upcoming & published", value: d.events.filter((e) => e.status === "Published" && new Date(e.date) >= new Date()).length, tone: "success" },
        { icon: FiEdit3, label: "Drafts", value: d.events.filter((e) => e.status === "Draft").length, tone: "warning" },
      ]}
    />
  );
}
