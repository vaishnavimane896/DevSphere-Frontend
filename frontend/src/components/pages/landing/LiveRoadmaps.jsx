import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useLanding } from "./useLanding";
import SpotlightCard from "../../ui/spotlight-card";
import IconTile from "../../ui/icon-tile";
import { Badge } from "../../ui/badge";
import { StaggerOnScroll, StaggerItem } from "../../motion/Reveal";
import { resolveIcon } from "../../../pages/roadmap/icons";

export default function LiveRoadmaps() {
  const roadmaps = useLanding("/roadmaps", (r) => r.roadmaps || []);
  if (!roadmaps?.length) return null;
  return (
    <section id="roadmaps" className="mx-auto max-w-[80rem] scroll-mt-24 px-5 py-16 lg:px-10">
      <SectionHeading eyebrow="Learn" title="Pick a roadmap" description="Step-by-step paths with a checklist for every topic." linkLabel="All roadmaps" linkHref="/roadmaps" />
      <StaggerOnScroll className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {roadmaps.slice(0, 4).map((r) => (
          <StaggerItem key={r.slug}>
            <SpotlightCard as={Link} to={`/roadmaps/${r.slug}`} className="flex h-full flex-col p-5">
              <IconTile icon={resolveIcon(r.iconName)} size="lg" className="transition-transform duration-300 group-hover/spot:-rotate-6 group-hover/spot:scale-110" />
              <div className="mt-4 flex items-center gap-2">{r.level && <Badge>{r.level}</Badge>}</div>
              <h3 className="mt-2 font-display text-base font-extrabold group-hover/spot:text-primary">{r.title}</h3>
              {r.tagline && <p className="mt-1.5 line-clamp-3 text-sm text-on-surface-variant">{r.tagline}</p>}
              <span className="mt-auto flex items-center justify-between pt-5 text-xs font-semibold text-on-surface-variant">
                {r.topicsTotal} topics <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover/spot:translate-x-1" />
              </span>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerOnScroll>
    </section>
  );
}
