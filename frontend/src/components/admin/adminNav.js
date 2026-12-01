import { FiAward, FiBookOpen, FiCalendar, FiCode, FiFolder, FiGrid, FiHelpCircle, FiMap, FiSettings, FiUser, FiUsers } from "react-icons/fi";
import { isEnabled } from "../../config/features";

// Sidebar for the admin panel. `end: true` makes the link active only on an exact match.
// `feature` ties an item to config/features.js: switched-off features disappear from here too.
const RAW_GROUPS = [
  { title: "Overview", items: [{ label: "Dashboard", to: "/admin", icon: FiGrid, end: true }] },
  {
    title: "People",
    items: [
      { label: "Users", to: "/admin/users", icon: FiUsers },
      { label: "Mentorship", to: "/admin/mentorship", icon: FiAward },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "Roadmaps", to: "/admin/roadmaps", icon: FiMap },
      { label: "Coding", to: "/admin/coding", icon: FiCode },
      { label: "Resources", to: "/admin/resources", icon: FiBookOpen, feature: "resources" },
      { label: "Questions", to: "/admin/questions", icon: FiHelpCircle, feature: "questions" },
      { label: "Explore projects", to: "/admin/library", icon: FiFolder },
      { label: "Teams", to: "/admin/projects", icon: FiUsers, feature: "teams" },
      { label: "Events", to: "/admin/events", icon: FiCalendar },
    ],
  },
];

export const ADMIN_NAV_GROUPS = RAW_GROUPS
  .map((g) => ({ ...g, items: g.items.filter((i) => isEnabled(i.feature)) }))
  .filter((g) => g.items.length > 0);

export const ADMIN_NAV = ADMIN_NAV_GROUPS.flatMap((g) => g.items);

export const ADMIN_ACCOUNT_NAV = [
  { label: "Profile", to: "/profile", icon: FiUser },
  { label: "Settings", to: "/admin/settings", icon: FiSettings },
];
