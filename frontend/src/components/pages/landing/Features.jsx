import { Link } from "react-router-dom";
import { ArrowUpRight, Code2, FolderGit2, GraduationCap, MessageCircle, Route, Trophy } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "../../ui/spotlight-card";
import IconTile from "../../ui/icon-tile";
import { StaggerOnScroll, StaggerItem } from "../../motion/Reveal";
import { cn } from "../../../utils/cn";

const FEATURES = [
  { icon: Route, tone: "primary", title: "Guided roadmaps", text: "Step-by-step learning paths with a checklist for every topic, so you always know what's next.", to: "/roadmaps", span: "lg:col-span-2" },
  { icon: Code2, tone: "sky", title: "Coding practice", text: "Solve problems in the browser and see your submissions graded.", to: "/coding" },
  { icon: Trophy, tone: "amber", title: "Live leaderboard", text: "Earn points, build streaks and climb the ranks.", to: "/leaderboard" },
  { icon: MessageCircle, tone: "mint", title: "Discussions", text: "Ask questions, share answers and rate what helps.", to: "/discussions" },
  { icon: GraduationCap, tone: "rose", title: "1:1 mentorship", text: "Book sessions with engineers who've been where you are.", to: "/mentorship", span: "lg:col-span-2" },
  { icon: FolderGit2, tone: "primary", title: "Project showcase", text: "Share what you've built and borrow ideas from others.", to: "/projects" },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-[80rem] px-5 py-16 lg:px-10">
      <SectionHeading eyebrow="Everything in one place" title="Built for the whole learning journey" description="From your first line of code to your first mentor session." />
      <StaggerOnScroll className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <StaggerItem key={f.title} className={cn(f.span)}>
            <SpotlightCard as={Link} to={f.to} className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <IconTile icon={f.icon} tone={f.tone} size="lg" className="transition-transform duration-300 group-hover/spot:-rotate-6 group-hover/spot:scale-110" />
                <ArrowUpRight className="h-5 w-5 text-outline transition-all group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5 group-hover/spot:text-primary" />
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">{f.text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerOnScroll>
    </section>
  );
}
