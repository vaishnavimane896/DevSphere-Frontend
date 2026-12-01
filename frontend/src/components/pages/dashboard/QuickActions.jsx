import { Link } from "react-router-dom";
import { Code2, GraduationCap, MessageCircle, Route } from "lucide-react";
import SpotlightCard from "../../ui/spotlight-card";
import IconTile from "../../ui/icon-tile";
import { StaggerOnScroll, StaggerItem } from "../../motion/Reveal";

const ACTIONS = [
  { to: "/roadmaps", icon: Route, tone: "primary", title: "Roadmaps", text: "Follow a path" },
  { to: "/coding", icon: Code2, tone: "sky", title: "Coding", text: "Solve a problem" },
  { to: "/discussions", icon: MessageCircle, tone: "mint", title: "Discussions", text: "Ask or answer" },
  { to: "/mentorship", icon: GraduationCap, tone: "amber", title: "Mentorship", text: "Book a session" },
];

/** Four shortcuts to the main areas. */
export default function QuickActions() {
  return (
    <StaggerOnScroll className="grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.06}>
      {ACTIONS.map((a) => (
        <StaggerItem key={a.to}>
          <SpotlightCard as={Link} to={a.to} className="flex items-center gap-3 p-4">
            <IconTile icon={a.icon} tone={a.tone} size="sm" className="transition-transform group-hover/spot:scale-110 group-hover/spot:-rotate-6" />
            <span><span className="block text-sm font-bold">{a.title}</span><span className="block text-xs text-on-surface-variant">{a.text}</span></span>
          </SpotlightCard>
        </StaggerItem>
      ))}
    </StaggerOnScroll>
  );
}
