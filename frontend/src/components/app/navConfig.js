import { LayoutGrid, HelpCircle, Route, Users, Terminal, Library, UserCircle, Settings, Newspaper, MessageCircle, Medal, FolderGit2, UsersRound } from "lucide-react";
import { isEnabled } from "../../config/features";

// `ready: false` marks pages that are not built yet. They render as disabled
// "Soon" items instead of silently bouncing the user to the home page.
// Flip to `true` (or delete the flag) when you build the page and add its route in App.jsx.
const RAW_GROUPS = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", to: "/dashboard", icon: LayoutGrid, ready: true },
    ],
  },
  {
    title: "Learn",
    items: [
      { label: "Roadmaps", to: "/roadmaps", icon: Route, ready: true },
      { label: "Coding", to: "/coding", icon: Terminal, ready: true },
      { label: "Leaderboard", to: "/leaderboard", icon: Medal, ready: true },
      { label: "Resources", to: "/resources", icon: Library, ready: true, feature: "resources" },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Questions", to: "/questions", icon: HelpCircle, ready: true, feature: "questions" },
      { label: "Discussions", to: "/discussions", icon: MessageCircle, ready: true },
      { label: "Mentorship", to: "/mentorship", icon: Users, ready: true },
      { label: "News", to: "/news", icon: Newspaper, ready: true },
    ],
  },
  {
    title: "Build & grow",
    items: [
      { label: "Explore Projects", to: "/projects", icon: FolderGit2, ready: true },
       { label: "Teams", to: "/teams", icon: UsersRound, ready: true, feature: "teams" },
    ],
  },
];

// Items whose feature is switched off in config/features.js never reach the sidebar.
export const NAV_GROUPS = RAW_GROUPS
  .map((g) => ({ ...g, items: g.items.filter((i) => isEnabled(i.feature)) }))
  .filter((g) => g.items.length > 0);

export const ACCOUNT_NAV = [
  { label: "Profile", to: "/profile", icon: UserCircle, ready: true },
  { label: "Settings", to: "/settings", icon: Settings, ready: true },
];
