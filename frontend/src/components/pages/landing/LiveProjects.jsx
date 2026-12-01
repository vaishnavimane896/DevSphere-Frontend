import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";
import { useLanding } from "./useLanding";
import SpotlightCard from "../../ui/spotlight-card";
import { Badge } from "../../ui/badge";
import { StaggerOnScroll, StaggerItem } from "../../motion/Reveal";
import { colorOf } from "../../../pages/projects/languages";

export default function LiveProjects() {
  const items = useLanding("/library", (r) => (r.items || []).filter((p) => p.status === "published").slice(0, 3));
  if (!items?.length) return null;
  return (
    <section className="mx-auto max-w-[80rem] px-5 py-16 lg:px-10">
      <SectionHeading eyebrow="Build" title="Projects to explore" description="Finished projects shared by the community." linkLabel="Browse projects" linkHref="/projects" />
      <StaggerOnScroll className="grid gap-5 md:grid-cols-3">
        {items.map((p) => (
          <StaggerItem key={p.id}>
            <SpotlightCard as={Link} to="/projects" className="flex h-full flex-col p-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colorOf(p.language) }} />{p.language}</span>
              <h3 className="mt-3 font-display text-lg font-extrabold group-hover/spot:text-primary">{p.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-on-surface-variant">{p.description}</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">{(p.tags || []).slice(0, 3).map((t) => <Badge key={t} variant="code">{t}</Badge>)}</div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerOnScroll>
    </section>
  );
}
